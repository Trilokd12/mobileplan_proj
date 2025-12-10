package com.project.mobileplan.controller;


import com.project.mobileplan.security.payload.request.CustomizationRequest;
import com.project.mobileplan.security.payload.response.CustomPlanResult;
import com.project.mobileplan.service.PricingEngineService;
import com.project.mobileplan.service.UserDetailsImpl;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*")
public class PricingController {

    private final PricingEngineService pricingEngineService;

    public PricingController(PricingEngineService pricingEngineService) {
        this.pricingEngineService = pricingEngineService;
    }

    /**
     * Endpoint for real-time calculation of a customized plan's price.
     * US 3.2: As a customer, I want the cost to dynamically update based on my customizations.
     */
    @PostMapping("/customize")
    @PreAuthorize("isAuthenticated()") // Ensure only authenticated users can access
    public ResponseEntity<CustomPlanResult> calculateCustomPrice(@Valid @RequestBody CustomizationRequest request) {
        // --- 1. Get User ID from Security Context ---
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        Long userId = userDetails.getId();

        // --- 2. Calculate Price ---
        CustomPlanResult result = pricingEngineService.calculatePrice(request);

        // --- 3. Save Plan and Link to User ---
        Long customPlanId = pricingEngineService.saveCustomPlan(request, result, userId);

        // Optional: Add the new ID to the result DTO so the frontend can add it to the cart
        // result.setCustomPlanId(customPlanId);

        return ResponseEntity.ok(result);
    }
}
