package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.dto.request.ChatRequest;
import com.fitness.dto.response.ChatResponse;
import com.fitness.security.CurrentUser;
import com.fitness.service.IAiService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

/**
 * AI 聊天控制器
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Tag(name = "AI 聊天接口")
@RestController
@RequestMapping("/api/chat")
public class ChatController {

    private final IAiService aiService;

    public ChatController(IAiService aiService) {
        this.aiService = aiService;
    }

    @Operation(summary = "AI 聊天")
    @PostMapping
    public Result<ChatResponse> chat(@CurrentUser Long userId,
                                     @RequestBody ChatRequest request) {
        ChatResponse response = aiService.chat(userId, request);
        return Result.success(response);
    }

    @Operation(summary = "AI 流式聊天（SSE）")
    @PostMapping("/stream")
    public SseEmitter chatStream(@CurrentUser Long userId,
                                 @RequestBody ChatRequest request) {
        SseEmitter emitter = new SseEmitter(60000L);
        
        aiService.chatStream(userId, request, message -> {
            try {
                emitter.send(SseEmitter.event().data(message));
            } catch (Exception e) {
                emitter.completeWithError(e);
            }
        });
        
        return emitter;
    }
}
