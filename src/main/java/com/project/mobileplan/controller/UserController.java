package com.project.mobileplan.controller;

import com.project.mobileplan.service.StatusService;
import com.project.mobileplan.service.UserDetailsImpl;
import com.project.mobileplan.security.payload.response.UserStatusResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/user") // Clearer context for user-related actions
@CrossOrigin(origins = "*")
@PreAuthorize("hasAuthority('ROLE_USER')")
public class UserController {

    private final StatusService statusService;

    public UserController(StatusService statusService) {
        this.statusService = statusService;
    }

    // Helper to get ID from JWT
    private Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        return userDetails.getId();
    }

    /**
     * Retrieves the user's current plan status for the dashboard.
     * Maps to Journey 5.
     */
    @GetMapping("/status")
    public ResponseEntity<UserStatusResponse> getActivePlanStatus() {
        Long userId = getCurrentUserId();
        UserStatusResponse status = statusService.getActivePlanStatus(userId);
        return ResponseEntity.ok(status);
    }
}