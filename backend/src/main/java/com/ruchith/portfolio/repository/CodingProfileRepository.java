package com.ruchith.portfolio.repository;

import com.ruchith.portfolio.entity.CodingProfileEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CodingProfileRepository extends JpaRepository<CodingProfileEntity, Long> {
}
