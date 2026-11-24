package com.ruchith.portfolio.dto;

import java.util.List;

public record ProjectCaseStudyDto(
    String overview,
    String problemStatement,
    String solution,
    List<String> keyFeatures,
    String architecture,
    String challenges,
    String lessonsLearned
) {}
