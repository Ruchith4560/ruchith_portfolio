package com.ruchith.portfolio.dto;

import java.util.List;

public record ProjectDto(
    Long id,
    String slug,
    String title,
    String subtitle,
    String shortDescription,
    String category,
    List<String> technologies,
    String imageUrl,
    String githubUrl,
    String liveUrl,
    boolean isFeatured,
    int displayOrder,
    ProjectCaseStudyDto caseStudy
) {}
