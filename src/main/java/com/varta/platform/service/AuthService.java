package com.varta.platform.service;

import com.varta.platform.dto.AuthResponse;
import com.varta.platform.dto.LoginRequest;
import com.varta.platform.dto.SignupRequest;
import com.varta.platform.entity.Business;
import com.varta.platform.entity.User;
import com.varta.platform.repository.BusinessRepository;
import com.varta.platform.repository.UserRepository;
import com.varta.platform.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class AuthService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private BusinessRepository businessRepository;
    
    @Autowired
    private JwtUtil jwtUtil;
    
    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    
    public AuthResponse signup(SignupRequest request) {
        // Check if user already exists
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("User already exists with this email");
        }
        
        // Create business
        Business business = new Business();
        business.setName(request.getBusinessName());
        business.setPhone(request.getBusinessPhone());
        Business savedBusiness = businessRepository.save(business);
        
        // Create user
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setBusinessId(savedBusiness.getId());
        User savedUser = userRepository.save(user);
        
        // Generate token
        String token = jwtUtil.generateToken(savedUser.getEmail(), savedUser.getId());
        
        return new AuthResponse(
                savedUser.getId(),
                savedUser.getEmail(),
                token,
                "Signup successful"
        );
    }
    
    public AuthResponse login(LoginRequest request) {
        // Find user by email
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        if (!userOpt.isPresent()) {
            throw new RuntimeException("User not found");
        }
        
        User user = userOpt.get();
        
        // Verify password
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid password");
        }
        
        // Generate token
        String token = jwtUtil.generateToken(user.getEmail(), user.getId());
        
        return new AuthResponse(
                user.getId(),
                user.getEmail(),
                token,
                "Login successful"
        );
    }
}
