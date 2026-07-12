package com.assetflow.config;

import com.assetflow.auth.User;
import com.assetflow.auth.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initializeAdminUser(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            if (userRepository.findByUsername("admin").isEmpty()) {

                User admin = new User(
                        "admin",
                        passwordEncoder.encode("Admin@123"),
                        "ADMIN",
                        "System Administrator",
                        "admin@assetflow.com"
                );

                userRepository.save(admin);

                System.out.println("======================================");
                System.out.println("Default Admin User Created");
                System.out.println("Username : admin");
                System.out.println("Password : Admin@123");
                System.out.println("======================================");
            }
        };
    }
}