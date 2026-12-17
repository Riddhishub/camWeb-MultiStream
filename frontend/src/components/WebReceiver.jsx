import { useEffect, useRef, useState } from 'react';
import Peer from 'peerjs';
import './Receiver.css';

export default function WebReceiver() {
    const [streams, setStreams] = useState([]);
    const [isHubOnline, setIsHubOnline] = useState(false);
    const [activeStreamId, setActiveStreamId] = useState(null);
    const [isMuted, setIsMuted] = useState(true);
    const calledSendersRef = useRef(new Set());

    useEffect(() => {
        const peer = new Peer('web-receiver', {
            host: 'camweb-multistream.onrender.com',
            port: 443,
            path: '/peerjs',
            secure: true,
        });

        peer.on('open', (id) => {
            console.log('Receiver Hub is online with ID:', id);
            setIsHubOnline(true);
        });

        peer.on('call', (call) => {
            console.log('Incoming call from sender:', call.peer);

            // Answer with a dummy stream so the sender can attach its stream
            const canvas = document.createElement('canvas');
            canvas.width = 2;
            canvas.height = 2;
            const dummyStream = canvas.captureStream(1);
            call.answer(dummyStream);

            // Store data connection from this sender
            let dataConnection = null;

            // Listen for the data connection from this sender
            peer.on('connection', (conn) => {
                if (conn.peer === call.peer) {
                    dataConnection = conn;
                    console.log('Data connection established with sender:', call.peer);
                    // Attach to existing stream if it already arrived
                    setStreams(prev => prev.map(s =>
                        s.id === call.peer ? { ...s, dataConnection } : s
                    ));
                }
            });

            call.on('stream', (remoteStream) => {
                setStreams((prev) => {
                    const exists = prev.find(s => s.id === call.peer);
                    if (exists) {
                        return prev.map(s => s.id === call.peer
                            ? { ...s, stream: remoteStream, dataConnection }
                            : s);
                    }
                    return [...prev, { id: call.peer, stream: remoteStream, dataConnection }];
                });
            });

            call.on('stream', (remoteStream) => {
                setStreams((prev) => {
                    const exists = prev.find(s => s.id === call.peer);
                    if (exists) {
                        return prev.map(s => s.id === call.peer ? { ...s, stream: remoteStream } : s);
                    }
                    return [...prev, { id: call.peer, stream: remoteStream }];
                });
            });

            call.on('close', () => {
                setStreams((prev) => prev.filter(s => s.id !== call.peer));
                if (activeStreamId === call.peer) setActiveStreamId(null);
            });
        });

        return () => peer.destroy();
    }, []);

    const sortedStreams = [...streams].sort((a, b) => {
        if (a.id === activeStreamId) return -1;
        if (b.id === activeStreamId) return 1;
        return 0;
    });

    const toggleMute = () => {
        const newMuted = !isMuted;
        setIsMuted(newMuted);
        document.querySelectorAll('video').forEach(v => {
            v.muted = newMuted;
            if (!newMuted) v.play().catch(() => { });
        });
    };

    return (
        <div className="receiver-page">
            <header className="receiver-header">
                <h1>Live Monitor Hub</h1>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button onClick={toggleMute} style={{ padding: '8px 16px', background: isMuted ? '#334155' : '#22c55e', color: '#fff', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                        {isMuted ? '🔇 Unmute' : '🔊 Mute'}
                    </button>
                    <div className={`status-badge ${isHubOnline ? 'online' : 'offline'}`}>
                        <span className="dot"></span>
                        {isHubOnline ? 'Hub Online' : 'Hub Offline'}
                    </div>
                </div>
            </header>

            <main className={`video-grid ${activeStreamId ? 'has-active' : ''}`}>
                {streams.length === 0 && <p className="waiting-text">Waiting for senders...</p>}
                {sortedStreams.map((sender, index) => {
                    const isMain = activeStreamId && index === 0;
                    const shouldPlayAudio = activeStreamId ? sender.id === activeStreamId : index === 0;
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
                                        if (sender.dataConnection) {
                                            sender.dataConnection.send('switch-camera');
                                        } else {
                                            console.warn('No data connection for sender:', sender.id);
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

function VideoPlayer({ stream, isMuted, shouldPlayAudio }) {
    const videoRef = useRef(null);
    useEffect(() => {
        if (videoRef.current && stream) {
            videoRef.current.srcObject = stream;
            videoRef.current.play().catch(() => { });
        }
    }, [stream]);
    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.muted = isMuted || !shouldPlayAudio;
            if (!videoRef.current.muted) videoRef.current.play().catch(() => { });
        }
    }, [isMuted, shouldPlayAudio]);
    return <video ref={videoRef} autoPlay playsInline muted={isMuted || !shouldPlayAudio} controls={false} disablePictureInPicture />;
}