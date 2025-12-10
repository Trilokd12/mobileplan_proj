package com.project.mobileplan.security.payload.response;

import lombok.Getter;
import lombok.Setter;
import java.math.BigDecimal;

@Getter
@Setter
public class PlanResponse {
    private Long id;
    private String name;
    private String description;
    private BigDecimal price;
    private String dataDetails; // e.g., "10 GB"
    private String voiceDetails; // e.g., "Unlimited"
    private int validityDays;
}
