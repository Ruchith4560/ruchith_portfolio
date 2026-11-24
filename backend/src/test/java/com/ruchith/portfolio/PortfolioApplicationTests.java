package com.ruchith.portfolio;

import com.ruchith.portfolio.repository.ProfileRepository;
import com.ruchith.portfolio.repository.ProjectRepository;
import com.ruchith.portfolio.repository.SkillRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
class PortfolioApplicationTests {

    @Autowired
    private ProfileRepository profileRepository;

    @Autowired
    private ProjectRepository projectRepository;

    @Autowired
    private SkillRepository skillRepository;

    @Test
    void contextLoads() {
        assertThat(profileRepository).isNotNull();
        assertThat(projectRepository).isNotNull();
        assertThat(skillRepository).isNotNull();
    }

    @Test
    void dataSeederPopulatesProfileAndProjects() {
        assertThat(profileRepository.count()).isGreaterThanOrEqualTo(1);
        assertThat(projectRepository.count()).isGreaterThanOrEqualTo(6);
        assertThat(skillRepository.count()).isGreaterThanOrEqualTo(10);
    }
}
