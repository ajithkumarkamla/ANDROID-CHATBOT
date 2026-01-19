import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Lock, Fingerprint, EyeOff, Key } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PrivacySecurity = () => {
    const navigate = useNavigate();

    const securityItems = [
        { icon: <Lock size={18} />, label: 'Change Password', desc: 'Update your login password' },
        { icon: <Fingerprint size={18} />, label: 'Biometric Login', desc: 'Enable Face ID or Fingerprint' },
        { icon: <EyeOff size={18} />, label: 'Two-Factor Auth', desc: 'Add an extra layer of security' },
        { icon: <Key size={18} />, label: 'Active Sessions', desc: 'Manage logged-in devices' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f8fafc' }}>
            <header className="chat-header">
                <button onClick={() => navigate('/settings')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={24} />
                </button>
                <div className="header-info" style={{ marginLeft: '12px' }}>
                    <h2>Privacy & Security</h2>
                </div>
            </header>

            <div style={{ padding: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {securityItems.map((item, i) => (
                        <motion.div
                            key={i}
                            whileTap={{ scale: 0.98 }}
                            style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '16px', background: 'white', borderRadius: '16px' }}
                        >
                            <div style={{ color: 'var(--primary)' }}>{item.icon}</div>
                            <div style={{ flex: 1 }}>
                                <div style={{ fontSize: '14px', fontWeight: '600' }}>{item.label}</div>
                                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>{item.desc}</div>
                            </div>
                        </motion.div>
                    ))}
                    <div style={{ marginTop: '20px', textAlign: 'center' }}>
                        <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                            Your data is encrypted and secure.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PrivacySecurity;
