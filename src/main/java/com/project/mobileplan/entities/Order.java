package com.project.mobileplan.entities;

import com.project.mobileplan.entities.enums.OrderStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Link to the user who placed the order
    private Long userId;

    // Link to the specific plan details purchased
    private Long customPlanId; // ID of the purchased custom plan (can be null)
    private Long basePlanId;

    private BigDecimal amountPaid;

    private LocalDateTime orderDate = LocalDateTime.now();
    private LocalDateTime activationDate;
    private LocalDateTime expiryDate; // Crucial for renewals/status

    // Tracks the progress for the frontend (EPIC 7)
    @Enumerated(EnumType.STRING)
    private OrderStatus status = OrderStatus.PENDING;

    @OneToOne(mappedBy = "order", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Payment payment;
}