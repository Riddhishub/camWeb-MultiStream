import { createServer } from 'http';
import { ExpressPeerServer } from 'peer';
import express from 'express';
import cors from 'cors';
import { Server as SocketIOServer } from 'socket.io';

const app = express();
app.use(cors());

// In-memory presence tracking for active senders
// key: socket.id, value: { peerId, name, onlineSince, lastSeen }
const activeSenders = new Map();

function getSendersList() {
    return Array.from(activeSenders.values()).map((s) => ({
        peerId: s.peerId,
        name: s.name,
        onlineSince: s.onlineSince,
        lastSeen: s.lastSeen,
    }));
}

function broadcastSenders(io) {
    io.emit('senders:update', getSendersList());
}

// Simple health check route
app.get('/', (req, res) => {
    res.send('Backend is running!');
});

// Debug/visibility endpoint for active senders
app.get('/senders', (req, res) => {
    res.json({ senders: getSendersList(), serverTime: new Date().toISOString() });
});

const server = createServer(app);

const io = new SocketIOServer(server, {
    cors: {
        origin: '*',
        methods: ['GET', 'POST'],
    },
});

io.on('connection', (socket) => {
    console.log('Socket connected:', socket.id);

    socket.on('sender:join', ({ peerId, name }) => {
        if (!peerId) return;
        const now = new Date().toISOString();
        activeSenders.set(socket.id, {
            socketId: socket.id,
            peerId,
            name: name || `Sender-${peerId.slice(0, 5)}`,
            onlineSince: now,
            lastSeen: now,
        });
        socket.data.role = 'sender';
        socket.data.peerId = peerId;
        console.log('Sender joined:', peerId, name);
        broadcastSenders(io);
        // If a receiver is already watching, ask this sender to call it.
        socket.emit('receiver:ready');
    });

    socket.on('sender:heartbeat', ({ peerId }) => {
        const entry = activeSenders.get(socket.id);
        if (entry) {
            entry.lastSeen = new Date().toISOString();
            if (peerId) entry.peerId = peerId;
            // lightweight: don't broadcast every heartbeat, but keep state fresh
        }
    });

    socket.on('receiver:join', () => {
        socket.data.role = 'receiver';
        console.log('Receiver joined:', socket.id);
        // Send current active sender list to this receiver
        socket.emit('senders:list', getSendersList());
        // Tell all senders that a receiver is ready so they can (re)call.
        io.emit('receiver:ready');
    });

    socket.on('sender:leave', () => {
        if (activeSenders.has(socket.id)) {
            activeSenders.delete(socket.id);
            broadcastSenders(io);
        }
    });

    socket.on('disconnect', () => {
        if (activeSenders.has(socket.id)) {
            console.log('Sender disconnected:', socket.data.peerId || socket.id);
            activeSenders.delete(socket.id);
            broadcastSenders(io);
        } else {
            console.log('Socket disconnected:', socket.id);
        }
    });
});

// Setup PeerJS Server on the root path
const peerServer = ExpressPeerServer(server, {
    debug: true,
    allow_discovery: true, // <-- REQUIRED
    path: '/'
});

// Mount PeerJS on the /peerjs path
app.use('/peerjs', peerServer);

// IMPORTANT: Render requires the port to be read from the environment
const PORT = process.env.PORT || 5000;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});