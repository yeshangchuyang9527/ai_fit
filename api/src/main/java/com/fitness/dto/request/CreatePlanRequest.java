package com.fitness.dto.request;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;

/**
 * 创建训练计划请求
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class CreatePlanRequest {
    private String planName;
    private String planType;
    private List<String> targetMuscleGroups;
    private String difficultyLevel;
    private Integer durationWeeks;
    private Integer weeklyFrequency;
    private String planDescription;
    private Object exercises;
    private LocalDate startDate;
}
