package com.project.mobileplan.service;

import com.project.mobileplan.entities.UserProfile;
import com.project.mobileplan.exception.ResourceNotFoundException;
import com.project.mobileplan.repositories.UserProfileRepository;
import com.project.mobileplan.repositories.UserRepository;
import com.project.mobileplan.security.payload.request.ProfileUpdateRequest;
import com.project.mobileplan.security.payload.response.ProfileResponse;
import com.project.mobileplan.service.IProfileService; // Implement interface
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ProfileService implements IProfileService { // Implements interface

    private final UserProfileRepository userProfileRepository;
    private final UserRepository usersRepository;

    public ProfileService(UserProfileRepository userProfileRepository, UserRepository usersRepository) {
        this.userProfileRepository = userProfileRepository;
        this.usersRepository = usersRepository;
    }

    /**
     * Retrieves a user's full profile details by user ID.
     */
    @Override
    public ProfileResponse getProfileDetails(Long userId) {
        // We fetch UserProfile which also loads Users data via the @MapsId relationship
        UserProfile profile = userProfileRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found for ID: " + userId));

        return mapToProfileResponse(profile);
    }

    /**
     * Updates editable profile fields.
     * US 1.4: As a customer, I want to edit my personal details.
     */
    @Override
    @Transactional
    public ProfileResponse updateProfileDetails(Long userId, ProfileUpdateRequest request) {
        UserProfile profile = userProfileRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found for ID: " + userId));

        // 1. Update fields
        profile.setFirstName(request.getFirstName());
        profile.setLastName(request.getLastName());
        profile.setAddressLine1(request.getAddressLine1());
        profile.setCity(request.getCity());
        profile.setPostalCode(request.getPostalCode());

        // 2. Save (changes are flushed automatically by @Transactional)
        UserProfile updatedProfile = userProfileRepository.save(profile);

        return mapToProfileResponse(updatedProfile);
    }

    // Helper to map entity to response DTO
    private ProfileResponse mapToProfileResponse(UserProfile profile) {
        ProfileResponse response = new ProfileResponse();
        response.setId(profile.getId());
        response.setFirstName(profile.getFirstName());
        response.setLastName(profile.getLastName());
        response.setAddressLine1(profile.getAddressLine1());
        response.setCity(profile.getCity());
        response.setPostalCode(profile.getPostalCode());

        // Data from the Users entity (for display)
        response.setUsername(profile.getUser().getUsername());
        response.setEmail(profile.getUser().getEmail());
        response.setMobile(profile.getUser().getMobile());

        return response;
    }
}
