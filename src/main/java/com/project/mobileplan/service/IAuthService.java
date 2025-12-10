package com.project.mobileplan.service;

import com.project.mobileplan.entities.Users;
import com.project.mobileplan.security.payload.request.LoginRequest;
import com.project.mobileplan.security.payload.request.SignupRequest;
import com.project.mobileplan.security.payload.response.JwtResponse;

public interface IAuthService {

    JwtResponse authenticateUser(LoginRequest loginRequest);

    Users registerUser(SignupRequest signUpRequest);
}
