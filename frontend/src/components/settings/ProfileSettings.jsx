import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Mail, Phone, MapPin, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProfileSettings = ({ user }) => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        username: user || 'User',
        email: 'user@example.com',
        phone: '+91 9876543210',
        address: 'Chennai, Tamil Nadu'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f8fafc' }}>
            <header className="chat-header">
                <button onClick={() => navigate('/settings')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={24} />
                </button>
                <div className="header-info" style={{ marginLeft: '12px' }}>
                    <h2>Profile Settings</h2>
                </div>
            </header>

            <div style={{ padding: '20px' }}>
                <div className="glass" style={{ padding: '24px', borderRadius: '24px', background: 'white', marginBottom: '24px' }}>
                    <div className="input-group">
                        <label><User size={14} style={{ marginRight: '6px' }} /> Full Name</label>
                        <input type="text" name="username" value={formData.username} onChange={handleChange} />
                    </div>
                    <div className="input-group">
                        <label><Mail size={14} style={{ marginRight: '6px' }} /> Email Address</label>
                        <input type="email" name="email" value={formData.email} onChange={handleChange} />
                    </div>
                    <div className="input-group">
                        <label><Phone size={14} style={{ marginRight: '6px' }} /> Phone Number</label>
                        <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
                    </div>
                    <div className="input-group">
                        <label><MapPin size={14} style={{ marginRight: '6px' }} /> Address</label>
                        <input type="text" name="address" value={formData.address} onChange={handleChange} />
                    </div>
                    <button className="login-btn" style={{ marginTop: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        <Save size={18} /> Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProfileSettings;
