package com.ruchith.portfolio.repository;

import com.ruchith.portfolio.entity.SkillEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface SkillRepository extends JpaRepository<SkillEntity, Long> {
    List<SkillEntity> findAllByOrderByDisplayOrderAsc();
    List<SkillEntity> findByCategoryNameOrderByDisplayOrderAsc(String categoryName);
}
