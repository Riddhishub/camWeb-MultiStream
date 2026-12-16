import { useEffect, useRef, useState } from 'react';
import Peer from 'peerjs';
import './Receiver.css';

export default function WebReceiver() {
    const [streams, setStreams] = useState([]);
    const [isHubOnline, setIsHubOnline] = useState(false);
    const [activeStreamId, setActiveStreamId] = useState(null);
    const [audioEnabled, setAudioEnabled] = useState(false);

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

            let dataConnection = null;
            peer.on('connection', (conn) => {
                if (conn.peer === call.peer) {
                    dataConnection = conn;
                    console.log('Data connection established with sender:', call.peer);
                }
            });

            call.on('stream', (remoteStream) => {
                // FIX 1: Deduplicate by call.peer — replace existing instead of adding a duplicate
                setStreams((prev) => {
                    const exists = prev.find(s => s.id === call.peer);
                    if (exists) {
                        return prev.map(s => s.id === call.peer ? { ...s, stream: remoteStream, dataConnection } : s);
                    }
                    return [...prev, { id: call.peer, stream: remoteStream, dataConnection }];
                });
            });

            call.on('close', () => {
                setStreams((prev) => prev.filter(s => s.id !== call.peer));
                if (activeStreamId === call.peer) setActiveStreamId(null);
            });
        });

        return () => peer.destroy();
    }, [activeStreamId]);

    const sortedStreams = [...streams].sort((a, b) => {
        if (a.id === activeStreamId) return -1;
        if (b.id === activeStreamId) return 1;
        return 0;
    });

    const enableAudio = () => {
        setAudioEnabled(true);
        document.querySelectorAll('video').forEach(v => {
            v.muted = false;
            v.play().catch(() => { });
        });
    };

    return (
        <div className="receiver-page">
            <header className="receiver-header">
                <h1>Live Monitor Hub</h1>
                <div className={`status-badge ${isHubOnline ? 'online' : 'offline'}`}>
                    <span className="dot"></span>
                    {isHubOnline ? 'Hub Online' : 'Hub Offline'}
                </div>
            </header>

            {!audioEnabled && streams.length > 0 && (
                <button
                    onClick={enableAudio}
                    style={{
                        position: 'fixed', top: '80px', left: '50%', transform: 'translateX(-50%)',
                        zIndex: 999, padding: '12px 24px', background: '#22c55e', color: '#fff',
                        border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer'
                    }}
                >
                    🔊 Click to Enable Audio
                </button>
            )}

            <main className={`video-grid ${activeStreamId ? 'has-active' : ''}`}>
                {streams.length === 0 && (
                    <p className="waiting-text">Waiting for senders to connect...</p>
                )}

                {sortedStreams.map((sender, index) => {
                    const isMain = activeStreamId && index === 0;

                    return (
                        <div
                            key={sender.id}
                            className={`video-container ${isMain ? 'main-video' : ''} ${activeStreamId ? 'side-video' : ''}`}
                            onClick={() => setActiveStreamId(sender.id === activeStreamId ? null : sender.id)}
                        >
                            <VideoPlayer
                                stream={sender.stream}
                                senderId={sender.id}
                                audioEnabled={audioEnabled}
                            />

                            <div className="camera-switch-buttons">
                                <button
                                    className="cam-btn"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        if (sender.dataConnection) {
                                            sender.dataConnection.send('switch-camera');
                                        }
                                    }}
                                >
                                    🔄 Switch Camera
                                </button>
                            </div>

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

function VideoPlayer({ stream, senderId, audioEnabled }) {
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
            videoRef.current.play().catch(() => { });
        }
    }, [stream]);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = !audioEnabled;
            if (audioEnabled) videoRef.current.play().catch(() => { });
        }
    }, [audioEnabled]);

    return (
        <video
            ref={videoRef}
            autoPlay
            playsInline
            muted={!audioEnabled}
            controls={false}
            disablePictureInPicture
            controlsList="nodownload nofullscreen noremoteplayback"
            onContextMenu={(e) => e.preventDefault()}
        />
    );
}