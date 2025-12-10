package com.project.mobileplan.controller;


import com.project.mobileplan.security.jwt.JwtUtils;
import com.project.mobileplan.security.payload.request.LoginRequest;
import com.project.mobileplan.security.payload.request.SignupRequest;
import com.project.mobileplan.security.payload.response.JwtResponse;
import com.project.mobileplan.service.IAuthService; // Inject the interface
import com.project.mobileplan.service.UserDetailsImpl; // Still needed for casting principal
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
// Hidden Lines
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    private IAuthService authService; // Inject the service interface

    //Signin or Login
    @PostMapping("/signin")
    public ResponseEntity<JwtResponse> authenticateUser(@Valid @RequestBody LoginRequest loginRequest) {
        JwtResponse response = authService.authenticateUser(loginRequest);
        return ResponseEntity.ok(response);
    }
    //User Register
    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignupRequest signUpRequest) {
        authService.registerUser(signUpRequest);
        return ResponseEntity.ok("User registered successfully!");
    }

}
