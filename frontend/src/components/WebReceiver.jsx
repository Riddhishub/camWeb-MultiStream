import { useEffect, useRef, useState } from 'react';
import Peer from 'peerjs';
import './Receiver.css';

export default function WebReceiver() {
    // Array to hold all incoming streams
    const [streams, setStreams] = useState([]);
    const [isHubOnline, setIsHubOnline] = useState(false);

    useEffect(() => {
        // The Receiver gets a fixed ID so Senders know where to call
        const peer = new Peer('web-receiver', {
            host: 'camweb-multistream.onrender.com',
            port: 443,
            path: '/peerjs',
            secure: true
        });

        peer.on('open', (id) => {
            console.log('Receiver Hub is online with ID:', id);
            setIsHubOnline(true);
        });

        // Listen for calls from multiple Senders
        peer.on('call', (call) => {
            console.log('Incoming call from a sender:', call.peer);

            // Answer with no local stream (receive only)
            call.answer();

            call.on('stream', (remoteStream) => {
                // Add the new stream to our list
                setStreams((prev) => [
                    ...prev,
                    { id: call.peer, stream: remoteStream }
                ]);
            });

            // Remove the stream if a sender disconnects
            call.on('close', () => {
                setStreams((prev) => prev.filter(s => s.id !== call.peer));
            });
        });

        return () => peer.destroy();
    }, []);

    return (
        <div className="receiver-page">
            <header className="receiver-header">
                <h1>Live Monitor Hub</h1>
                <div className={`status-badge ${isHubOnline ? 'online' : 'offline'}`}>
                    <span className="dot"></span>
                    {isHubOnline ? 'Hub Online' : 'Hub Offline'}
                </div>
            </header>

            <main className="video-grid">
                {streams.length === 0 && (
                    <p className="waiting-text">Waiting for senders to connect...</p>
                )}

                {/* Render a video player for each incoming stream */}
                {streams.map((sender) => (
                    <VideoPlayer key={sender.id} stream={sender.stream} senderId={sender.id} />
                ))}
            </main>
        </div>
    );
}

// Helper component to attach the stream to a video element
function VideoPlayer({ stream, senderId }) {
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
        }
    }, [stream]);

    return (
        <div className="video-container">
            <video ref={videoRef} autoPlay playsInline muted />
            <div className="video-label">Sender: {senderId.substring(0, 5)}</div>
        </div>
    );
}