package com.fitness.dto.response;

import lombok.Data;

/**
 * 登录响应
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class LoginResponse {
    private String token;
    private Long userId;
    private String nickname;
    private String avatarUrl;
    private Boolean isNewUser;
}
