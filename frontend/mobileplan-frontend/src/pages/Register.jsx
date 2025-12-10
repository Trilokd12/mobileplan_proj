// src/pages/Register.jsx
import React, { useState } from 'react';
import { register } from '../api/auth'; // Ensure this file exports 'register'
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({ 
    username: '', 
    email: '', 
    password: '', 
    mobile: '',
    role: ['user'] // Default role for signup
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1. Backend call (maps to your /api/auth/signup)
      await register(formData);
      
      // 2. Success and Redirection
      alert('Registration successful! Please sign in.'); 
      navigate('/login');
    } catch (error) {
      console.error("Registration error:", error.response?.data?.message || "Check network connection.");
      alert('Registration failed: ' + (error.response?.data?.message || 'Username/Email already in use.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-center text-gray-900">Create a New Account</h2>
        
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input name="username" type="text" placeholder="Username" required onChange={handleChange} className="input-field" />
          <input name="email" type="email" placeholder="Email Address" required onChange={handleChange} className="input-field" />
          <input name="password" type="password" placeholder="Password" required onChange={handleChange} className="input-field" />
          <input name="mobile" type="tel" placeholder="Mobile Number (Optional)" onChange={handleChange} className="input-field" />

          <button 
            type="submit" 
            className="primary-btn w-full"
            disabled={loading}
          >
            {loading ? 'Signing Up...' : 'Register Account'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Already have an account? <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">Log In</Link>
        </p>
      </div>
    </div>
  );
};
export default Register;