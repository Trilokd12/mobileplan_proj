package com.project.mobileplan.entities;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.math.BigDecimal; // Use BigDecimal for currency

@Entity
@Table(name = "plans")
@Getter
@Setter
@NoArgsConstructor
public class Plan {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String description;

    private BigDecimal basePrice; // Currency is best handled by BigDecimal

    private int dataLimitGB; // In Gigabytes

    private int voiceMinutes; // In minutes

    private int smsCount; // Number of SMS

    private int validityDays; // Duration of the plan

}