package com.ruchith.portfolio.dto;

public record SkillDto(
    Long id,
    String name,
    String categoryName,
    String level,
    boolean isFeatured,
    int displayOrder
) {}
