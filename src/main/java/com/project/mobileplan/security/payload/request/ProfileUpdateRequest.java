package com.project.mobileplan.security.payload.request;


import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProfileUpdateRequest {

    @NotBlank(message = "First name is required.")
    private String firstName;

    @NotBlank(message = "Last name is required.")
    private String lastName;

    private String addressLine1;
    private String city;
    private String postalCode;

    // Note: Contact details (email/mobile) are typically updated via separate,
    // secured endpoints requiring re-verification. They are omitted here.
}
