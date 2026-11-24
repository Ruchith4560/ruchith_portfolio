package com.ruchith.portfolio.service;

import com.ruchith.portfolio.dto.LoginRequestDto;
import com.ruchith.portfolio.dto.LoginResponseDto;
import com.ruchith.portfolio.entity.AdminUserEntity;
import com.ruchith.portfolio.repository.AdminUserRepository;
import com.ruchith.portfolio.security.JwtTokenProvider;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminAuthService {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    public AdminAuthService(
            AdminUserRepository adminUserRepository,
            PasswordEncoder passwordEncoder,
            JwtTokenProvider tokenProvider) {
        this.adminUserRepository = adminUserRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    public LoginResponseDto login(LoginRequestDto request) {
        AdminUserEntity admin = adminUserRepository.findByUsername(request.username())
                .orElseThrow(() -> new BadCredentialsException("Invalid username or password"));

        if (!passwordEncoder.matches(request.password(), admin.getPasswordHash())) {
            throw new BadCredentialsException("Invalid username or password");
        }

        String token = tokenProvider.generateToken(admin.getUsername());
        return new LoginResponseDto(token, "Bearer", admin.getUsername(), tokenProvider.getExpirationMs());
    }
}
