import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SplashScreen from './components/common/SplashScreen';
import LoginScreen from './components/auth/LoginScreen';
import ChatScreen from './components/chat/ChatScreen';
import HistoryScreen from './components/chat/HistoryScreen';
import SettingsScreen from './components/settings/SettingsScreen';
import ProfileSettings from './components/settings/ProfileSettings';
import NotificationSettings from './components/settings/NotificationSettings';
import PrivacySecurity from './components/settings/PrivacySecurity';
import HelpSupport from './components/settings/HelpSupport';
import './App.css';

const App = () => {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(localStorage.getItem('chat_user'));

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500); // 2.5s Splash Screen
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <SplashScreen />;

  return (
    <div className="app-container">
      <Router>
        <Routes>
          <Route path="/" element={user ? <Navigate to="/chat" /> : <LoginScreen onLogin={setUser} />} />
          <Route path="/chat" element={user ? <ChatScreen user={user} /> : <Navigate to="/" />} />
          <Route path="/history" element={user ? <HistoryScreen user={user} /> : <Navigate to="/" />} />
          <Route path="/settings" element={user ? <SettingsScreen user={user} /> : <Navigate to="/" />} />
          <Route path="/settings/profile" element={user ? <ProfileSettings user={user} /> : <Navigate to="/" />} />
          <Route path="/settings/notifications" element={user ? <NotificationSettings /> : <Navigate to="/" />} />
          <Route path="/settings/privacy" element={user ? <PrivacySecurity /> : <Navigate to="/" />} />
          <Route path="/settings/help" element={user ? <HelpSupport /> : <Navigate to="/" />} />
        </Routes>
      </Router>
    </div>
  );
};

export default App;
