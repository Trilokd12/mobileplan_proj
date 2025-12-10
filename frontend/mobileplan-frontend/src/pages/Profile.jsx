// src/pages/Profile.jsx
import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchProfile, updateProfile } from '../api/profile';

const Profile = () => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  // 1. Fetch Profile Data (Caching provided by useQuery)
  const { data: profile, isLoading, isError } = useQuery({
    queryKey: ['profile'],
    queryFn: fetchProfile,
  });

  // Load fetched data into local form state when available
  useEffect(() => {
    if (profile) {
      // Use the ProfileResponse fields (firstName, lastName, etc.)
      setFormData({
        firstName: profile.firstName || '',
        lastName: profile.lastName || '',
        addressLine1: profile.addressLine1 || '',
        city: profile.city || '',
        postalCode: profile.postalCode || '',
      });
    }
  }, [profile]);

  // 2. Profile Update Mutation
  const updateMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (updatedData) => {
      // CRITICAL: Invalidate the query to force a fresh fetch or update the cache directly
      queryClient.setQueryData(['profile'], updatedData);
      setIsEditing(false);
      alert('Profile updated successfully!');
    },
    onError: (error) => {
      alert('Error updating profile: ' + (error.response?.data?.message || error.message));
    }
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    // 3. Trigger the mutation with the form data (matches ProfileUpdateRequest DTO)
    updateMutation.mutate(formData);
  };

  if (isLoading) return <div className="loading-state">Loading profile...</div>;
  if (isError) return <div className="error-state">Error loading profile data.</div>;

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white shadow-xl rounded-lg">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">My Profile Details</h2>

      {/* --- Read-Only Display --- */}
      <div className="mb-8 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-semibold text-lg mb-2">Account Credentials</h4>
        <p>Username: **{profile.username}**</p>
        <p>Email: **{profile.email}**</p>
        <p>Mobile: **{profile.mobile || 'N/A'}**</p>
        {/* Note: Username/Email updates are handled via separate, secure endpoints in a real app */}
      </div>

      {/* --- Edit Form --- */}
      <form onSubmit={handleUpdate} className="space-y-4">
        <h4 className="font-semibold text-lg border-b pb-2">Personal & Address Details</h4>

        {['firstName', 'lastName', 'addressLine1', 'city', 'postalCode'].map((field) => (
          <div key={field}>
            <label htmlFor={field} className="block text-sm font-medium text-gray-700 capitalize">
              {field.replace(/([A-Z])/g, ' $1')}
            </label>
            <input
              id={field}
              name={field}
              type="text"
              value={formData[field] || ''}
              onChange={handleChange}
              disabled={updateMutation.isPending || !isEditing}
              className="input-field mt-1"
            />
          </div>
        ))}

        <div className="flex justify-start space-x-4 pt-4">
          {!isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="primary-btn bg-green-600 hover:bg-green-700"
            >
              Edit Details
            </button>
          ) : (
            <>
              <button
                type="submit"
                className="primary-btn"
                disabled={updateMutation.isPending}
              >
                {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsEditing(false);
                  setFormData({
                    firstName: profile.firstName || '',
                    lastName: profile.lastName || '',
                    addressLine1: profile.addressLine1 || '',
                    city: profile.city || '',
                    postalCode: profile.postalCode || '',
                  }); // Reset form to current profile data
                }}
                className="secondary-btn border border-gray-300 text-gray-700 hover:bg-gray-100"
              >
                Cancel
              </button>
            </>
          )}
        </div>
        {updateMutation.isError && <p className="text-red-600 mt-2">Update failed. Try again.</p>}
      </form>
    </div>
  );
};

export default Profile;