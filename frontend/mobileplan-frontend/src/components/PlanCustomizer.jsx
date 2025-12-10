// src/components/PlanCustomizer.jsx
import React, { useState } from 'react';
// import { useDebouncedPricing } from '../hooks/useDebouncedPricing';
import LoadingSpinner from './LoadingSpinner';
import { calculateCustomPrice } from '../api/plan';

const initialCustomization = {
  basePlanId: null,
  requestedDataGB: 0,
  requestedVoiceMins: 0,
  requestedSmsCount: 0,
  selectedAddOnIds: [],
};

// This component receives the ID of the base plan the user wants to customize
const PlanCustomizer = ({ basePlanId, onAddToCart }) => {
  // const {
  //   customization,
  //   updateCustomization,
  //   priceResult,
  //   isCalculating,
  //   customPlanId,
  //   calculationError,
  // } = useDebouncedPricing(basePlanId);
  const [customization, setCustomization] = useState({
    ...initialCustomization,
    basePlanId,
  });

  const [priceResult, setPriceResult] = useState(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [calculationError, setCalculationError] = useState(false);
  const [customPlanId, setCustomPlanId] = useState(null);

  const fetchPrice = async (signal) => {
    try {
      const priceData = await calculateCustomPrice(customization, signal);
      return priceData;
    } catch (error) {
      console.error("Price calculation error:", error);
      return null
    }
  };



  // Example data for demonstration (replace with actual plan limits)
  const MAX_DATA = 50;
  const MAX_SMS = 500;

  const handleSliderChange = (e) => {
    const controller = new AbortController();
    const { name, value } = e.target;
    // Sliders usually return string, convert to integer
    setCustomization(prev => ({
      ...prev,
      [name]: value,
    }));
    fetchPrice(controller.signal).then(priceData => {
      if (priceData) {
        setPriceResult(priceData);
        setCustomPlanId(priceData.customPlanId);
        setCalculationError(false);
      } else {
        setCalculationError(true);
      }
    });
    return () => controller.abort();
  };

  const handleAddCart = () => {
    if (customPlanId && priceResult) {
      // Pass the necessary data back to the parent component (e.g., Cart/Checkout)
      onAddToCart({
        planId: customPlanId,
        isCustom: true,
        price: priceResult.totalFinalPrice,
      });
    } else {
      alert("Please finalize your customization before adding to cart.");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-2xl">
      <h2 className="text-3xl font-bold mb-6 text-blue-800">Customize Your Plan</h2>

      {/* --- Customization Controls --- */}
      <div className="space-y-6 mb-8">

        {/* Data Slider */}
        <div className="customizer-control">
          <label className="block text-lg font-medium text-gray-700">
            Extra Data (GB): **{customization.requestedDataGB} GB**
          </label>
          <input
            type="range"
            name="requestedDataGB"
            min="0"
            max={MAX_DATA}
            step="1"
            value={customization.requestedDataGB}
            onChange={handleSliderChange}
            className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer mt-2"
          />
        </div>

        {/* SMS Slider */}
        <div className="customizer-control">
          <label className="block text-lg font-medium text-gray-700">
            Extra SMS Count: **{customization.requestedSmsCount}**
          </label>
          <input
            type="range"
            name="requestedSmsCount"
            min="0"
            max={MAX_SMS}
            step="10"
            value={customization.requestedSmsCount}
            onChange={handleSliderChange}
            className="w-full h-2 bg-blue-100 rounded-lg appearance-none cursor-pointer mt-2"
          />
        </div>

        {/* Voice Mins (Simplified for this example) */}
        <div className="customizer-control">
          <label className="block text-lg font-medium text-gray-700">
            Voice Minutes: **{customization.requestedVoiceMins} Mins** (Future: Add Slider)
          </label>
          <p className="text-sm text-gray-500 italic">Voice customization is currently fixed at 0 for the MVP.</p>
        </div>

      </div>

      {/* --- Real-Time Price Summary --- */}
      <div className="price-summary p-6 border-t-2 border-dashed border-gray-200">
        <h3 className="text-xl font-bold mb-3">Price Breakdown</h3>

        {isCalculating && (
          <div className="flex items-center text-blue-600 font-semibold">
            <LoadingSpinner size="sm" />
            <span className="ml-2">Calculating price...</span>
          </div>
        )}

        {calculationError && (
          <div className="text-red-600 font-semibold">
            Error: Failed to fetch price. Check server connection.
          </div>
        )}

        {!isCalculating && priceResult && (
          <div className="space-y-1">
            <p>Base Cost: <span className="float-right">₹{priceResult.baseCost.toFixed(2)}</span></p>
            <p>Add-On Cost: <span className="float-right">₹{priceResult.addOnCost.toFixed(2)}</span></p>
            <p>Taxes (10%): <span className="float-right">₹{priceResult.totalTaxes.toFixed(2)}</span></p>
            <hr className="my-2" />
            <p className="text-2xl font-extrabold text-green-700">
              Total Final Price: <span className="float-right">₹{priceResult.totalFinalPrice.toFixed(2)}</span>
            </p>
          </div>
        )}
      </div>

      {/* --- Action Button --- */}
      <button
        onClick={handleAddCart}
        className="primary-btn w-full mt-6"
        disabled={isCalculating || !priceResult || calculationError}
      >
        Add Customized Plan to Cart
      </button>
    </div>
  );
};
export default PlanCustomizer;