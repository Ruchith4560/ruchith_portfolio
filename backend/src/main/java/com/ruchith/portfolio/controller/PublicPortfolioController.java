package com.ruchith.portfolio.controller;

import com.ruchith.portfolio.dto.*;
import com.ruchith.portfolio.service.ContactService;
import com.ruchith.portfolio.service.PortfolioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@Tag(name = "Public Portfolio Endpoints", description = "Endpoints serving public portfolio information")
public class PublicPortfolioController {

    private final PortfolioService portfolioService;
    private final ContactService contactService;

    public PublicPortfolioController(PortfolioService portfolioService, ContactService contactService) {
        this.portfolioService = portfolioService;
        this.contactService = contactService;
    }

    @GetMapping("/profile")
    @Operation(summary = "Get professional profile details")
    public ResponseEntity<ProfileDto> getProfile() {
        return ResponseEntity.ok(portfolioService.getProfile());
    }

    @GetMapping("/skills")
    @Operation(summary = "Get verified technical skills")
    public ResponseEntity<List<SkillDto>> getSkills() {
        return ResponseEntity.ok(portfolioService.getAllSkills());
    }

    @GetMapping("/projects")
    @Operation(summary = "Get featured engineering projects")
    public ResponseEntity<List<ProjectDto>> getProjects() {
        return ResponseEntity.ok(portfolioService.getAllProjects());
    }

    @GetMapping("/projects/{slug}")
    @Operation(summary = "Get project details by slug")
    public ResponseEntity<ProjectDto> getProjectBySlug(@PathVariable String slug) {
        ProjectDto project = portfolioService.getProjectBySlug(slug);
        if (project == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(project);
    }

    @GetMapping("/experience")
    @Operation(summary = "Get leadership and practical work experience")
    public ResponseEntity<List<ExperienceDto>> getExperience() {
        return ResponseEntity.ok(portfolioService.getAllExperiences());
    }

    @GetMapping("/education")
    @Operation(summary = "Get academic degree details and coursework")
    public ResponseEntity<List<EducationDto>> getEducation() {
        return ResponseEntity.ok(portfolioService.getAllEducation());
    }

    @GetMapping("/certifications")
    @Operation(summary = "Get verified credentials and certifications")
    public ResponseEntity<List<CertificationDto>> getCertifications() {
        return ResponseEntity.ok(portfolioService.getAllCertifications());
    }

    @GetMapping("/coding-profiles")
    @Operation(summary = "Get competitive programming and coding platform profiles")
    public ResponseEntity<List<CodingProfileDto>> getCodingProfiles() {
        return ResponseEntity.ok(portfolioService.getAllCodingProfiles());
    }

    @PostMapping("/contact")
    @Operation(summary = "Submit a contact message or recruiter inquiry")
    public ResponseEntity<ApiResponseDto<ContactMessageDto>> submitContact(
            @Valid @RequestBody ContactRequestDto request) {
        ContactMessageDto saved = contactService.submitMessage(request);
        return ResponseEntity.ok(ApiResponseDto.success("Message transmitted successfully! Thank you for reaching out.", saved));
    }
}
