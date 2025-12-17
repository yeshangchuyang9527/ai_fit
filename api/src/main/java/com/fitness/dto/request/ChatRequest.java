package com.fitness.dto.request;

import lombok.Data;

/**
 * AI 聊天请求
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class ChatRequest {
    private String message;
    private String context;
}
