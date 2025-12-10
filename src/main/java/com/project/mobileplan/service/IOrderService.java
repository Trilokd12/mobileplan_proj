package com.project.mobileplan.service;


import com.project.mobileplan.entities.Order;
import com.project.mobileplan.entities.Payment;
import com.project.mobileplan.entities.enums.PaymentStatus;
import com.project.mobileplan.repositories.CustomPlanRepository;
import com.project.mobileplan.repositories.OrderRepository;
import com.project.mobileplan.repositories.PlanRepository;
import com.project.mobileplan.security.payload.request.CheckoutRequest;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

public interface IOrderService {
    public Order placeOrderAndActivate(CheckoutRequest request, Long userId);

}


