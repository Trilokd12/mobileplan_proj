// src/pages/Checkout.jsx
import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { placeCheckoutOrder } from '../api/order';
import LoadingSpinner from '../components/LoadingSpinner';

// Note: Ensure this path is added to your App.jsx router: <Route path="/checkout" element={<PrivateRoute><Checkout /></PrivateRoute>} />
const Checkout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  // 1. Retrieve purchase details passed via React Router state
  const { planToPurchaseId, isCustomPlan, finalPrice } = location.state || {};
  
  // 2. Mock Payment Input (uses logic from your PaymentService)
  const [paymentToken, setPaymentToken] = useState('SUCCESS'); // Default to SUCCESS for mock
  
  // Handle case where state is missing (user navigated directly)
  if (!planToPurchaseId || !finalPrice) {
    return <div className="error-state p-8">Error: No plan selected for purchase. Please go back to browse plans.</div>;
  }

  // 3. Define the mutation hook for the transaction
  const checkoutMutation = useMutation({
    mutationFn: placeCheckoutOrder,
    
    // Success Handler: Transaction successful
    onSuccess: (orderData) => {
      // CRITICAL: Invalidate dashboard query to show new active plan
      queryClient.invalidateQueries({ queryKey: ['userStatus'] });
      queryClient.invalidateQueries({ queryKey: ['orders'] });
      
      // Navigate to success page, passing the status/ID
      navigate('/order-success', { 
        state: { 
          orderId: orderData.id, 
          status: orderData.status // "ACTIVATED" or "FAILED"
        } 
      });
    },
    
    // Error Handler: Transaction failed (e.g., PaymentFailedException)
    onError: (error) => {
        // Navigate to success page to show the failure status
        navigate('/order-success', { 
            state: { 
                orderId: null, // No final order ID if transaction failed
                status: 'FAILED'
            } 
        });
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 4. Construct the CheckoutRequest DTO
    const request = {
      paymentToken: paymentToken,
      customPlanId: isCustomPlan ? planToPurchaseId : null,
      basePlanId: !isCustomPlan ? planToPurchaseId : null,
    };

    // 5. Trigger the mutation
    checkoutMutation.mutate(request);
  };
  
  const { isPending, isError, error } = checkoutMutation;

  // --- Render Logic ---
  return (
    <div className="max-w-xl mx-auto mt-10 p-8 bg-white shadow-2xl rounded-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800 border-b pb-3">Review & Pay</h2>
      
      <div className="mb-6">
        <p className="text-lg font-semibold">Plan ID: <span className="float-right">{planToPurchaseId}</span></p>
        <p className="text-lg">Plan Type: <span className="float-right font-medium">{isCustomPlan ? 'Customized Plan' : 'Standard Plan'}</span></p>
        <h3 className="text-4xl font-extrabold mt-3 text-blue-600">
          Total Due: <span className="float-right">₹{finalPrice.toFixed(2)}</span>
        </h3>
      </div>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <h4 className="text-xl font-semibold">Payment Details (Mock)</h4>
        
        <label className="block text-gray-700">
          Simulate Payment Result:
          <select 
            value={paymentToken} 
            onChange={(e) => setPaymentToken(e.target.value)}
            disabled={isPending}
            className="input-field mt-2"
          >
            <option value="SUCCESS">SUCCESS (Activate Plan)</option>
            <option value="FAIL">FAIL (Payment Declined)</option>
          </select>
        </label>
        
        <button 
          type="submit" 
          className="primary-btn w-full flex items-center justify-center"
          disabled={isPending}
        >
          {isPending ? <LoadingSpinner message="Processing Order..." size="sm" /> : 'Complete Secure Payment'}
        </button>
      </form>

      {isError && (
        <p className="text-red-600 mt-4 text-center">
          Order failed: {(error.response?.data?.message || 'Server error occurred.')}
        </p>
      )}
    </div>
  );
};
export default Checkout;
