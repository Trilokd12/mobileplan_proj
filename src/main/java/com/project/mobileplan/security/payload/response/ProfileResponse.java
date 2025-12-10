package com.project.mobileplan.security.payload.response;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProfileResponse {

    // --- Data from Users Entity ---
    private Long id;
    private String username;
    private String email;
    private String mobile;

    // --- Data from UserProfile Entity ---
    private String firstName;
    private String lastName;
    private String addressLine1;
    private String city;
    private String postalCode;

    // You could also add notification preferences here later
}
