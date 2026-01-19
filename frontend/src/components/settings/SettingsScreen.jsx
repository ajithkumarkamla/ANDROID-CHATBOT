import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Bell, Shield, HelpCircle, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SettingsScreen = ({ user }) => {
    const navigate = useNavigate();

    const settingsItems = [
        { icon: <User size={20} />, label: 'Profile Settings', desc: 'Manage your personal information', path: '/settings/profile' },
        { icon: <Bell size={20} />, label: 'Notifications', desc: 'Manage alert preferences', path: '/settings/notifications' },
        { icon: <Shield size={20} />, label: 'Privacy & Security', desc: 'Secure your account', path: '/settings/privacy' },
        { icon: <HelpCircle size={20} />, label: 'Help & Support', desc: 'FAQs and contact support', path: '/settings/help' },
        { icon: <Info size={20} />, label: 'About', desc: 'App version and credits', path: '/settings' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f8fafc' }}>
            <header className="chat-header">
                <button onClick={() => navigate('/chat')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={24} />
                </button>
                <div className="header-info" style={{ marginLeft: '12px' }}>
                    <h2>Settings</h2>
                </div>
            </header>

            <div style={{ padding: '20px' }}>
                <div className="glass" style={{ padding: '24px', borderRadius: '24px', background: 'white', textAlign: 'center', marginBottom: '24px' }}>
                    <div className="logo-circle" style={{ margin: '0 auto 12px', background: 'var(--primary)', width: '64px', height: '64px' }}>
                        <User color="white" size={32} />
                    </div>
                    <h3 style={{ marginBottom: '4px' }}>{user}</h3>
                    <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Premium Banking Member</p>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {settingsItems.map((item, i) => (
                        <motion.div
                            key={i}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => navigate(item.path)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '16px',
                                padding: '16px',
                                background: 'white',
                                borderRadius: '16px',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ color: 'var(--primary)' }}>{item.icon}</div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '14px', fontWeight: '600' }}>{item.label}</div>
                                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{item.desc}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default SettingsScreen;
