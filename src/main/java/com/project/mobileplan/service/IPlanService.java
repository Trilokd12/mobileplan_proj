package com.project.mobileplan.service;

import com.project.mobileplan.entities.Plan;
import com.project.mobileplan.security.payload.request.PlanFilterRequest;
import com.project.mobileplan.security.payload.response.PlanResponse;
import org.springframework.data.jpa.domain.Specification;

import java.util.List;

public interface IPlanService {
    public List<PlanResponse> getAllPlans();
    public PlanResponse getPlanDetails(Long id);
    public List<PlanResponse> getFilteredAndSortedPlans(PlanFilterRequest request);

}
