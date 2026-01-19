import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, History, LogOut, Settings } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_BASE = 'http://localhost:8000/api';

const ChatScreen = ({ user }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef();
    const navigate = useNavigate();

    useEffect(() => {
        fetchHistory();
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    const fetchHistory = async () => {
        try {
            const res = await axios.get(`${API_BASE}/history/?username=${user}`);
            setMessages(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const userMsg = { text: input, sender: 'USER', timestamp: new Date().toISOString() };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            const res = await axios.post(`${API_BASE}/chat/`, {
                text: input,
                username: user
            });

            // Delay for "Real-time" effect
            setTimeout(() => {
                setMessages(prev => [...prev, res.data.bot_message]);
                setIsTyping(false);
            }, 1000);
        } catch (err) {
            console.error(err);
            setIsTyping(false);
            setMessages(prev => [...prev, { text: "Connection error. Please try again.", sender: 'BOT', timestamp: new Date().toISOString() }]);
        }
    };

    const logout = () => {
        localStorage.removeItem('chat_user');
        window.location.reload();
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <header className="chat-header">
                <div className="logo-circle" style={{ width: '40px', height: '40px', margin: 0, background: 'var(--primary)' }}>
                    <Bot size={20} color="white" />
                </div>
                <div className="header-info" style={{ flex: 1 }}>
                    <h2>Banking Assistant</h2>
                    <p>Online</p>
                </div>
                <div style={{ display: 'flex', gap: '12px' }}>
                    <button onClick={() => navigate('/history')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                        <History size={20} />
                    </button>
                    <button onClick={() => navigate('/settings')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                        <Settings size={20} />
                    </button>
                    <button onClick={logout} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                        <LogOut size={20} />
                    </button>
                </div>
            </header>

            <div className="messages-container" ref={scrollRef}>
                <AnimatePresence>
                    {messages.map((msg, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={`message ${msg.sender === 'USER' ? 'user' : 'bot'}`}
                        >
                            {msg.text}
                            <div className="message-time">
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </div>
                        </motion.div>
                    ))}
                    {isTyping && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="typing-indicator">
                            AI is typing<span>.</span><span>.</span><span>.</span>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <form className="chat-input-area" onSubmit={handleSend}>
                <input
                    type="text"
                    placeholder="Type a message..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />
                <button type="submit" className="send-btn">
                    <Send size={20} />
                </button>
            </form>
        </div>
    );
};

export default ChatScreen;
