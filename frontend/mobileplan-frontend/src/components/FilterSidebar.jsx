// src/components/FilterSidebar.jsx
import React from 'react';

const FilterSidebar = ({ filters, onFilterChange, onClear, isFetching }) => {

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    // Ensure numeric values are converted, or null if empty
    const processedValue = (name === 'maxPrice' || name.startsWith('min')) 
      ? (value ? parseFloat(value) : null)
      : value;
      
    onFilterChange(name, processedValue);
  };

  return (
    <aside className="p-6 bg-white rounded-lg shadow-xl space-y-5">
      <h3 className="text-2xl font-bold text-gray-800 border-b pb-3">Plan Filters</h3>
      
      {/* --- Price Filter (maxPrice) --- */}
      <div>
        <label htmlFor="maxPrice" className="block text-sm font-medium text-gray-700 mb-1">Max Price: ₹{filters.maxPrice || 'Any'}</label>
        <input 
          id="maxPrice"
          name="maxPrice" 
          type="range" 
          min="100" 
          max="1500" 
          step="50"
          value={filters.maxPrice || 1500}
          onChange={handleInputChange}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
        />
      </div>

      {/* --- Data Filter (minDataGB) --- */}
      <div>
        <label htmlFor="minDataGB" className="block text-sm font-medium text-gray-700 mb-1">Min Data (GB)</label>
        <input 
          id="minDataGB" 
          name="minDataGB" 
          type="number" 
          placeholder="e.g., 10"
          value={filters.minDataGB || ''}
          onChange={handleInputChange}
          className="input-field mt-1"
        />
      </div>
      
      {/* --- Sort By Control (sortBy, sortDirection) --- */}
      <div>
        <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
        <select 
          id="sortBy" 
          name="sortBy" 
          value={filters.sortBy}
          onChange={handleInputChange}
          className="input-field mt-1"
        >
          <option value="basePrice">Price</option>
          <option value="dataLimitGB">Data Limit</option>
          <option value="validityDays">Validity</option>
        </select>
      </div>

      <div>
        <label htmlFor="sortDirection" className="block text-sm font-medium text-gray-700 mb-1">Direction</label>
        <select 
          id="sortDirection" 
          name="sortDirection" 
          value={filters.sortDirection}
          onChange={handleInputChange}
          className="input-field mt-1"
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>
      
      {/* --- Action Buttons --- */}
      <button 
        onClick={onClear}
        className="secondary-btn w-full mt-4 border border-gray-300 text-gray-700"
        disabled={isFetching}
      >
        Clear Filters
      </button>

    </aside>
  );
};
export default FilterSidebar;