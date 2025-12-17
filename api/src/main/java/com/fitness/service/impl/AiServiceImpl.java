package com.fitness.service.impl;

import com.fitness.dto.request.ChatRequest;
import com.fitness.dto.request.GenerateAiPlanRequest;
import com.fitness.dto.response.ChatResponse;
import com.fitness.service.IAiService;
import org.springframework.stereotype.Service;

import java.util.function.Consumer;

/**
 * AI 服务实现
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Service
public class AiServiceImpl implements IAiService {

    @Override
    public String generateTrainingPlan(GenerateAiPlanRequest request) {
        throw new UnsupportedOperationException("AI 生成训练计划功能待实现");
    }

    @Override
    public ChatResponse chat(Long userId, ChatRequest request) {
        throw new UnsupportedOperationException("AI 聊天功能待实现");
    }

    @Override
    public void chatStream(Long userId, ChatRequest request, Consumer<String> onMessage) {
        throw new UnsupportedOperationException("AI 流式聊天功能待实现");
    }
}
