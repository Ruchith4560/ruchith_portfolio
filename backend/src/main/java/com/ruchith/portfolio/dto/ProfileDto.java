package com.ruchith.portfolio.dto;

public record ProfileDto(
    Long id,
    String fullName,
    String headline,
    String bio,
    String avatarUrl,
    String email,
    String phone,
    String location,
    String githubUrl,
    String linkedinUrl,
    String leetcodeUrl,
    String hackerrankUrl,
    String resumeUrl,
    String yearsOfExperienceText,
    String projectsCompletedText,
    String communityMembersText
) {}
