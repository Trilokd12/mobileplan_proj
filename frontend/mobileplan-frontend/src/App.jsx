// src/App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './state/authStore';
import PlanDetails from './pages/PlanDetails';
import PlanCustomizerPage from './pages/PlanCustomizerPage';

// Page Components (Create these files later)
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import PlanBrowse from './pages/PlanBrowse'; 

// 1. The HOC (Higher-Order Component) for Protected Routes
const PrivateRoute = ({ children }) => {
  const isAuthenticated = useAuthStore(state => state.isAuthenticated);
  // If not authenticated, redirect them to the login page
  return isAuthenticated ? children : <Navigate to="/login" />; 
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* Protected Routes (Must be logged in) */}
        <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
        <Route path="/plans" element={<PrivateRoute><PlanBrowse /></PrivateRoute>} />
        
        {/* Details View - CAPTURES :id from the URL */}
        <Route path="/plans/details/:id" element={<PrivateRoute><PlanDetails /></PrivateRoute>} /> 
        
        {/* Customizer View - CAPTURES :id from the URL */}
        <Route path="/plans/customize/:id" element={<PrivateRoute><PlanCustomizerPage /></PrivateRoute>} />
        
        {/* Journey 4: Checkout */}
        {/* <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} /> */}
        {/* Default redirect to dashboard if authenticated, or login if not */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;