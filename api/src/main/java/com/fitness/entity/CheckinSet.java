package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 打卡组数实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName("fit_checkin_sets")
public class CheckinSet {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long checkinId;
    private Long exerciseId;
    private Integer setNumber;
    private Integer reps;
    private Double weight;
    private Integer restSeconds;
    private Boolean isCompleted;
    private String notes;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
