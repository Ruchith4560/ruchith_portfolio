package com.ruchith.portfolio.service;

import com.ruchith.portfolio.dto.*;
import com.ruchith.portfolio.entity.*;
import com.ruchith.portfolio.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Service
@Transactional
public class PortfolioService {

    private final ProfileRepository profileRepository;
    private final ProjectRepository projectRepository;
    private final SkillRepository skillRepository;
    private final ExperienceRepository experienceRepository;
    private final EducationRepository educationRepository;
    private final CertificationRepository certificationRepository;
    private final CodingProfileRepository codingProfileRepository;
    private final ContactMessageRepository contactMessageRepository;

    public PortfolioService(
            ProfileRepository profileRepository,
            ProjectRepository projectRepository,
            SkillRepository skillRepository,
            ExperienceRepository experienceRepository,
            EducationRepository educationRepository,
            CertificationRepository certificationRepository,
            CodingProfileRepository codingProfileRepository,
            ContactMessageRepository contactMessageRepository) {
        this.profileRepository = profileRepository;
        this.projectRepository = projectRepository;
        this.skillRepository = skillRepository;
        this.experienceRepository = experienceRepository;
        this.educationRepository = educationRepository;
        this.certificationRepository = certificationRepository;
        this.codingProfileRepository = codingProfileRepository;
        this.contactMessageRepository = contactMessageRepository;
    }

    // Profile
    @Transactional(readOnly = true)
    public ProfileDto getProfile() {
        return profileRepository.findAll().stream().findFirst()
                .map(this::toProfileDto)
                .orElse(null);
    }

    public ProfileDto updateProfile(ProfileDto dto) {
        ProfileEntity entity = profileRepository.findAll().stream().findFirst()
                .orElse(new ProfileEntity());

        entity.setFullName(dto.fullName());
        entity.setHeadline(dto.headline());
        entity.setBio(dto.bio());
        entity.setAvatarUrl(dto.avatarUrl());
        entity.setEmail(dto.email());
        entity.setPhone(dto.phone());
        entity.setLocation(dto.location());
        entity.setGithubUrl(dto.githubUrl());
        entity.setLinkedinUrl(dto.linkedinUrl());
        entity.setLeetcodeUrl(dto.leetcodeUrl());
        entity.setHackerrankUrl(dto.hackerrankUrl());
        entity.setResumeUrl(dto.resumeUrl());
        entity.setYearsOfExperienceText(dto.yearsOfExperienceText());
        entity.setProjectsCompletedText(dto.projectsCompletedText());
        entity.setCommunityMembersText(dto.communityMembersText());

        ProfileEntity saved = profileRepository.save(entity);
        return toProfileDto(saved);
    }

