package com.ruchith.portfolio.dto;

public record CodingProfileDto(
    Long id,
    String platform,
    String username,
    String profileUrl,
    String headline,
    String badge
) {}
