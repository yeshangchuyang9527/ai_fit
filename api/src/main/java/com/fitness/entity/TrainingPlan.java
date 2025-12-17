package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import com.baomidou.mybatisplus.extension.handlers.JacksonTypeHandler;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 训练计划实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName(value = "fit_training_plans", autoResultMap = true)
public class TrainingPlan {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long userId;
    private String planName;
    private String planType;
    private String targetMuscleGroups;
    private String difficultyLevel;
    private Integer durationWeeks;
    private Integer weeklyFrequency;
    private String planDescription;
    
    @TableField(typeHandler = JacksonTypeHandler.class)
    private Object exercises;
    
    private String aiPrompt;
    private String aiModel;
    private Integer status;
    private LocalDate startDate;
    private LocalDate endDate;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
    
    @TableLogic
    private LocalDateTime deletedAt;
}
