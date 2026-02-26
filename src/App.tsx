import React from 'react';
import { BrowserRouter as Router,Route,Routes } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './pages/AdminDashboard';
import GeneralDashBoard from './pages/GeneralDashBoard';
import ServiceProviderDashBoard from './pages/ServiceProviderDashBoard';

function App() {
  
  return (
    <Router>
      <Routes>
         <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/dashboard" element={<GeneralDashBoard />} />
        <Route path="/provider" element={<ServiceProviderDashBoard />} />
      </Routes>
    </Router>
  );
}

export default App
