// src/pages/PlanCustomizerPage.jsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import PlanCustomizer from '../components/PlanCustomizer';
// Ensure you have an AddToCart handler function defined or use a store/hook

const PlanCustomizerPage = () => {
    // 1. Get the dynamic parameter from the URL
    const { id } = useParams();
    const navigate = useNavigate();
    const basePlanId = parseInt(id); // Convert the string parameter to an integer

    // 2. Handler to proceed to checkout after customization
    const handleAddToCart = ({ planId, isCustom, price }) => {
        // Redirect to checkout, passing state about the newly customized plan
        navigate('/checkout', {
            state: { 
                planToPurchaseId: planId, 
                isCustomPlan: isCustom,
                finalPrice: price // Pass the final calculated price
            }
        });
    };

    if (isNaN(basePlanId)) {
        return <div className="error-state">Invalid Plan ID provided.</div>;
    }

    return (
        <div className="py-10 bg-gray-50">
            <PlanCustomizer 
                basePlanId={basePlanId} 
                onAddToCart={handleAddToCart} 
            />
        </div>
    );
};
export default PlanCustomizerPage;