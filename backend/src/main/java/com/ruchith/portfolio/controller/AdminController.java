package com.ruchith.portfolio.controller;

import com.ruchith.portfolio.dto.*;
import com.ruchith.portfolio.service.AdminAuthService;
import com.ruchith.portfolio.service.ContactService;
import com.ruchith.portfolio.service.PortfolioService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@Tag(name = "Admin Operations", description = "Protected administrative controls for content management")
public class AdminController {

    private final AdminAuthService adminAuthService;
    private final PortfolioService portfolioService;
    private final ContactService contactService;

    public AdminController(
            AdminAuthService adminAuthService,
            PortfolioService portfolioService,
            ContactService contactService) {
        this.adminAuthService = adminAuthService;
        this.portfolioService = portfolioService;
        this.contactService = contactService;
    }

    @PostMapping("/auth/login")
    @Operation(summary = "Authenticate admin and obtain JWT bearer token")
    public ResponseEntity<LoginResponseDto> login(@Valid @RequestBody LoginRequestDto request) {
        return ResponseEntity.ok(adminAuthService.login(request));
    }

    @GetMapping("/dashboard/stats")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Get aggregated portfolio statistics")
    public ResponseEntity<DashboardStatsDto> getDashboardStats() {
        return ResponseEntity.ok(portfolioService.getDashboardStats());
    }

    @PutMapping("/profile")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Update personal profile information")
    public ResponseEntity<ProfileDto> updateProfile(@RequestBody ProfileDto dto) {
        return ResponseEntity.ok(portfolioService.updateProfile(dto));
    }

    @PostMapping("/projects")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Create a new project entry")
    public ResponseEntity<ProjectDto> createProject(@RequestBody ProjectDto dto) {
        return ResponseEntity.ok(portfolioService.saveProject(dto));
    }

    @PutMapping("/projects/{id}")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Update an existing project")
    public ResponseEntity<ProjectDto> updateProject(@PathVariable Long id, @RequestBody ProjectDto dto) {
        ProjectDto toSave = new ProjectDto(
                id,
                dto.slug(),
                dto.title(),
                dto.subtitle(),
                dto.shortDescription(),
                dto.category(),
                dto.technologies(),
                dto.imageUrl(),
                dto.githubUrl(),
                dto.liveUrl(),
                dto.isFeatured(),
                dto.displayOrder(),
                dto.caseStudy()
        );
        return ResponseEntity.ok(portfolioService.saveProject(toSave));
    }

    @DeleteMapping("/projects/{id}")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Delete a project entry")
    public ResponseEntity<ApiResponseDto<Void>> deleteProject(@PathVariable Long id) {
        portfolioService.deleteProject(id);
        return ResponseEntity.ok(ApiResponseDto.success("Project deleted successfully", null));
    }

    @PostMapping("/skills")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Add a new technical skill")
    public ResponseEntity<SkillDto> createSkill(@RequestBody SkillDto dto) {
        return ResponseEntity.ok(portfolioService.saveSkill(dto));
    }

    @PutMapping("/skills/{id}")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Update a technical skill")
    public ResponseEntity<SkillDto> updateSkill(@PathVariable Long id, @RequestBody SkillDto dto) {
        SkillDto toSave = new SkillDto(id, dto.name(), dto.categoryName(), dto.level(), dto.isFeatured(), dto.displayOrder());
        return ResponseEntity.ok(portfolioService.saveSkill(toSave));
    }

    @DeleteMapping("/skills/{id}")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Delete a technical skill")
    public ResponseEntity<ApiResponseDto<Void>> deleteSkill(@PathVariable Long id) {
        portfolioService.deleteSkill(id);
        return ResponseEntity.ok(ApiResponseDto.success("Skill deleted successfully", null));
    }

    @GetMapping("/messages")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "List all recruiter messages")
    public ResponseEntity<List<ContactMessageDto>> getMessages() {
        return ResponseEntity.ok(contactService.getAllMessages());
    }

    @PutMapping("/messages/{id}/read")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Mark a message as read")
    public ResponseEntity<ApiResponseDto<Void>> markMessageAsRead(@PathVariable Long id) {
        contactService.markAsRead(id);
        return ResponseEntity.ok(ApiResponseDto.success("Message marked as read", null));
    }

    @DeleteMapping("/messages/{id}")
    @SecurityRequirement(name = "Bearer Authentication")
    @Operation(summary = "Delete a contact message")
    public ResponseEntity<ApiResponseDto<Void>> deleteMessage(@PathVariable Long id) {
        contactService.deleteMessage(id);
        return ResponseEntity.ok(ApiResponseDto.success("Message deleted successfully", null));
    }
}
