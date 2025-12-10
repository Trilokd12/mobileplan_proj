// src/pages/PlanDetails.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { fetchPlanDetails } from '../api/plan'; // Ensure this function is defined
import LoadingSpinner from '../components/LoadingSpinner';

const PlanDetails = () => {
    const { id } = useParams();
    const planId = parseInt(id);

    // Fetch the single plan details using its ID
    const { data: plan, isLoading, isError } = useQuery({
        queryKey: ['planDetails', planId],
        queryFn: () => fetchPlanDetails(planId),
        enabled: !isNaN(planId), // Only run query if ID is valid
    });

    if (isLoading) return <LoadingSpinner message="Loading plan details..." />;
    if (isError) return <div className="error-state">Error loading details for Plan ID: {planId}</div>;
    if (!plan) return <div className="error-state">Plan not found.</div>;

    return (
        <div className="max-w-4xl mx-auto mt-10 p-8 bg-white shadow-2xl rounded-lg">
            <h1 className="text-4xl font-extrabold text-blue-800 mb-4">{plan.name}</h1>
            <p className="text-xl text-gray-600 mb-6">{plan.description}</p>
            
            {/* ... Detailed breakdown of features using data from plan DTO ... */}
            
            <div className="mt-8">
                <p className="text-3xl font-bold text-green-700">Price: ₹{plan.price.toFixed(2)}</p>
                {/* Link back to customization or direct buy */}
            </div>
        </div>
    );
};
export default PlanDetails;
