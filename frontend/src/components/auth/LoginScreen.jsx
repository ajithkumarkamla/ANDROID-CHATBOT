import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { User } from 'lucide-react';

const LoginScreen = ({ onLogin }) => {
    const [username, setUsername] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (username.trim()) {
            localStorage.setItem('chat_user', username);
            onLogin(username);
        }
    };

    return (
        <div className="login-screen">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="login-card"
            >
                <div style={{ textAlign: 'center', marginBottom: '24px' }}>
                    <div className="logo-circle" style={{ margin: '0 auto 16px', background: 'var(--primary)', width: '64px', height: '64px' }}>
                        <User color="white" size={32} />
                    </div>
                    <h2>Welcome Back</h2>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Tell us who you are to start chatting</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Username / Account ID</label>
                        <input
                            type="text"
                            placeholder="Enter your name"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="login-btn">Start Chatting</button>
                </form>
            </motion.div>
        </div>
    );
};

export default LoginScreen;
