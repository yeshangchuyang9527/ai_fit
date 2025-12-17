package com.fitness.dto.request;

import lombok.Data;
import java.util.List;

/**
 * AI 生成训练计划请求
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class GenerateAiPlanRequest {
    private String fitnessGoal;
    private String fitnessLevel;
    private List<String> targetMuscleGroups;
    private Integer weeklyFrequency;
    private Integer durationWeeks;
    private List<String> availableEquipment;
    private String additionalRequirements;
}
