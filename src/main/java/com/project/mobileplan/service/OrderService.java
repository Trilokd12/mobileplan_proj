package com.project.mobileplan.service;


import com.project.mobileplan.entities.CustomPlan;
import com.project.mobileplan.entities.Order;
import com.project.mobileplan.entities.Payment;
import com.project.mobileplan.entities.Plan;
import com.project.mobileplan.entities.enums.OrderStatus;
import com.project.mobileplan.exception.PaymentFailedException;
import com.project.mobileplan.entities.enums.PaymentStatus;
import com.project.mobileplan.exception.ResourceNotFoundException;
import com.project.mobileplan.repositories.CustomPlanRepository;
import com.project.mobileplan.repositories.OrderRepository;
import com.project.mobileplan.repositories.PaymentRepository;
import com.project.mobileplan.repositories.PlanRepository;
import com.project.mobileplan.security.payload.request.CheckoutRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional; // Crucial for ACID

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.Map;

@Service
public class OrderService implements IOrderService {

    private final OrderRepository orderRepository;
    private final CustomPlanRepository customPlanRepository;
    // private final PaymentGatewayService paymentGatewayService; // External service
    private final PlanRepository planRepository;
    private final PaymentService paymentService;

    public OrderService(OrderRepository orderRepository, CustomPlanRepository customPlanRepository, PlanRepository planRepository, PaymentService paymentService) {
        this.orderRepository = orderRepository;
        this.customPlanRepository = customPlanRepository;
        this.planRepository = planRepository;
        this.paymentService = paymentService;
    }

    @Override
    @Transactional // Ensures atomicity: all steps succeed, or all fail/rollback.
    public Order placeOrderAndActivate(CheckoutRequest request, Long userId) {

        // 1. Determine Plan Type and Price (Logic to find finalPrice remains)
        Map<String, Object> priceAndValidity = determinePlanPrice(request);
        //int validityDays = 30; // Assume determined validity

        BigDecimal finalPrice = (BigDecimal) priceAndValidity.get("finalPrice");
        int validityDays = (int) priceAndValidity.get("validityDays");

        // 2. Call Payment Service and get details map
        Map<String, Object> paymentResult = paymentService.processPayment(finalPrice, request.getPaymentToken());
        System.out.println("paymentResult = " + paymentResult);
        PaymentStatus paymentStatus = (PaymentStatus) paymentResult.get("status");

        // 3. CREATE ORDER RECORD
        Order order = new Order();
        order.setUserId(userId);
        order.setAmountPaid(finalPrice);
        order.setCustomPlanId(request.getCustomPlanId());
        order.setBasePlanId(request.getBasePlanId());

        // 4. HANDLE PAYMENT STATUS & ACTIVATION
        if (paymentStatus == PaymentStatus.SUCCESS) {
            order.setStatus(OrderStatus.ACTIVATED);
            order.setActivationDate(LocalDateTime.now());
            order.setExpiryDate(LocalDateTime.now().plusDays(validityDays));

            // Create and Link Payment Entity
            Payment payment = createPaymentRecord(order, paymentResult, finalPrice, paymentStatus);
            order.setPayment(payment);

        } else {
            order.setStatus(OrderStatus.FAILED);
            // Throw a specific exception for payment failures
            throw new PaymentFailedException("Payment failed: " + paymentResult.getOrDefault("message", "Transaction declined."));
        }

        return orderRepository.save(order);
    }

    // Helper method to consolidate payment record creation
    private Payment createPaymentRecord(Order order, Map<String, Object> paymentResult,
                                        BigDecimal amount, PaymentStatus status) {
        Payment payment = new Payment();
        payment.setOrder(order);
        payment.setAmount(amount);
        payment.setStatus(status);
        payment.setTransactionReference((String) paymentResult.get("reference"));
        //payment.setCardLastFour((String) paymentResult.get("cardLastFour"));
        payment.setPaymentMethodType((String) paymentResult.get("methodType"));
        return payment;
    }

    /**
     * Determines the final price and validity days based on whether the request
     * contains a base plan ID or a custom plan ID.
     * @return Map containing finalPrice and validityDays.
     */

    private Map<String, Object> determinePlanPrice(CheckoutRequest request) {

        if (request.getCustomPlanId() != null) {
            // SCENARIO 1: Purchasing a CUSTOMIZED plan
            CustomPlan customPlan = customPlanRepository.findById(request.getCustomPlanId())
                    .orElseThrow(() -> new ResourceNotFoundException("Custom plan not found."));

            // Assumption: Validity is 30 days for customized plans or loaded from CustomPlan entity
            int validityDays = 30;

            return Map.of("finalPrice", customPlan.getTotalFinalPrice(),
                    "validityDays", validityDays);

        } else if (request.getBasePlanId() != null) {
            // SCENARIO 2: Purchasing a STANDARD base plan
            Plan basePlan = planRepository.findById(request.getBasePlanId())
                    .orElseThrow(() -> new ResourceNotFoundException("Base plan not found."));

            return Map.of("finalPrice", basePlan.getBasePrice(),
                    "validityDays", basePlan.getValidityDays());

        } else {
            // SCENARIO 3: Invalid Request
            throw new IllegalArgumentException("Checkout failed: Must provide either a basePlanId or a customPlanId.");
        }
    }
}
