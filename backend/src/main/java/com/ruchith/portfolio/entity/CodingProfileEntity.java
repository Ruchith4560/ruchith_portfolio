package com.ruchith.portfolio.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "coding_profiles")
public class CodingProfileEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String platform; // LeetCode, HackerRank, GitHub

    @Column(nullable = false)
    private String username;

    @Column(nullable = false)
    private String profileUrl;

    private String headline;
    private String badge;

    public CodingProfileEntity() {}

    public CodingProfileEntity(String platform, String username, String profileUrl, String headline, String badge) {
        this.platform = platform;
        this.username = username;
        this.profileUrl = profileUrl;
        this.headline = headline;
        this.badge = badge;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getPlatform() { return platform; }
    public void setPlatform(String platform) { this.platform = platform; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getProfileUrl() { return profileUrl; }
    public void setProfileUrl(String profileUrl) { this.profileUrl = profileUrl; }

    public String getHeadline() { return headline; }
    public void setHeadline(String headline) { this.headline = headline; }

    public String getBadge() { return badge; }
    public void setBadge(String badge) { this.badge = badge; }
}
