import { useEffect, useRef, useState } from 'react';
import Peer from 'peerjs';
import './Receiver.css';

export default function WebReceiver() {
    const [streams, setStreams] = useState([]);
    const [isHubOnline, setIsHubOnline] = useState(false);

    useEffect(() => {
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

        peer.on('call', (call) => {
            console.log('Incoming call from a sender:', call.peer);

            // 1. Create a dummy canvas stream to force WebRTC negotiation
            const canvas = document.createElement('canvas');
            canvas.width = 2;
            canvas.height = 2;
            const dummyStream = canvas.captureStream(1);

            // 2. Answer the call WITH the dummy stream
            call.answer(dummyStream);

            call.on('stream', (remoteStream) => {
                console.log('Received stream from:', call.peer);
                // Add the new stream to our list
                setStreams((prev) => [
                    ...prev,
                    { id: call.peer, stream: remoteStream }
                ]);
            });

            call.on('close', () => {
                console.log('Sender disconnected:', call.peer);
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

                {streams.map((sender) => (
                    <VideoPlayer key={sender.id} stream={sender.stream} senderId={sender.id} />
                ))}
            </main>
        </div>
    );
}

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