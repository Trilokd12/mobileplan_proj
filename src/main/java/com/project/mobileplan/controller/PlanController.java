package com.project.mobileplan.controller;

import com.project.mobileplan.security.payload.request.PlanFilterRequest;
import com.project.mobileplan.security.payload.response.PlanResponse;
import com.project.mobileplan.service.PlanService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/plans")
@CrossOrigin(origins = "*")
public class PlanController {

    private final PlanService planService;

    public PlanController(PlanService planService) {
        this.planService = planService;
    }

    /**
     * Endpoint to browse all available mobile plans.
     * Accessible publicly (or by any authenticated user, depending on business rules).
     * US 2.1: As a customer, I want to browse all available mobile plans.
     */
    @GetMapping
    public ResponseEntity<List<PlanResponse>> getAllPlans() {
        List<PlanResponse> plans = planService.getAllPlans();

        if (plans.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(plans);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PlanResponse> getPlanDetails(@PathVariable Long id) {
        PlanResponse plan = planService.getPlanDetails(id);
        return ResponseEntity.ok(plan);
    }
    @GetMapping("/search")
    public ResponseEntity<List<PlanResponse>> searchPlans(@ModelAttribute PlanFilterRequest request) {
        // Use the new service method that accepts the request object
        List<PlanResponse> plans = planService.getFilteredAndSortedPlans(request);

        if (plans.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(plans);
    }
}
