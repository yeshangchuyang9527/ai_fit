package com.fitness.vo;

import lombok.Data;
import java.time.LocalDateTime;

/**
 * 用户视图对象
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class UserVO {
    private Long id;
    private String nickname;
    private String avatarUrl;
    private Integer gender;
    private String phone;
    private Integer age;
    private Double height;
    private Double weight;
    private String fitnessGoal;
    private String fitnessLevel;
    private LocalDateTime createdAt;
}
