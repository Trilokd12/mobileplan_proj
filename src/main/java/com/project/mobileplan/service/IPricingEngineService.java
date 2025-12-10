package com.project.mobileplan.service;

import com.project.mobileplan.security.payload.request.CustomizationRequest;
import com.project.mobileplan.security.payload.response.CustomPlanResult;

public interface IPricingEngineService {
    public CustomPlanResult calculatePrice(CustomizationRequest request);

    public Long saveCustomPlan(CustomizationRequest request, CustomPlanResult result, Long userId);
}
