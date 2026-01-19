import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, HelpCircle, FileText, Mail, PhoneCall, ExternalLink } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HelpSupport = () => {
    const navigate = useNavigate();

    const faqs = [
        { q: 'How do I check my balance?', a: 'You can simply type "What is my balance?" in the chat.' },
        { q: 'Can I apply for a loan?', a: 'Yes, ask the bot about "Home Loan" or "Personal Loan" to get started.' },
        { q: 'Is this chatbot secure?', a: 'Absolutely. We use end-to-end encryption for all conversations.' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f8fafc' }}>
            <header className="chat-header">
                <button onClick={() => navigate('/settings')} style={{ background: 'none', border: 'none', color: 'var(--text-secondary)' }}>
                    <ArrowLeft size={24} />
                </button>
                <div className="header-info" style={{ marginLeft: '12px' }}>
                    <h2>Help & Support</h2>
                </div>
            </header>

            <div style={{ padding: '20px', overflowY: 'auto' }}>
                <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Frequently Asked Questions</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                    {faqs.map((faq, i) => (
                        <div key={i} className="glass" style={{ padding: '16px', borderRadius: '16px', background: 'white' }}>
                            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '4px' }}>{faq.q}</div>
                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{faq.a}</div>
                        </div>
                    ))}
                </div>

                <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Contact Us</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'white', borderRadius: '12px' }}>
                        <Mail size={18} color="var(--primary)" />
                        <span style={{ fontSize: '14px' }}>support@aichatbot.com</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', background: 'white', borderRadius: '12px' }}>
                        <PhoneCall size={18} color="var(--primary)" />
                        <span style={{ fontSize: '14px' }}>1800-CHAT-AI (Free)</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HelpSupport;
