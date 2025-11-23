import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Auth from './pages/Auth';
import StartupDashboard from './pages/StartupDashboard';
import InvestorDashboard from './pages/InvestorDashboard';
import AdminDashboard from './pages/AdminDashboard';
import PitchRoom from './pages/PitchRoom';
import { UserRole } from './types';
import { authService } from './lib/supabase';

// Wrapper for navigation logic
const AppContent: React.FC = () => {
  const [userRole, setUserRole] = useState<UserRole>(null);
  const routerNavigate = useNavigate();
  const [currentPage, setCurrentPage] = useState('home'); 

  // Wrapper for Navbar navigation
  const handleNavigate = (page: string) => {
    if (page === 'home') {
        routerNavigate('/');
        setCurrentPage('home');
    } else if (page === 'auth') {
        routerNavigate('/auth');
        setCurrentPage('auth');
    } else {
        routerNavigate(`/${page}`);
        setCurrentPage(page);
    }
  };

  const handleLogin = (role: UserRole) => {
    setUserRole(role);
    if (role === 'admin') {
      routerNavigate('/admin-dashboard');
      setCurrentPage('admin-dashboard');
    } else if (role === 'investor') {
      routerNavigate('/investor-dashboard');
      setCurrentPage('investor-dashboard');
    } else {
      routerNavigate('/startup-dashboard');
      setCurrentPage('startup-dashboard');
    }
  };

  const handleLogout = async () => {
    await authService.signOut();
    setUserRole(null);
    routerNavigate('/');
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <Navbar 
        role={userRole} 
        onLogout={handleLogout} 
        onNavigate={handleNavigate}
        currentPage={currentPage}
      />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
        <Route path="/startup-dashboard" element={userRole === 'startup' ? <StartupDashboard /> : <Navigate to="/auth" />} />
        <Route path="/investor-dashboard" element={userRole === 'investor' ? <InvestorDashboard /> : <Navigate to="/auth" />} />
        <Route path="/admin-dashboard" element={userRole === 'admin' ? <AdminDashboard /> : <Navigate to="/auth" />} />
        <Route path="/pitch-room" element={userRole ? <PitchRoom /> : <Navigate to="/auth" />} />
      </Routes>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;