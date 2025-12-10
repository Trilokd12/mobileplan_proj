package com.project.mobileplan.security.payload.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CheckoutRequest {

    private Long customPlanId;
    private Long basePlanId;// The ID of the final plan saved from /customize

    // Fields required for payment simulation (e.g., payment token/card details)
    @NotNull
    private String paymentToken;
}
