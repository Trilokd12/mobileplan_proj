package com.project.mobileplan.service;

import java.math.BigDecimal;
import java.util.Map;

public interface IPaymentService {
    public Map<String, Object> processPayment(BigDecimal amount, String paymentToken);
}
