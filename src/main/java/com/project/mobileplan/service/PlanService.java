package com.project.mobileplan.service;


import com.project.mobileplan.entities.Plan;
import com.project.mobileplan.exception.ResourceNotFoundException;
import com.project.mobileplan.repositories.PlanRepository;
import com.project.mobileplan.security.payload.request.PlanFilterRequest;
import com.project.mobileplan.security.payload.response.PlanResponse;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.data.domain.Sort;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PlanService implements IPlanService{

    private final PlanRepository planRepository;

    public PlanService(PlanRepository planRepository) {
        this.planRepository = planRepository;
    }

    /**
     * Fetches all plans and maps them to the response DTO.
     * @return List of PlanResponse DTOs.
     */
    @Override
    public List<PlanResponse> getAllPlans() {
        List<Plan> plans = planRepository.findAll();

        // Map the Plan entity to the simpler PlanResponse DTO
        return plans.stream()
                .map(this::mapToPlanResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PlanResponse getPlanDetails(Long id) {
        // Use orElseThrow for clean exception handling
        Plan plan = planRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Plan not found with ID: " + id));

        return mapToPlanResponse(plan); // Reusing the existing mapping method
    }

    @Override
    public List<PlanResponse> getFilteredAndSortedPlans(PlanFilterRequest request) {
        // 1. Define Sorting
        Sort sort = Sort.by(
                request.getSortDirection().equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC,
                request.getSortBy()
        );

        // 2. Define Filtering (using Specification for dynamic WHERE clauses)
        Specification<Plan> spec = buildSpecification(request);

        // 3. Execute Query with Specification and Sort
        // NOTE: You'll need to update PlanRepository to extend JpaSpecificationExecutor<Plan>
        List<Plan> plans = planRepository.findAll(spec, sort);

        return plans.stream()
                .map(this::mapToPlanResponse)
                .collect(Collectors.toList());
    }

    // Helper method to build dynamic JPA Specification (required for clean filtering)

    private Specification<Plan> buildSpecification(PlanFilterRequest request) {
        //Specification<Plan> spec = Specification.where(null); // Start with no restrictions

        Specification<Plan> spec = (root, query, builder) -> builder.conjunction();


        if (request.getMaxPrice() != null) {
            // Filter: basePrice <= maxPrice
            spec = spec.and((root, query, builder) ->
                    builder.lessThanOrEqualTo(root.get("basePrice"), request.getMaxPrice())
            );
        }
        if (request.getMinDataGB() != null) {
            // Filter: dataLimitGB >= minDataGB
            spec = spec.and((root, query, builder) ->
                    builder.greaterThanOrEqualTo(root.get("dataLimitGB"), request.getMinDataGB())
            );
        }
        // Add logic for minVoiceMins, minValidityDays, etc., here...

        return spec;
    }


    private PlanResponse mapToPlanResponse(Plan plan) {
        PlanResponse response = new PlanResponse();
        response.setId(plan.getId());
        response.setName(plan.getName());
        response.setDescription(plan.getDescription());
        response.setPrice(plan.getBasePrice());
        response.setValidityDays(plan.getValidityDays());

        // Simple data formatting logic
        response.setDataDetails(plan.getDataLimitGB() == 0 ? "No Data" : plan.getDataLimitGB() + " GB");
        response.setVoiceDetails(plan.getVoiceMinutes() > 10000 ? "Unlimited" : plan.getVoiceMinutes() + " Mins");

        return response;
    }
}
