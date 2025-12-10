package com.project.mobileplan.security.payload.response;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;

@Getter
@Setter
public class CustomPlanResult {
    // Breakdown
    private BigDecimal baseCost = BigDecimal.ZERO;
    private BigDecimal addOnCost = BigDecimal.ZERO;
    private BigDecimal customizationFee = BigDecimal.ZERO;
    private BigDecimal totalTaxes = BigDecimal.ZERO;

    // Final
    private BigDecimal totalFinalPrice = BigDecimal.ZERO;

    private String message = "Price calculated successfully.";
}
