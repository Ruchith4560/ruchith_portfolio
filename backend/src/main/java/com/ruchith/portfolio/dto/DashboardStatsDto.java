package com.ruchith.portfolio.dto;

public record DashboardStatsDto(
    long totalProjects,
    long publishedProjects,
    long totalSkills,
    long totalExperiences,
    long totalMessages,
    long unreadMessages
) {}
