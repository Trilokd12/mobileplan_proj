package com.project.mobileplan.security.payload.request;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;

@Getter
@Setter
public class PlanFilterRequest {
    // Filtering criteria
    private BigDecimal maxPrice;
    private Integer minDataGB;
    private Integer minVoiceMins;
    private Integer minValidityDays;

    // Sorting criteria
    private String sortBy = "basePrice"; // Default sort field
    private String sortDirection = "asc"; // Default direction
}
