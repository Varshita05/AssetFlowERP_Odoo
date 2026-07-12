package com.assetflow.profile;

import com.assetflow.common.ApiResponse;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/profile")
@CrossOrigin(origins = "*")
public class ProfileController {


    private final ProfileService profileService;


    public ProfileController(ProfileService profileService) {
        this.profileService = profileService;
    }


    @GetMapping
    public ApiResponse<ProfileDTO> profile() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        return new ApiResponse<>(
                true,
                "Profile fetched",
                profileService.getProfile(auth.getName())
        );
    }

    @PutMapping
    public ApiResponse<ProfileDTO> updateProfile(@RequestBody ProfileDTO profileDTO) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        return new ApiResponse<>(
                true,
                "Profile updated",
                profileService.updateProfile(auth.getName(), profileDTO)
        );
    }

    @PutMapping("/password")
    public ApiResponse<String> changePassword(@RequestBody PasswordDTO passwordDTO) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();

        profileService.changePassword(auth.getName(), passwordDTO);

        return new ApiResponse<>(true, "Password updated", "ok");
    }
}
