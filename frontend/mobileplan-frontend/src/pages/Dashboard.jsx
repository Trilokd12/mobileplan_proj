// src/pages/Dashboard.jsx
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchUserStatus } from '../api/user';
import { Link } from 'react-router-dom';
import { useAuthStore } from '../state/authStore';

const Dashboard = () => {
  // Fetch user status, caching it under the key 'userStatus'
  const { data: status, isLoading, isError, error } = useQuery({
    queryKey: ['userStatus'],
    queryFn: fetchUserStatus,
    staleTime: 1000 * 60, // Data is considered fresh for 1 minute
  });
  
  // Get the logged-in user's name from the auth store for personalization
  const { user } = useAuthStore(state => state); // Assuming you add 'user' to authStore in J1

  if (isLoading) return <div className="p-8 text-center">Loading your dashboard...</div>;
  if (isError) return <div className="error-state p-8">Error fetching plan status: {error.message}</div>;

  const isPlanActive = status?.activePlanName && status?.expiryDate;

  return (
    <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-6">
        Welcome Back, {user?.username || 'Customer'}!
      </h1>

      {/* --- 1. Current Plan Status Card (Journey 5) --- */}
      <div className={`p-6 rounded-lg shadow-2xl mb-8 ${isPlanActive ? 'bg-white border-l-4 border-blue-600' : 'bg-red-50'}`}>
        <h2 className="text-2xl font-semibold mb-4">Current Active Plan</h2>
        
        {isPlanActive ? (
          <>
            <p className="text-4xl font-bold text-blue-800 mb-2">{status.activePlanName}</p>
            <div className="grid grid-cols-3 gap-4 text-lg">
              <p>Data Remaining: **{status.remainingDataGB || 'N/A'} GB**</p>
              <p>Expiry Date: **{status.expiryDate}**</p>
              <p>Days Left: **{status.daysRemaining}**</p>
            </div>
            
            <div className="mt-4 flex space-x-4">
              <Link to="/plans" className="primary-btn bg-green-600">Renew / Modify Plan</Link>
              <button 
                // Placeholder for future AI integration (Journey 7)
                className="secondary-btn border border-gray-400 text-gray-700" 
                onClick={() => alert("Launching AI Assistant...")}
              >
                Ask AI Assistant
              </button>
            </div>
          </>
        ) : (
          <p className="text-xl text-red-700">You currently do not have an active plan. Please select one below!</p>
        )}
      </div>
      
      {/* --- 2. Quick Action Tiles (Links to other Journeys) --- */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <ActionTile title="Browse All Plans" description="Explore new standard and promotional offers." link="/plans" />
        <ActionTile title="View Order History" description="Check past purchases and manage invoices." link="/history" />
        <ActionTile title="Update Profile" description="Edit your contact and address details." link="/profile" />
      </div>

    </div>
  );
};

// Simple reusable component for Action Tiles
const ActionTile = ({ title, description, link }) => (
  <Link to={link} className="block p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition duration-300 transform hover:scale-[1.02]">
    <h3 className="text-xl font-bold text-blue-700">{title}</h3>
    <p className="text-gray-600 mt-2">{description}</p>
  </Link>
);

export default Dashboard;