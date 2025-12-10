package com.project.mobileplan.service;


import com.project.mobileplan.entities.enums.PaymentStatus;
import org.springframework.stereotype.Service;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@Service
public class PaymentService implements IPaymentService {

    /**
     * Simulates external payment processing.
     * @return Map containing transaction status and details.
     */
    @Override
    public Map<String, Object> processPayment(BigDecimal amount, String paymentToken) {

        Map<String, Object> result = new HashMap<>();

        if (amount.compareTo(BigDecimal.ZERO) <= 0 || "FAIL".equalsIgnoreCase(paymentToken)) {
            // Simulation Failure
            result.put("status", PaymentStatus.FAILED);
            result.put("reference", "REF_FAIL_" + System.currentTimeMillis());
            result.put("message", "Payment gateway declined transaction.");
            return result;
        }

        // Simulation Success
        result.put("status", PaymentStatus.SUCCESS);
        result.put("reference", "REF_" + System.currentTimeMillis());
        result.put("cardLastFour", "1234");
        result.put("methodType", "VISA");
        return result;
    }
}
