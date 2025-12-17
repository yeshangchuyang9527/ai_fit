package com.fitness.vo;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 打卡记录视图对象
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class CheckinVO {
    private Long id;
    private Long planId;
    private String planName;
    private LocalDate checkinDate;
    private Integer trainingDuration;
    private Integer feelingScore;
    private String notes;
    private List<SetVO> sets;
    private LocalDateTime createdAt;
    
    @Data
    public static class SetVO {
        private Long exerciseId;
        private String exerciseName;
        private Integer setNumber;
        private Integer reps;
        private Double weight;
        private Integer restSeconds;
        private Boolean isCompleted;
        private String notes;
    }
}
