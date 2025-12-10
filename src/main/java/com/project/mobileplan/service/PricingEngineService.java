package com.project.mobileplan.service;



import com.project.mobileplan.entities.AddOn;
import com.project.mobileplan.entities.CustomPlan;
import com.project.mobileplan.repositories.AddOnRepository;
import com.project.mobileplan.repositories.CustomPlanRepository;
import com.project.mobileplan.repositories.PlanRepository;
import com.project.mobileplan.security.payload.request.CustomizationRequest;
import com.project.mobileplan.security.payload.response.CustomPlanResult;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
public class PricingEngineService implements IPricingEngineService{

    private final PlanRepository planRepository;
    private final AddOnRepository addOnRepository;
    private final CustomPlanRepository customPlanRepository;
    private static final BigDecimal TAX_RATE = new BigDecimal("0.10"); // 10% tax
    private static final BigDecimal CUSTOMIZATION_RATE_PER_GB = new BigDecimal("1.50"); // $1.50 per GB
    private static final BigDecimal CUSTOMIZATION_RATE_PER_SMS = new BigDecimal("0.05"); // Example: 5 cents per SMS

    public PricingEngineService(PlanRepository planRepository, AddOnRepository addOnRepository, CustomPlanRepository customPlanRepository) {
        this.planRepository = planRepository;
        this.addOnRepository = addOnRepository;
        this.customPlanRepository = customPlanRepository;
    }

    /**
     * Calculates the price dynamically based on user customization input.
     * US 3.2: Cost dynamically updates based on customizations.
     */
    public CustomPlanResult calculatePrice(CustomizationRequest request) {
        CustomPlanResult result = new CustomPlanResult();
        BigDecimal baseCost = BigDecimal.ZERO;

        // 1. Calculate Data Cost (Existing Logic)
        if (request.getRequestedDataGB() != null) {
            baseCost = baseCost.add(new BigDecimal(request.getRequestedDataGB())
                    .multiply(CUSTOMIZATION_RATE_PER_GB));
        }

        // 2. Calculate SMS Cost (NEW LOGIC)
        if (request.getRequestedSmsCount() != null) {
            BigDecimal smsCost = new BigDecimal(request.getRequestedSmsCount())
                    .multiply(CUSTOMIZATION_RATE_PER_SMS);
            baseCost = baseCost.add(smsCost);
        }

        // 3. Calculate Add-On Cost
        if (request.getSelectedAddOnIds() != null && !request.getSelectedAddOnIds().isEmpty()) {
            List<AddOn> addons = addOnRepository.findAllByIdIn(request.getSelectedAddOnIds());
            BigDecimal addOnTotal = addons.stream()
                    .map(AddOn::getPrice)
                    .reduce(BigDecimal.ZERO, BigDecimal::add);

            result.setAddOnCost(addOnTotal);
        }

        // 4. Final Calculation
        BigDecimal subtotal = baseCost.add(result.getAddOnCost()).setScale(2, RoundingMode.HALF_UP);
        BigDecimal taxes = subtotal.multiply(TAX_RATE).setScale(2, RoundingMode.HALF_UP);

        result.setBaseCost(baseCost);
        result.setTotalTaxes(taxes);
        result.setTotalFinalPrice(subtotal.add(taxes));

        return result;
    }

    public Long saveCustomPlan(CustomizationRequest request, CustomPlanResult result, Long userId) {
        CustomPlan customPlan = new CustomPlan();

        customPlan.setUserId(userId);
        customPlan.setCustomDataGB(request.getRequestedDataGB());
        customPlan.setCustomVoiceMins(request.getRequestedVoiceMins());
        customPlan.setCustomSmsCount(request.getRequestedSmsCount());
        customPlan.setTotalFinalPrice(result.getTotalFinalPrice());

        // Save to DB
        CustomPlan savedPlan = customPlanRepository.save(customPlan);
        return savedPlan.getId();
    }
}
