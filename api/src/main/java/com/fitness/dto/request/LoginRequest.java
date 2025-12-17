package com.fitness.dto.request;

import lombok.Data;

/**
 * 登录请求
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class LoginRequest {
    private String code;
    private String nickname;
    private String avatarUrl;
    private Integer gender;
}
