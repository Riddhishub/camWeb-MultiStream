import { useEffect, useRef, useState } from 'react';
import Peer from 'peerjs';
import { io } from 'socket.io-client';
import './Receiver.css';

const SIGNALING_SERVER = 'https://camweb-multistream.onrender.com';

export default function WebReceiver() {
    const [streams, setStreams] = useState([]);
    const [isHubOnline, setIsHubOnline] = useState(false);
    const [activeStreamId, setActiveStreamId] = useState(null);
    const [isMuted, setIsMuted] = useState(true);
    const [activeSenders, setActiveSenders] = useState([]);
    const [switchReadyIds, setSwitchReadyIds] = useState([]);
    const dataConnsRef = useRef(new Map());
    const peerRef = useRef(null);

    const markSwitchReady = (peerId, ready) => {
        setSwitchReadyIds((prev) => {
            if (ready) return prev.includes(peerId) ? prev : [...prev, peerId];
            return prev.filter((id) => id !== peerId);
        });
    };

    useEffect(() => {
        const socket = io(SIGNALING_SERVER, {
            transports: ['websocket', 'polling'],
            reconnection: true,
        });

        const peer = new Peer('web-receiver', {
            host: 'camweb-multistream.onrender.com',
            port: 443,
            path: '/peerjs',
            secure: true,
        });
        peerRef.current = peer;
        const conns = dataConnsRef.current;

        const attachDataConnection = (conn) => {
            if (!conn || !conn.peer) return;
            const peerId = conn.peer;
            const existing = conns.get(peerId);
            if (existing && existing !== conn) {
                try { existing.close(); } catch { /* ignore */ }
            }
            conns.set(peerId, conn);

            const markReady = () => {
                console.log('Data connection ready for sender:', peerId);
                markSwitchReady(peerId, true);
                setStreams((prev) => prev.map((s) => (
                    s.id === peerId ? { ...s, dataConnection: conn } : s
                )));
            };

            conn.on('open', markReady);
            conn.on('close', () => {
                if (conns.get(peerId) === conn) {
                    conns.delete(peerId);
                    markSwitchReady(peerId, false);
                    setStreams((prev) => prev.map((s) => (
                        s.id === peerId ? { ...s, dataConnection: null } : s
                    )));
                }
            });
            conn.on('error', (err) => {
                console.warn('Data connection error for', peerId, err);
            });

            if (conn.open) markReady();
        };

        const ensureDataConnection = (peerId) => {
            if (!peerId || !peerRef.current || peerRef.current.destroyed) return;
            const existing = conns.get(peerId);
            if (existing && existing.open) {
                setStreams((prev) => prev.map((s) => (
                    s.id === peerId ? { ...s, dataConnection: existing } : s
                )));
                return existing;
            }
            try {
                const conn = peerRef.current.connect(peerId, { reliable: true });
                attachDataConnection(conn);
                return conn;
            } catch (err) {
                console.warn('Failed to create data connection to', peerId, err);
                return null;
            }
        };

        peer.on('open', (id) => {
            console.log('Receiver Hub is online with ID:', id);
            setIsHubOnline(true);
            socket.emit('receiver:join');
        });

        socket.on('connect', () => {
            if (peer.id) socket.emit('receiver:join');
        });

        socket.on('senders:list', (list) => {
            setActiveSenders(Array.isArray(list) ? list : []);
        });

        socket.on('senders:update', (list) => {
            setActiveSenders(Array.isArray(list) ? list : []);
        });

        // Accept data connections initiated by the sender too.
        peer.on('connection', (conn) => {
            attachDataConnection(conn);
        });

        peer.on('call', (call) => {
            console.log('Incoming call from sender:', call.peer);

            const canvas = document.createElement('canvas');
            canvas.width = 2;
            canvas.height = 2;
            const dummyStream = canvas.captureStream(1);
            call.answer(dummyStream);

            // Proactively open a data channel to the sender for camera-switch commands.
            ensureDataConnection(call.peer);

            call.on('stream', (remoteStream) => {
                setStreams((prev) => {
                    const exists = prev.find((s) => s.id === call.peer);
                    const existingConn = conns.get(call.peer) || null;
                    if (exists) {
                        return prev.map((s) => s.id === call.peer
                            ? { ...s, stream: remoteStream, dataConnection: s.dataConnection || existingConn }
                            : s);
                    }
                    return [...prev, { id: call.peer, stream: remoteStream, dataConnection: existingConn }];
                });
                ensureDataConnection(call.peer);
            });

            call.on('close', () => {
                setStreams((prev) => prev.filter((s) => s.id !== call.peer));
                setActiveStreamId((current) => (current === call.peer ? null : current));
                const conn = conns.get(call.peer);
                if (conn) {
                    try { conn.close(); } catch { /* ignore */ }
                    conns.delete(call.peer);
                    markSwitchReady(call.peer, false);
                }
            });
        });

        peer.on('disconnected', () => {
            setIsHubOnline(false);
            try { peer.reconnect(); } catch { /* ignore */ }
        });

        peer.on('close', () => {
            setIsHubOnline(false);
        });

        return () => {
            try { socket.disconnect(); } catch { /* ignore */ }
            conns.forEach((conn) => { try { conn.close(); } catch { /* ignore */ } });
            conns.clear();
            peerRef.current = null;
            peer.destroy();
        };
    }, []);

    const sortedStreams = [...streams].sort((a, b) => {
        if (a.id === activeStreamId) return -1;
        if (b.id === activeStreamId) return 1;
        return 0;
    });

    const toggleMute = () => {
        const newMuted = !isMuted;
        setIsMuted(newMuted);
        document.querySelectorAll('video').forEach((v) => {
            v.muted = newMuted;
            if (!newMuted) v.play().catch(() => { /* ignore */ });
        });
    };

    const formatTime = (iso) => {
        if (!iso) return 'unknown';
        try {
            return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        } catch {
            return iso;
        }
    };

    const requestCameraSwitch = (sender) => {
        const conn = sender?.dataConnection || dataConnsRef.current.get(sender?.id);
        if (conn && conn.open) {
            conn.send('switch-camera');
            console.log('Sent switch-camera to', sender.id);
            return;
        }

        const peer = peerRef.current;
        if (peer && sender?.id) {
            try {
                const newConn = peer.connect(sender.id, { reliable: true });
                dataConnsRef.current.set(sender.id, newConn);
                newConn.on('open', () => {
                    newConn.send('switch-camera');
                    console.log('Sent switch-camera (late connect) to', sender.id);
                    setStreams((prev) => prev.map((s) => s.id === sender.id ? { ...s, dataConnection: newConn } : s));
                    markSwitchReady(sender.id, true);
                });
                newConn.on('error', (err) => console.warn('Late data-connection failed:', err));
                return;
            } catch (err) {
                console.warn('Could not create data connection for switch:', err);
            }
        }

        console.warn('No data connection available for sender', sender?.id);
        alert('Camera switch channel not ready yet. Wait a moment and try again.');
    };

    const connectedPeerIds = new Set(streams.map((s) => s.id));
    const pendingSenders = activeSenders.filter((s) => !connectedPeerIds.has(s.peerId));

    return (
        <div className="receiver-page">
            <header className="receiver-header">
                <div>
                    <h1>Live Monitor Hub</h1>
                    <p style={{ margin: '4px 0 0', color: '#94a3b8', fontSize: '13px' }}>
                        Receiver is independent: open it anytime. When a sender is active, it will connect automatically.
                    </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                    <button onClick={toggleMute} style={{ padding: '8px 16px', background: isMuted ? '#334155' : '#22c55e', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                        {isMuted ? 'Unmute' : 'Mute'}
                    </button>
                    <div className={`status-badge ${isHubOnline ? 'online' : 'offline'}`}>
                        <span className="dot"></span>
                        {isHubOnline ? 'Hub Online' : 'Hub Offline'}
                    </div>
                </div>
            </header>

            <section style={{ padding: '0 20px 10px' }}>
                <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', padding: '14px 16px', color: '#e2e8f0' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '10px' }}>
                        <strong style={{ fontSize: '14px' }}>Active senders (live presence)</strong>
                        <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                            {activeSenders.length} active / {streams.length} connected
                        </span>
                    </div>
                    {activeSenders.length === 0 ? (
                        <div style={{ fontSize: '13px', color: '#94a3b8' }}>
                            No sender is active right now. Keep this page open — when a sender comes online, the video will appear here automatically.
                        </div>
                    ) : (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {activeSenders.map((s) => {
                                const connected = connectedPeerIds.has(s.peerId);
                                return (
                                    <div key={s.peerId} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', alignItems: 'center', padding: '8px 10px', background: '#111827', borderRadius: '8px', border: '1px solid #1f2937' }}>
                                        <div style={{ minWidth: 0 }}>
                                            <div style={{ fontSize: '13px', fontWeight: 600, color: '#f8fafc' }}>
                                                {s.name || `Sender ${s.peerId.slice(0, 5)}`}
                                                <span style={{ color: '#94a3b8', fontWeight: 400 }}> ({s.peerId.slice(0, 8)})</span>
                                            </div>
                                            <div style={{ fontSize: '12px', color: '#94a3b8' }}>
                                                Online since {formatTime(s.onlineSince)} · last seen {formatTime(s.lastSeen)}
                                            </div>
                                        </div>
                                        <span style={{ fontSize: '12px', fontWeight: 700, padding: '4px 8px', borderRadius: '999px', background: connected ? 'rgba(34,197,94,0.15)' : 'rgba(245,158,11,0.15)', color: connected ? '#4ade80' : '#fbbf24', whiteSpace: 'nowrap' }}>
                                            {connected ? 'Connected' : 'Connecting...'}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                    {pendingSenders.length > 0 && (
                        <div style={{ marginTop: '10px', fontSize: '12px', color: '#fbbf24' }}>
                            A sender is active but video is not connected yet. This usually resolves automatically when the sender receives the receiver-ready signal (or refresh the sender page once).
                        </div>
                    )}
                </div>
            </section>

            <main className={`video-grid ${activeStreamId ? 'has-active' : ''}`}>
                {streams.length === 0 && (
                    <p className="waiting-text">
                        {activeSenders.length > 0
                            ? 'Sender detected. Connecting video...'
                            : 'No active sender. Waiting for a sender to come online...'}
                    </p>
                )}
                {sortedStreams.map((sender, index) => {
                    const isMain = activeStreamId && index === 0;
                    const shouldPlayAudio = activeStreamId ? sender.id === activeStreamId : index === 0;
                    const hasSwitchChannel = switchReadyIds.includes(sender.id);
                    return (
                        <div
                            key={sender.id}
                            className={`video-container ${isMain ? 'main-video' : ''} ${activeStreamId ? 'side-video' : ''}`}
                            onClick={() => setActiveStreamId(sender.id === activeStreamId ? null : sender.id)}
                        >
                            <VideoPlayer stream={sender.stream} isMuted={isMuted} shouldPlayAudio={shouldPlayAudio} />

                            {/* Switch camera button */}
                            <div className="camera-switch-buttons">
                                <button
                                    className="cam-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        requestCameraSwitch(sender);
                                    }}
                                    title={hasSwitchChannel ? 'Switch sender camera' : 'Connecting camera control channel...'}
                                >
                                    Switch Camera{hasSwitchChannel ? '' : ' (connecting...)'}
                                </button>
                            </div>

                            <div className="video-label">
                                {isMain ? 'Main Focus' : `Sender: ${sender.id.substring(0, 8)}`}
                            </div>
                        </div>
                    );
                })}
            </main>
        </div>
    );
}

function VideoPlayer({ stream, isMuted, shouldPlayAudio }) {
    const videoRef = useRef(null);
    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
            videoRef.current.play().catch(() => { /* ignore */ });
        }
    }, [stream]);
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = isMuted || !shouldPlayAudio;
            if (!videoRef.current.muted) videoRef.current.play().catch(() => { /* ignore */ });
        }
    }, [isMuted, shouldPlayAudio]);
    return <video ref={videoRef} autoPlay playsInline muted={isMuted || !shouldPlayAudio} controls={false} disablePictureInPicture />;
}
