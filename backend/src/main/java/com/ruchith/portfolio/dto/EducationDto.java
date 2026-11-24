package com.ruchith.portfolio.dto;

import java.util.List;

public record EducationDto(
    Long id,
    String institution,
    String degree,
    String fieldOfStudy,
    String startDate,
    String endDate,
    String grade,
    List<String> activities,
    List<String> coursework
) {}
