package com.assetflow.profile;

import com.assetflow.auth.User;
import com.assetflow.auth.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class ProfileService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;


    public ProfileService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }


    public ProfileDTO getProfile(String username) {

        System.out.println("JWT USERNAME : " + username);

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException(
                                "User not found : " + username
                        )
                );

        return new ProfileDTO(
                user.getUsername(),
                user.getEmail()
        );
    }


    public ProfileDTO updateProfile(
            String username,
            ProfileDTO dto
    ) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );

        user.setEmail(dto.getEmail());

        userRepository.save(user);

        return new ProfileDTO(
                user.getUsername(),
                user.getEmail()
        );
    }


    public void changePassword(
            String username,
            PasswordDTO dto
    ) {

        User user = userRepository.findByUsername(username)
                .orElseThrow(() ->
                        new RuntimeException("User not found")
                );


        if (!passwordEncoder.matches(
                dto.getOldPassword(),
                user.getPassword()
        )) {

            throw new RuntimeException(
                    "Old password incorrect"
            );
        }


        user.setPassword(
                passwordEncoder.encode(
                        dto.getNewPassword()
                )
        );


        userRepository.save(user);
    }
}