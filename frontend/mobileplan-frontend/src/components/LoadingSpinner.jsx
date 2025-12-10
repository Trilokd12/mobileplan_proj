// src/components/LoadingSpinner.jsx
import React from 'react';

// Tailwind class for a rotating spinner animation
const SPINNER_CLASS = 'animate-spin rounded-full border-4 border-t-4 border-blue-200 border-t-blue-600';

/**
 * A reusable loading spinner component.
 * @param {string} message - Text displayed next to the spinner.
 * @param {string} size - Size variant ('sm', 'md', 'lg').
 */
const LoadingSpinner = ({ message = 'Loading data...', size = 'md' }) => {
    
    // Define size based on prop
    let spinnerSizeClasses = 'h-8 w-8';
    if (size === 'sm') {
        spinnerSizeClasses = 'h-4 w-4 border-2 border-t-2';
    } else if (size === 'lg') {
        spinnerSizeClasses = 'h-12 w-12';
    }

    return (
        <div className="flex items-center justify-center p-4 text-gray-700">
            <div className={`${SPINNER_CLASS} ${spinnerSizeClasses}`}></div>
            {message && <p className={`ml-3 ${size === 'sm' ? 'text-sm' : 'text-base'}`}>{message}</p>}
        </div>
    );
};

export default LoadingSpinner;