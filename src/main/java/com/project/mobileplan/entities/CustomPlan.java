package com.project.mobileplan.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "custom_plans")
@Getter
@Setter
@NoArgsConstructor
public class CustomPlan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Link to the user who created it (Crucial for tracking)
    private Long userId;

    // Specifications saved from the customization screen
    private Integer customDataGB;
    private Integer customVoiceMins;
    private Integer customSmsCount;

    // Financial outcome
    private BigDecimal totalFinalPrice;

    // Status and timestamps
    private String status = "PENDING_CART"; // Or "ACTIVATED", "EXPIRED"
    private LocalDateTime createdOn = LocalDateTime.now();
}
