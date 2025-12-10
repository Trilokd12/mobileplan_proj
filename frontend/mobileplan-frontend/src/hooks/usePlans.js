// src/hooks/usePlans.js
import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchFilteredPlans } from '../api/plan'; // Assumes fetchFilteredPlans is defined

const initialFilters = {
  maxPrice: null,
  minDataGB: null,
  minVoiceMins: null,
  minValidityDays: null,
  sortBy: 'basePrice',
  sortDirection: 'asc',
};

export const usePlans = () => {
  // Local state to hold the current filters (mirroring PlanFilterRequest)
  const [filters, setFilters] = useState(initialFilters);

  // TanStack Query hook
  const { data, isLoading, isError, error, refetch } = useQuery({
    // CRITICAL: The query key changes when 'filters' changes, triggering a new API call
    queryKey: ['plans', filters],
    // The query function sends the current filter state to the backend
    queryFn: () => fetchFilteredPlans(filters),
    staleTime: 1000 * 60 * 5, // Cache plan data for 5 minutes
    keepPreviousData: true, // Keep old data visible while fetching new data (better UX)
  });
  
  // Function to reset all filters to their initial state
  const clearFilters = () => setFilters(initialFilters);

  return {
    plans: data,
    filters,
    setFilters, // Use this to update any filter (e.g., price, data limit)
    clearFilters,
    isLoading,
    isError,
    error,
    refetch,
  };
};