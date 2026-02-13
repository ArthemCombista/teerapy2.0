import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';

// Store Pages
import Home from './pages/Home';
import AuthPage from './pages/AuthPage';

// Admin Pages
import Dashboard from './admin/Dashboard';
import Users from './admin/Users';
import Reports from './admin/Reports';
import Settings from './admin/Settings';

function App() {
  // Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => setIsAuthenticated(true);
  const handleLogout = () => setIsAuthenticated(false);

  return (
    <Router>
      <Routes>
        {/* --- PUBLIC / AUTH ROUTES --- */}
        {/* Users can always access Login and Signup */}
        <Route 
          path="/login" 
          element={
            isAuthenticated ? 
            <Navigate to="/" /> : 
            <AuthPage type="login" onLogin={handleLogin} />
          } 
        />
        <Route 
          path="/signup" 
          element={<AuthPage type="signup" />} 
        />

        {/* --- PROTECTED ADMIN ROUTES --- */}
        {/* Dashboard, Users, Reports, Settings */}
        <Route path="/admin/*" element={
          isAuthenticated ? (
            <div className="flex min-h-screen bg-[#050505] text-white">
              <Sidebar />
              <div className="flex-grow p-8 overflow-y-auto">
                <Routes>
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="users" element={<Users />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="settings" element={<Settings />} />
                  {/* Default admin sub-route */}
                  <Route path="*" element={<Navigate to="dashboard" />} />
                </Routes>
              </div>
            </div>
          ) : (
            <Navigate to="/login" replace />
          )
        } />

        {/* --- PROTECTED STOREFRONT ROUTES --- */}
        {/* Home, About, Shop, Contact */}
        <Route path="/*" element={
          isAuthenticated ? (
            <div className="flex flex-col min-h-screen bg-black text-white">
              <Navbar onLogout={handleLogout} />
              <main className="flex-grow">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/shop" element={<div className="py-20 text-center font-serif text-4xl">COLLECTIONS</div>} />
                  <Route path="/about" element={<div className="py-20 text-center font-serif text-4xl uppercase">Our Legacy</div>} />
                  <Route path="/contact" element={<div className="py-20 text-center font-serif text-4xl">CONTACT US</div>} />
                  {/* Redirect any unknown store routes to Home */}
                  <Route path="*" element={<Navigate to="/" />} />
                </Routes>
              </main>
              <Footer />
            </div>
          ) : (
            <Navigate to="/login" replace />
          )
        } />
      </Routes>
    </Router>
  );
}

export default App;