package com.fitness.service;

import com.fitness.dto.request.ChatRequest;
import com.fitness.dto.request.GenerateAiPlanRequest;
import com.fitness.dto.response.ChatResponse;

import java.util.function.Consumer;

/**
 * AI 服务接口
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
public interface IAiService {
    
    /**
     * 生成训练计划
     */
    String generateTrainingPlan(GenerateAiPlanRequest request);
    
    /**
     * AI 聊天
     */
    ChatResponse chat(Long userId, ChatRequest request);
    
    /**
     * 流式聊天（SSE）
     */
    void chatStream(Long userId, ChatRequest request, Consumer<String> onMessage);
}
