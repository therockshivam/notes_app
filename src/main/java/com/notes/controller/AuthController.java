package com.notes.controller;

import com.notes.dto.AuthRequest;
import com.notes.dto.AuthResponse;
import com.notes.entity.User;
import com.notes.repository.UserRepository;
import com.notes.security.JwtService;
import jakarta.validation.Valid;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtService jwt;
    private final AuthenticationManager authManager;

    public AuthController(UserRepository users, PasswordEncoder encoder, JwtService jwt, AuthenticationManager authManager){
        this.users = users; this.encoder = encoder; this.jwt = jwt; this.authManager = authManager;
    }

    @PostMapping("/register")
    public AuthResponse register(@Valid @RequestBody AuthRequest req){
        if (users.findByEmail(req.email()).isPresent()) throw new RuntimeException("Email already exists");
        User u = new User();
        u.setEmail(req.email());
        u.setPasswordHash(encoder.encode(req.password()));
        users.save(u);
        String token = jwt.generate(u.getEmail());
        return new AuthResponse(token);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody AuthRequest req){
        authManager.authenticate(new UsernamePasswordAuthenticationToken(req.email(), req.password()));
        String token = jwt.generate(req.email());
        return new AuthResponse(token);
    }
}
