import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquareCode } from 'lucide-react';

const SplashScreen = () => {
    return (
        <div className="splash-screen">
            <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="splash-logo"
            >
                <div className="logo-circle">
                    <MessageSquareCode size={64} color="white" />
                </div>
                <motion.h1
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                >
                    AI Chatbot
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                >
                    Intelligent Banking Solutions
                </motion.p>
            </motion.div>
            <div className="loader-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    );
};

export default SplashScreen;
