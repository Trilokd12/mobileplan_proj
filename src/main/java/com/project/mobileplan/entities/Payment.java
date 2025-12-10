package com.project.mobileplan.entities;

import com.project.mobileplan.entities.enums.PaymentStatus;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
@Getter
@Setter
@NoArgsConstructor
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // --- Linkage ---

    // Crucial link back to the Order that initiated this payment
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "order_id", nullable = false, unique = true) // <--- Foreign Key
    private Order order;

    private BigDecimal amount;

    @Enumerated(EnumType.STRING)
    private PaymentStatus status; // SUCCESS, FAILED, PENDING

    private String transactionReference; // Reference ID from the external gateway (e.g., Stripe ID)
    private String paymentMethodType; // e.g., "VISA", "MASTERCARD"
    //private String cardLastFour; // Last 4 digits of the card (for display/receipt)

    private LocalDateTime transactionDate = LocalDateTime.now();


}
