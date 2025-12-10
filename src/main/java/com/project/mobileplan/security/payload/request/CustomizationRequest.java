package com.project.mobileplan.security.payload.request;


import jakarta.validation.constraints.Min;
import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
public class CustomizationRequest {
    @Min(0)
    private Long basePlanId;

    @Min(0)
    private Integer requestedDataGB;

    @Min(0)
    private Integer requestedVoiceMins;

    @Min(0)
    private Integer requestedSmsCount;

    private List<Long> selectedAddOnIds;
}
