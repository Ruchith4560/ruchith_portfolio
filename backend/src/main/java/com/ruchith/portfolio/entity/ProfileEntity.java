package com.ruchith.portfolio.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "profile")
public class ProfileEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String headline;

    @Column(length = 2000)
    private String bio;

    private String avatarUrl;
    private String email;
    private String phone;
    private String location;
    private String githubUrl;
    private String linkedinUrl;
    private String leetcodeUrl;
    private String hackerrankUrl;
    private String resumeUrl;

    private String yearsOfExperienceText;
    private String projectsCompletedText;
    private String communityMembersText;

    private LocalDateTime updatedAt;

    public ProfileEntity() {}

    @PrePersist
    @PreUpdate
    public void onUpdate() {
        this.updatedAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getHeadline() { return headline; }
    public void setHeadline(String headline) { this.headline = headline; }

    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }

    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getGithubUrl() { return githubUrl; }
    public void setGithubUrl(String githubUrl) { this.githubUrl = githubUrl; }

    public String getLinkedinUrl() { return linkedinUrl; }
    public void setLinkedinUrl(String linkedinUrl) { this.linkedinUrl = linkedinUrl; }

    public String getLeetcodeUrl() { return leetcodeUrl; }
    public void setLeetcodeUrl(String leetcodeUrl) { this.leetcodeUrl = leetcodeUrl; }

    public String getHackerrankUrl() { return hackerrankUrl; }
    public void setHackerrankUrl(String hackerrankUrl) { this.hackerrankUrl = hackerrankUrl; }

    public String getResumeUrl() { return resumeUrl; }
    public void setResumeUrl(String resumeUrl) { this.resumeUrl = resumeUrl; }

    public String getYearsOfExperienceText() { return yearsOfExperienceText; }
    public void setYearsOfExperienceText(String yearsOfExperienceText) { this.yearsOfExperienceText = yearsOfExperienceText; }

    public String getProjectsCompletedText() { return projectsCompletedText; }
    public void setProjectsCompletedText(String projectsCompletedText) { this.projectsCompletedText = projectsCompletedText; }

    public String getCommunityMembersText() { return communityMembersText; }
    public void setCommunityMembersText(String communityMembersText) { this.communityMembersText = communityMembersText; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
