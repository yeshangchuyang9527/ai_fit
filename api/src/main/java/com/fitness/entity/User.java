package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 用户实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName("fit_users")
public class User {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private String wxOpenid;
    private String wxUnionid;
    private String wxSessionKey;
    private String nickname;
    private String avatarUrl;
    private Integer gender;
    private String phone;
    private Integer age;
    private Double height;
    private Double weight;
    private String fitnessGoal;
    private String fitnessLevel;
    private Integer status;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
    
    @TableLogic
    private LocalDateTime deletedAt;
}
