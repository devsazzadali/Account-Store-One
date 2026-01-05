
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetail from './pages/ProductDetail';
import UserDashboard from './pages/UserDashboard';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import SupportChat from './components/SupportChat';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Application now defaults to Dark Mode for premium feel
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#121212] transition-colors duration-500">
      <Navbar />
      <main className="flex-grow pt-[72px]">
        {children}
      </main>
      <Footer />
      <SupportChat />
    </div>
  );
};

const AppRoutes = () => {
  const { role, user } = useAppContext();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/login" element={<Login />} />
      
      {/* Protected User Routes */}
      <Route 
        path="/dashboard" 
        element={user ? <UserDashboard /> : <Navigate to="/login" />} 
      />
      
      {/* Protected Admin Routes */}
      <Route 
        path="/admin/*" 
        element={role === 'ADMIN' ? <AdminDashboard /> : <Navigate to="/" />} 
      />
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <MainLayout>
          <AppRoutes />
        </MainLayout>
      </Router>
    </AppProvider>
  );
};

export default App;
