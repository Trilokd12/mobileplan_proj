package com.project.mobileplan.controller;

import com.project.mobileplan.entities.Order;
import com.project.mobileplan.security.payload.request.CheckoutRequest;
import com.project.mobileplan.service.OrderService;
import com.project.mobileplan.service.UserDetailsImpl;
import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    /**
     * Handles the final checkout, payment simulation, and plan activation.
     * EPIC 4 (US 4.3, 4.4): Complete transaction and receive instant confirmation.
     */
    @PostMapping("/checkout")
    //@PreAuthorize("hasAuthority('ROLE_USER')")
    public ResponseEntity<Order> checkout(@Valid @RequestBody CheckoutRequest request) {

        // Get User ID from Security Context (JWT)
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        System.out.println("authentication.getName() = " + authentication.getName());
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();
        Long userId = userDetails.getId();

        // Execute the transactional service logic
        Order completedOrder = orderService.placeOrderAndActivate(request, userId);

        // Returns the final Order object (which serves as the confirmation record)
        return ResponseEntity.ok(completedOrder);
    }
}
