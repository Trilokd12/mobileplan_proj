package com.project.mobileplan.controller;


import com.project.mobileplan.security.payload.request.ProfileUpdateRequest;
import com.project.mobileplan.security.payload.response.ProfileResponse;
import com.project.mobileplan.service.IProfileService; // Inject the interface
import com.project.mobileplan.service.UserDetailsImpl;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/profile")
@CrossOrigin(origins = "*")
@PreAuthorize("hasAuthority('ROLE_USER')") // Ensure access is restricted to logged-in users
public class ProfileController {

    private final IProfileService profileService; // Use the interface

    public ProfileController(IProfileService profileService) { // Constructor injection with interface
        this.profileService = profileService;
    }

    // Helper to get ID from JWT
    private Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return userDetails.getId();
    }

    /**
     * Retrieves the authenticated user's profile details.
     */
    @GetMapping
    public ResponseEntity<ProfileResponse> getProfile() {
        Long userId = getCurrentUserId();
        ProfileResponse profile = profileService.getProfileDetails(userId);
        return ResponseEntity.ok(profile);
    }


    @PutMapping("/update")
    public ResponseEntity<ProfileResponse> updateProfile(@Valid @RequestBody ProfileUpdateRequest request) {
        Long userId = getCurrentUserId();
        ProfileResponse updatedProfile = profileService.updateProfileDetails(userId, request);
        return ResponseEntity.ok(updatedProfile);
    }
}
