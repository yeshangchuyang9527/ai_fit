package com.fitness.dto.request;

import lombok.Data;
import java.util.List;

/**
 * 打卡请求
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class CheckinRequest {
    private Long planId;
    private Integer trainingDuration;
    private Integer feelingScore;
    private String notes;
    private List<ExerciseSet> exerciseSets;
    
    @Data
    public static class ExerciseSet {
        private Long exerciseId;
        private Integer setNumber;
        private Integer reps;
        private Double weight;
        private Integer restSeconds;
        private Boolean isCompleted;
        private String notes;
    }
}
