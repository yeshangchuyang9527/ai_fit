package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 动作库实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName("fit_exercises")
public class Exercise {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private String exerciseName;
    private String exerciseNameEn;
    private String category;
    private String targetMuscles;
    private String equipment;
    private String difficultyLevel;
    private String description;
    private String videoUrl;
    private String imageUrl;
    private String instructions;
    private String tips;
    private Integer caloriesPerMinute;
    private Integer isPublic;
    private Long createdBy;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
}
