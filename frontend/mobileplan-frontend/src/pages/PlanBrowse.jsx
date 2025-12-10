// src/pages/PlanBrowse.jsx
import React from 'react';
import { usePlans } from '../hooks/usePlans';
import FilterSidebar from '../components/FilterSidebar';
import PlanCard from '../components/PlanCard'; // Component to display a single plan
import LoadingSpinner from '../components/LoadingSpinner'; // Simple loading UI

const PlanBrowse = () => {
  const { plans, filters, setFilters, clearFilters, isLoading, isError, error, isFetching } = usePlans();
  
  // Function to update a single filter field
  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  if (isError) {
    return <div className="error-state p-8">Error fetching plans: {error.message}</div>;
  }

  return (
    <div className="max-w-7xl mx-auto p-4 md:p-8">
      <h1 className="text-4xl font-extrabold text-blue-800 mb-6">Explore Mobile Plans</h1>

      <div className="flex flex-col md:flex-row gap-8">
        
        {/* --- Sidebar (Filter & Sort Controls) --- */}
        <div className="w-full md:w-1/4 sticky top-4">
          <FilterSidebar 
            filters={filters} 
            onFilterChange={handleFilterChange} 
            onClear={clearFilters} 
            isFetching={isFetching}
          />
        </div>

        {/* --- Plan List --- */}
        <div className="w-full md:w-3/4">
          
          {/* Show a different loading indicator when fetching new data (but showing old data) */}
          {isFetching && !isLoading && <p className="text-sm text-gray-600 mb-4">Updating results...</p>}
          
          {isLoading && <LoadingSpinner message="Fetching initial plans..." />}

          {!isLoading && (!plans || plans.length === 0) ? (
            <div className="text-center p-12 bg-gray-50 rounded-lg">
              <p className="text-xl text-gray-700">No plans found matching your criteria. Try adjusting your filters!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6">
              {plans?.map(plan => (
                // Assuming PlanCard is responsible for displaying the plan data and links to details/customization
                <PlanCard key={plan.id} plan={plan} /> 
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlanBrowse;