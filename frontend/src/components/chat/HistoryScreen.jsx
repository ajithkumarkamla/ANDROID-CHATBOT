import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, MessageCircle, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

const HistoryScreen = ({ user }) => {
    const [messages, setMessages] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const res = await axios.get(`${API_BASE}/history/?username=${user}`);
            setMessages(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f8fafc' }}>
            <header className="chat-header">
                <button onClick={() => navigate('/chat')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={24} />
                </button>
                <div className="header-info" style={{ marginLeft: '12px' }}>
                    <h2>Chat History</h2>
                </div>
            </header>

            <div style={{ padding: '20px', overflowY: 'auto', flex: 1 }}>
                {messages.length === 0 ? (
                    <div style={{ textAlign: 'center', marginTop: '40px', color: 'var(--text-secondary)' }}>
                        <MessageCircle size={48} style={{ opacity: 0.3, marginBottom: '16px' }} />
                        <p>No chat history found</p>
                    </div>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                        {messages.map((msg, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="glass"
                                style={{ padding: '16px', borderRadius: '16px', background: 'white' }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <span style={{ fontWeight: '600', color: msg.sender === 'USER' ? 'var(--primary)' : '#10b981', fontSize: '12px' }}>
                                        {msg.sender === 'USER' ? 'YOU' : 'ASSISTANT'}
                                    </span>
                                    <span style={{ fontSize: '12px', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                        <Calendar size={12} />
                                        {new Date(msg.timestamp).toLocaleDateString()}
                                    </span>
                                </div>
                                <p style={{ fontSize: '14px', color: 'var(--text-primary)' }}>{msg.text}</p>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HistoryScreen;
