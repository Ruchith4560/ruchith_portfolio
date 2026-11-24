package com.ruchith.portfolio.dto;

public record LoginResponseDto(
    String token,
    String type,
    String username,
    long expiresInMs
) {}
