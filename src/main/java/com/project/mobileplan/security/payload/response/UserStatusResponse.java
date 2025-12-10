package com.project.mobileplan.security.payload.response;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

// Conceptual DTO for the Dashboard
@Getter
@Setter
@Builder
public class UserStatusResponse {
    private String statusMessage;        // e.g., "Active", "Expired", "No Active Plan"
    private String activePlanName;
    private Long activePlanId;
    private LocalDate expiryDate;       // Date the plan ends
    private Long daysRemaining;

    // Usage details (Conceptual, depends on data source)
    private BigDecimal remainingDataGB;
    private BigDecimal totalDataGB;
    private BigDecimal dataUsagePercentage; // e.g., 75.5 for 75.5% used
}
