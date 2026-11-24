package com.ruchith.portfolio.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "skills")
public class SkillEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String categoryName;

    private String level = "Proficient";
    private boolean isFeatured = true;
    private int displayOrder = 1;

    public SkillEntity() {}

    public SkillEntity(String name, String categoryName, String level, boolean isFeatured) {
        this.name = name;
        this.categoryName = categoryName;
        this.level = level;
        this.isFeatured = isFeatured;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getCategoryName() { return categoryName; }
    public void setCategoryName(String categoryName) { this.categoryName = categoryName; }

    public String getLevel() { return level; }
    public void setLevel(String level) { this.level = level; }

    public boolean isFeatured() { return isFeatured; }
    public void setFeatured(boolean featured) { isFeatured = featured; }

    public int getDisplayOrder() { return displayOrder; }
    public void setDisplayOrder(int displayOrder) { this.displayOrder = displayOrder; }
}
