// src/pages/OrderSuccess.jsx
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const OrderSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  // Retrieve the state passed from the checkout component
  const orderId = location.state?.orderId;
  const status = location.state?.status; // e.g., "ACTIVATED" or "FAILED"

  const isSuccess = status === 'ACTIVATED';

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-8">
      <div className="w-full max-w-lg p-10 bg-white shadow-2xl rounded-xl text-center">
        
        {isSuccess ? (
          <>
            <h1 className="text-5xl font-extrabold text-green-600 mb-4">🎉 Success!</h1>
            <p className="text-xl text-gray-800 mb-2">Plan **Activated** Successfully!</p>
            <p className="text-gray-600 mb-6">Order Reference: **#{orderId}**</p>
            <p className="text-sm italic text-gray-500">Your plan changes are now live. Usage tracking will begin shortly.</p>
          </>
        ) : (
          <>
            <h1 className="text-5xl font-extrabold text-red-600 mb-4">❌ Failed!</h1>
            <p className="text-xl text-gray-800 mb-2">Transaction **Failed** or Declined.</p>
            <p className="text-gray-600 mb-6">Order Reference: **#{orderId || 'N/A'}** (Status: {status})</p>
            <p className="text-sm italic text-gray-500">Please check your payment details or try again.</p>
          </>
        )}
        
        <button 
          onClick={() => navigate('/dashboard')} 
          className="primary-btn mt-6 bg-blue-600 hover:bg-blue-700 w-full md:w-auto"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};
export default OrderSuccess;