// src/components/PlanCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

/**
 * Displays the details of a single mobile plan with CTAs.
 * @param {object} plan - A PlanResponse DTO object.
 */
const PlanCard = ({ plan }) => {
    // Ensure the price is formatted correctly
    const formattedPrice = plan?.price ? `₹${plan.price.toFixed(2)}` : 'N/A';
    
    // Determine the color of the price for visual emphasis
    const priceColor = plan?.price > 1000 ? 'text-red-600' : 'text-green-600';

    if (!plan) return null;

    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-lg hover:shadow-xl transition duration-300 overflow-hidden">
            
            <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{plan.description}</p>
                
                {/* --- Key Features Grid --- */}
                <div className="grid grid-cols-3 gap-4 border-t border-b py-4 mb-4">
                    <div className="text-center">
                        <p className="text-sm text-gray-500">Validity</p>
                        <p className="font-bold text-lg text-indigo-600">{plan.validityDays} Days</p>
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-gray-500">Data</p>
                        <p className="font-bold text-lg text-indigo-600">{plan.dataDetails}</p>
                    </div>
                    <div className="text-center">
                        <p className="text-sm text-gray-500">Voice</p>
                        <p className="font-bold text-lg text-indigo-600">{plan.voiceDetails}</p>
                    </div>
                </div>

                {/* --- Price and Actions --- */}
                <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                        <p className="text-xl font-medium text-gray-500">Base Price</p>
                        <p className={`text-4xl font-extrabold ${priceColor}`}>{formattedPrice}</p>
                    </div>
                    
                    <div className="flex flex-col space-y-2">
                        {/* Link to Plan Details (Journey 2: View Details) */}
                        <Link 
                            to={`/plans/details/${plan.id}`} 
                            className="text-center px-4 py-2 text-sm font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition duration-150"
                        >
                            View Details
                        </Link>
                        {/* Link to Customization/Checkout (Journey 3 & 4) */}
                        <Link 
                            to={`/plans/customize/${plan.id}`} 
                            className="text-center px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 primary-btn"
                        >
                            Customize & Buy
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlanCard;