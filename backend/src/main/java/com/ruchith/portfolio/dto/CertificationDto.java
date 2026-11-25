package com.ruchith.portfolio.dto;

public record CertificationDto(
    Long id,
    String title,
    String issuingOrganization,
    String issueDate,
    String credentialUrl,
    String credentialId,
    String imageUrl,
    String badge,
    String category
) {}
