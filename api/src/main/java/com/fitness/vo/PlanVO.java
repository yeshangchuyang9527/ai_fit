package com.fitness.vo;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 训练计划视图对象
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class PlanVO {
    private Long id;
    private String planName;
    private String planType;
    private String targetMuscleGroups;
    private String difficultyLevel;
    private Integer durationWeeks;
    private Integer weeklyFrequency;
    private String planDescription;
    private Object exercises;
    private Integer status;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDateTime createdAt;
}
