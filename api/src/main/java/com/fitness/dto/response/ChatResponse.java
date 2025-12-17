package com.fitness.dto.response;

import lombok.Data;

/**
 * AI 聊天响应
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class ChatResponse {
    private String message;
    private String role;
    private Integer tokenCount;
}
