import { useEffect, useRef, useState } from 'react';
import Peer from 'peerjs';
import './Receiver.css';

export default function WebReceiver() {
    const [streams, setStreams] = useState([]);
    const [isHubOnline, setIsHubOnline] = useState(false);
    const [activeStreamId, setActiveStreamId] = useState(null); // Tracks the large video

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

            const canvas = document.createElement('canvas');
            canvas.width = 2;
            canvas.height = 2;
            const dummyStream = canvas.captureStream(1);

            call.answer(dummyStream);

            call.on('stream', (remoteStream) => {
                setStreams((prev) => [
                    ...prev,
                    { id: call.peer, stream: remoteStream }
                ]);
            });

            call.on('close', () => {
                setStreams((prev) => prev.filter(s => s.id !== call.peer));
                // If the active video closes, reset the layout
                if (activeStreamId === call.peer) setActiveStreamId(null);
            });
        });

        return () => peer.destroy();
    }, [activeStreamId]); // Added activeStreamId to dependency array to fix stale closure

    // Sort streams so the active one is first
    const sortedStreams = [...streams].sort((a, b) => {
        if (a.id === activeStreamId) return -1;
        if (b.id === activeStreamId) return 1;
        return 0;
    });

    return (
        <div className="receiver-page">
            <header className="receiver-header">
                <h1>Live Monitor Hub</h1>
                <div className={`status-badge ${isHubOnline ? 'online' : 'offline'}`}>
                    <span className="dot"></span>
                    {isHubOnline ? 'Hub Online' : 'Hub Offline'}
                </div>
            </header>

            {/* Apply dynamic class based on whether a video is active */}
            <main className={`video-grid ${activeStreamId ? 'has-active' : ''}`}>
                {streams.length === 0 && (
                    <p className="waiting-text">Waiting for senders to connect...</p>
                )}

                {sortedStreams.map((sender, index) => {
                    // The first video in the sorted array gets the 'main-video' class
                    const isMain = activeStreamId && index === 0;

                    return (
                        <div
                            key={sender.id}
                            className={`video-container ${isMain ? 'main-video' : ''} ${activeStreamId ? 'side-video' : ''}`}
                            onClick={() => setActiveStreamId(sender.id === activeStreamId ? null : sender.id)}
                        >
                            <VideoPlayer stream={sender.stream} senderId={sender.id} />
                            <div className="video-label">
                                {isMain ? '🔴 Main Focus' : `Sender: ${sender.id.substring(0, 5)}`}
                            </div>
                        </div>
                    );
                })}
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

    return <video ref={videoRef} autoPlay playsInline muted />;
}