// src/hooks/useDebouncedPricing.js
import { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useMutation } from '@tanstack/react-query';
import { calculateCustomPrice } from '../api/plan';
import debounce from 'lodash.debounce';

const initialCustomization = {
  basePlanId: null,
  requestedDataGB: 0,
  requestedVoiceMins: 0,
  requestedSmsCount: 0,
  selectedAddOnIds: [], 
};

/**
 * Custom hook to manage plan customization state and debounce real-time price calculations.
 * * @param {number} planId - The ID of the base plan being customized.
 */
export const useDebouncedPricing = (planId) => {
  const [customization, setCustomization] = useState({
    ...initialCustomization,
    basePlanId: planId,
  });

  const isFirstRun = useRef(true); // Ref to handle the initial immediate calculation

  const mutation = useMutation({
    mutationFn: calculateCustomPrice,
  });

  // 1. STABILIZE MUTATION EXECUTION FUNCTION (useCallback)
  // This function, which calls the actual mutation, is guaranteed to be stable 
  // unless the TanStack mutation object itself changes.
  const executeMutate = useCallback((request) => {
    if (request.basePlanId) {
      mutation.mutate(request);
    }
  }, [mutation]);

  // 2. STABILIZE DEBOUNCED FUNCTION (useMemo)
  // This ensures the debounced function wrapper is created ONLY ONCE on mount.
  // We use executeMutate as the dependency so that the debounced function always 
  // calls the latest, stable mutation logic.
  const debouncedMutate = useMemo(
    () => debounce(executeMutate, 500), // Wait 500ms after user stops interacting
    [executeMutate]
  );

  // 3. EFFECT FOR TRIGGERING PRICE CALCULATION
  useEffect(() => {
    if (!planId) return;

    if (isFirstRun.current) {
        // First run: Calculate immediately (no debounce) to show the initial price
        executeMutate(customization); 
        isFirstRun.current = false;
    } else {
        // Subsequent runs: Use the debounced function for user interactions
        debouncedMutate(customization);
    }
    
    // Cleanup: IMPORTANT! Cancels any API call that is currently waiting in the debounce queue
    return () => {
      debouncedMutate.cancel();
    };
    
    // Dependencies: Only re-run the effect when user state changes (customization or planId)
  }, [customization, planId, debouncedMutate, executeMutate]);


  // Helper function to update single fields. This is what the UI calls.
  const updateCustomization = (name, value) => {
    setCustomization(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  return {
    customization,
    updateCustomization, 
    priceResult: mutation.data,
    isCalculating: mutation.isPending,
    calculationError: mutation.error,
    customPlanId: mutation.data?.customPlanId,
  };
};