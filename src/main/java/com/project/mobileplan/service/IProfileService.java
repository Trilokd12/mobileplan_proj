package com.project.mobileplan.service;

import com.project.mobileplan.security.payload.request.ProfileUpdateRequest;
import com.project.mobileplan.security.payload.response.ProfileResponse;

public interface IProfileService {

    ProfileResponse getProfileDetails(Long userId);

    ProfileResponse updateProfileDetails(Long userId, ProfileUpdateRequest request);
}
