// src/pages/Login.jsx
import React, { useState } from 'react';
import { login } from '../api/auth'; // Ensure this file exists and exports 'login'
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../state/authStore'; // Ensure this file exists

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const authStoreLogin = useAuthStore(state => state.login);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // 1. Backend call (maps to your /api/auth/signin)
      const response = await login(formData);
      const { accessToken, id, username, email } = response.data; 

      // 2. Global State Update (Saves JWT)
      authStoreLogin(accessToken, { id, username, email }); 
      
      // 3. Redirection
      navigate('/dashboard'); 

    } catch (error) {
      console.error("Login error:", error.response?.data?.message || "Check network connection.");
      alert('Login failed: ' + (error.response?.data?.message || 'Invalid credentials or server error.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-xl">
        <h2 className="text-3xl font-bold text-center text-gray-900">Sign In to Plan Manager</h2>
        
        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email Address</label>
            <input 
              id="email" 
              name="email" 
              type="email" 
              required 
              onChange={handleChange}
              className="input-field mt-1"
            />
          </div>

          {/* Password Input */}
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
            <input 
              id="password" 
              name="password" 
              type="password" 
              required 
              onChange={handleChange}
              className="input-field mt-1"
            />
          </div>

          {/* Submit Button */}
          <button 
            type="submit" 
            className="primary-btn w-full"
            disabled={loading}
          >
            {loading ? 'Logging In...' : 'Log In'}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600">
          Don't have an account? <Link to="/register" className="font-medium text-blue-600 hover:text-blue-500">Register Now</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;