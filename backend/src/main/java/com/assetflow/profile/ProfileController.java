package com.assetflow.profile;

import com.assetflow.common.ApiResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "http://localhost:5173")
public class ProfileController {

    private final ProfileService profileService;

    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }


    private String getUsername() {

        Authentication authentication =
                SecurityContextHolder.getContext().getAuthentication();

        if (authentication == null) {
            throw new RuntimeException("User not authenticated");
        }

        return authentication.getName();
    }


    @GetMapping
    public ApiResponse<ProfileDTO> profile() {

        return new ApiResponse<>(
                true,
                "Profile fetched",
                profileService.getProfile(getUsername())
        );
    }


    @PutMapping
    public ApiResponse<ProfileDTO> update(
            @RequestBody ProfileDTO dto) {

        return new ApiResponse<>(
                true,
                "Profile updated",
                profileService.updateProfile(
                        getUsername(),
                        dto
                )
        );
    }


    @PutMapping("/password")
    public ApiResponse<Void> password(
            @RequestBody PasswordDTO dto) {

        profileService.changePassword(
                getUsername(),
                dto
        );

        return new ApiResponse<>(
                true,
                "Password updated",
                null
        );
    }
}