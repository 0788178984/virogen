import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import CreateVideo from './pages/CreateVideo';
import VideoResult from './pages/VideoResult';
import Templates from './pages/Templates';
import Library from './pages/Library';
import Trending from './pages/Trending';
import Pricing from './pages/Pricing';
import Profile from './pages/Profile';
import Analytics from './pages/Analytics';
import EnhanceVideo from './pages/EnhanceVideo';
import ParticleBackground from './components/ParticleBackground';

function App() {
  return (
    <AuthProvider>
    <Router>
      <div className="min-h-screen bg-deep-black text-pure-white relative overflow-hidden">
        <ParticleBackground />
        <Navbar />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10"
        >
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create" element={<CreateVideo />} />
            <Route path="/enhance" element={<EnhanceVideo />} />
            <Route path="/result" element={<VideoResult />} />
            <Route path="/templates" element={<Templates />} />
            <Route path="/library" element={<Library />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/login" element={<AuthPage variant="login" />} />
            <Route path="/signup" element={<AuthPage variant="signup" />} />
          </Routes>
        </motion.div>
        <Footer />
      </div>
    </Router>
    </AuthProvider>
  );
}

export default App;
