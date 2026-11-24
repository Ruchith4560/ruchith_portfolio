package com.ruchith.portfolio.dto;

import java.util.List;

public record ExperienceDto(
    Long id,
    String role,
    String organization,
    String type,
    String startDate,
    String endDate,
    boolean isCurrent,
    String location,
    List<String> description,
    List<String> technologies
) {}
