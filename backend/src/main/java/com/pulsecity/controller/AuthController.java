package com.pulsecity.controller;

import com.pulsecity.security.JwtTokenProvider;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final JwtTokenProvider tokenProvider;

    public AuthController(JwtTokenProvider tokenProvider) {
        this.tokenProvider = tokenProvider;
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");

        // Built-in secure demo credentials for Operator & Admin
        if ("admin".equalsIgnoreCase(username) && "admin123".equals(password)) {
            String token = tokenProvider.generateToken("admin", "ROLE_ADMIN");
            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "username", "admin",
                    "role", "ROLE_ADMIN"
            ));
        } else if ("operator".equalsIgnoreCase(username) && "operator123".equals(password)) {
            String token = tokenProvider.generateToken("operator", "ROLE_OPERATOR");
            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "username", "operator",
                    "role", "ROLE_OPERATOR"
            ));
        }

        return ResponseEntity.status(401).body(Map.of("error", "Invalid username or password"));
    }
}
