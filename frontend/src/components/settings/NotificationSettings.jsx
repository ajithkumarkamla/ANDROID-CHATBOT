import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Bell, MessageSquare, Shield, Smartphone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const NotificationSettings = () => {
    const navigate = useNavigate();
    const [settings, setSettings] = useState({
        push: true,
        email: false,
        chat: true,
        security: true
    });

    const toggle = (key) => setSettings({ ...settings, [key]: !settings[key] });

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f8fafc' }}>
            <header className="chat-header">
                <button onClick={() => navigate('/settings')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={24} />
                </button>
                <div className="header-info" style={{ marginLeft: '12px' }}>
                    <h2>Notifications</h2>
                </div>
            </header>

            <div style={{ padding: '20px' }}>
                <div className="glass" style={{ padding: '24px', borderRadius: '24px', background: 'white', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    {[
                        { id: 'push', icon: <Smartphone size={18} />, label: 'Push Notifications' },
                        { id: 'chat', icon: <MessageSquare size={18} />, label: 'Chat Alerts' },
                        { id: 'security', icon: <Shield size={18} />, label: 'Security Warnings' },
                        { id: 'email', icon: <Bell size={18} />, label: 'Email Reports' },
                    ].map(item => (
                        <div key={item.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                <div style={{ color: 'var(--primary)' }}>{item.icon}</div>
                                <span style={{ fontSize: '14px', fontWeight: '500' }}>{item.label}</span>
                            </div>
                            <input
                                type="checkbox"
                                checked={settings[item.id]}
                                onChange={() => toggle(item.id)}
                                style={{ width: '20px', height: '20px', cursor: 'pointer' }}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NotificationSettings;
