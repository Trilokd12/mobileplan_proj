package com.project.mobileplan.service;

import com.project.mobileplan.entities.Order;
import com.project.mobileplan.entities.Plan;
import com.project.mobileplan.entities.enums.OrderStatus;
import com.project.mobileplan.repositories.OrderRepository;
import com.project.mobileplan.repositories.PlanRepository;
import com.project.mobileplan.security.payload.response.UserStatusResponse;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Optional;

@Service
public class StatusService {

    private final OrderRepository orderRepository;
    private final PlanRepository planRepository;
    // Assume CustomPlanRepository is also injected if custom plan details are needed

    public StatusService(OrderRepository orderRepository, PlanRepository planRepository) {
        this.orderRepository = orderRepository;
        this.planRepository = planRepository;
    }

    // New method required by the Dashboard
    public UserStatusResponse getActivePlanStatus(Long userId) {
        LocalDate today = LocalDate.now();

        // 1. Fetch the Active Order
        Optional<Order> optionalOrder = orderRepository.findFirstByUserIdAndStatusOrderByActivationDateDesc(
                userId, OrderStatus.ACTIVATED);

        if (optionalOrder.isEmpty()) {
            // Case: No Active Plan
            return UserStatusResponse.builder()
                    .statusMessage("No Active Plan")
                    .build();
        }

        Order activeOrder = optionalOrder.get();

        // Check for expiry date (since the database might contain expired 'ACTIVATED' records)
        if (activeOrder.getExpiryDate().toLocalDate().isBefore(today)) {
            // Note: In a real app, you'd update the OrderStatus to EXPIRED here
            return UserStatusResponse.builder()
                    .statusMessage("Expired (Renewal Required)")
                    .build();
        }

        // 2. Determine Plan Details (Fetch the base plan details)
        Plan basePlan = planRepository.findById(activeOrder.getBasePlanId())
                .orElse(null); // Handle null if plan deleted or it's purely a custom plan

        // 3. Calculate Days Remaining
        LocalDate expiryDate = activeOrder.getExpiryDate().toLocalDate();
        long daysRemaining = ChronoUnit.DAYS.between(today, expiryDate);

        // 4. Map to DTO
        return UserStatusResponse.builder()
                .statusMessage("Active")
                .activePlanName(basePlan != null ? basePlan.getName() : "Custom Plan")
                .activePlanId(activeOrder.getBasePlanId())
                .expiryDate(expiryDate)
                .daysRemaining(daysRemaining)
                // --- MOCK USAGE DATA FOR MVP ---
                .totalDataGB(basePlan != null ? new BigDecimal(basePlan.getDataLimitGB()) : BigDecimal.ZERO)
                .remainingDataGB(new BigDecimal("12.5")) // MOCK: Replace with real usage tracking logic
                .dataUsagePercentage(new BigDecimal("25.0")) // MOCK
                .build();
    }
}