    // Projects
    @Transactional(readOnly = true)
    public List<ProjectDto> getAllProjects() {
        return projectRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(this::toProjectDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<ProjectDto> getFeaturedProjects() {
        return projectRepository.findByIsFeaturedTrueOrderByDisplayOrderAsc().stream()
                .map(this::toProjectDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public ProjectDto getProjectBySlug(String slug) {
        return projectRepository.findBySlug(slug)
                .map(this::toProjectDto)
                .orElse(null);
    }

    public ProjectDto saveProject(ProjectDto dto) {
        ProjectEntity entity;
        if (dto.id() != null) {
            entity = projectRepository.findById(dto.id()).orElse(new ProjectEntity());
        } else {
            entity = new ProjectEntity();
        }

        entity.setSlug(dto.slug());
        entity.setTitle(dto.title());
        entity.setSubtitle(dto.subtitle());
        entity.setShortDescription(dto.shortDescription());
        entity.setCategory(dto.category());
        if (dto.technologies() != null) {
            entity.setTechnologies(String.join(",", dto.technologies()));
        }
        entity.setImageUrl(dto.imageUrl());
        entity.setGithubUrl(dto.githubUrl());
        entity.setLiveUrl(dto.liveUrl());
        entity.setFeatured(dto.isFeatured());
        entity.setDisplayOrder(dto.displayOrder());

        if (dto.caseStudy() != null) {
            entity.setOverview(dto.caseStudy().overview());
            entity.setProblemStatement(dto.caseStudy().problemStatement());
            entity.setSolution(dto.caseStudy().solution());
            if (dto.caseStudy().keyFeatures() != null) {
                entity.setKeyFeatures(String.join("\n", dto.caseStudy().keyFeatures()));
            }
            entity.setArchitecture(dto.caseStudy().architecture());
            entity.setChallenges(dto.caseStudy().challenges());
            entity.setLessonsLearned(dto.caseStudy().lessonsLearned());
        }

        ProjectEntity saved = projectRepository.save(entity);
        return toProjectDto(saved);
    }

    public void deleteProject(Long id) {
        projectRepository.deleteById(id);
    }

    // Skills
    @Transactional(readOnly = true)
    public List<SkillDto> getAllSkills() {
        return skillRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(s -> new SkillDto(s.getId(), s.getName(), s.getCategoryName(), s.getLevel(), s.isFeatured(), s.getDisplayOrder()))
                .collect(Collectors.toList());
    }

    public SkillDto saveSkill(SkillDto dto) {
        SkillEntity entity = (dto.id() != null)
                ? skillRepository.findById(dto.id()).orElse(new SkillEntity())
                : new SkillEntity();

        entity.setName(dto.name());
        entity.setCategoryName(dto.categoryName());
        entity.setLevel(dto.level());
        entity.setFeatured(dto.isFeatured());
        entity.setDisplayOrder(dto.displayOrder());

        SkillEntity saved = skillRepository.save(entity);
        return new SkillDto(saved.getId(), saved.getName(), saved.getCategoryName(), saved.getLevel(), saved.isFeatured(), saved.getDisplayOrder());
    }

    public void deleteSkill(Long id) {
        skillRepository.deleteById(id);
    }

    // Experiences
    @Transactional(readOnly = true)
    public List<ExperienceDto> getAllExperiences() {
        return experienceRepository.findAll().stream()
                .map(this::toExperienceDto)
                .collect(Collectors.toList());
    }

    // Education
    @Transactional(readOnly = true)
    public List<EducationDto> getAllEducation() {
        return educationRepository.findAll().stream()
                .map(this::toEducationDto)
                .collect(Collectors.toList());
    }

    // Certifications
    @Transactional(readOnly = true)
    public List<CertificationDto> getAllCertifications() {
        return certificationRepository.findAll().stream()
                .map(c -> new CertificationDto(
                        c.getId(),
                        c.getTitle(),
                        c.getIssuingOrganization(),
                        c.getIssueDate(),
                        c.getCredentialUrl(),
                        c.getCredentialId(),
                        c.getImageUrl(),
                        c.getBadge(),
                        c.getCategory()
                ))
                .collect(Collectors.toList());
    }

    // Coding Profiles
    @Transactional(readOnly = true)
    public List<CodingProfileDto> getAllCodingProfiles() {
        return codingProfileRepository.findAll().stream()
                .map(cp -> new CodingProfileDto(cp.getId(), cp.getPlatform(), cp.getUsername(), cp.getProfileUrl(), cp.getHeadline(), cp.getBadge()))
                .collect(Collectors.toList());
    }

    // Dashboard Stats
    @Transactional(readOnly = true)
    public DashboardStatsDto getDashboardStats() {
        long totalProjects = projectRepository.count();
        long publishedProjects = projectRepository.findByIsFeaturedTrueOrderByDisplayOrderAsc().size();
        long totalSkills = skillRepository.count();
        long totalExperiences = experienceRepository.count();
        long totalMessages = contactMessageRepository.count();
        long unreadMessages = contactMessageRepository.countByIsReadFalse();

        return new DashboardStatsDto(
                totalProjects,
                publishedProjects,
                totalSkills,
                totalExperiences,
                totalMessages,
                unreadMessages
        );
    }

    // Helpers
    private ProfileDto toProfileDto(ProfileEntity e) {
        return new ProfileDto(
                e.getId(),
                e.getFullName(),
                e.getHeadline(),
                e.getBio(),
                e.getAvatarUrl(),
                e.getEmail(),
                e.getPhone(),
                e.getLocation(),
                e.getGithubUrl(),
                e.getLinkedinUrl(),
                e.getLeetcodeUrl(),
                e.getHackerrankUrl(),
                e.getResumeUrl(),
                e.getYearsOfExperienceText(),
                e.getProjectsCompletedText(),
                e.getCommunityMembersText()
        );
    }

    private ProjectDto toProjectDto(ProjectEntity e) {
        List<String> techs = e.getTechnologies() != null
                ? Arrays.stream(e.getTechnologies().split(",")).map(String::trim).filter(s -> !s.isEmpty()).collect(Collectors.toList())
                : Collections.emptyList();

        List<String> features = e.getKeyFeatures() != null
                ? Arrays.stream(e.getKeyFeatures().split("\n")).map(String::trim).filter(s -> !s.isEmpty()).collect(Collectors.toList())
                : Collections.emptyList();

        ProjectCaseStudyDto caseStudy = new ProjectCaseStudyDto(
                e.getOverview(),
                e.getProblemStatement(),
                e.getSolution(),
                features,
                e.getArchitecture(),
                e.getChallenges(),
                e.getLessonsLearned()
        );

        return new ProjectDto(
                e.getId(),
                e.getSlug(),
                e.getTitle(),
                e.getSubtitle(),
                e.getShortDescription(),
                e.getCategory(),
                techs,
                e.getImageUrl(),
                e.getGithubUrl(),
                e.getLiveUrl(),
                e.isFeatured(),
                e.getDisplayOrder(),
                caseStudy
        );
    }

    private ExperienceDto toExperienceDto(ExperienceEntity e) {
        List<String> desc = e.getDescription() != null
                ? Arrays.stream(e.getDescription().split("\n")).map(String::trim).filter(s -> !s.isEmpty()).collect(Collectors.toList())
                : Collections.emptyList();

        List<String> techs = e.getTechnologies() != null
                ? Arrays.stream(e.getTechnologies().split(",")).map(String::trim).filter(s -> !s.isEmpty()).collect(Collectors.toList())
                : Collections.emptyList();

        return new ExperienceDto(
                e.getId(),
                e.getRole(),
                e.getOrganization(),
                e.getType(),
                e.getStartDate(),
                e.getEndDate(),
                e.isCurrent(),
                e.getLocation(),
                desc,
                techs
        );
    }

    private EducationDto toEducationDto(EducationEntity e) {
        List<String> acts = e.getActivities() != null
                ? Arrays.stream(e.getActivities().split("\n")).map(String::trim).filter(s -> !s.isEmpty()).collect(Collectors.toList())
                : Collections.emptyList();

        List<String> courses = e.getCoursework() != null
                ? Arrays.stream(e.getCoursework().split("\n")).map(String::trim).filter(s -> !s.isEmpty()).collect(Collectors.toList())
                : Collections.emptyList();

        return new EducationDto(
                e.getId(),
                e.getInstitution(),
                e.getDegree(),
                e.getFieldOfStudy(),
                e.getStartDate(),
                e.getEndDate(),
                e.getGrade(),
                acts,
                courses
        );
    }
}
