package com.fitness.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fitness.dto.request.ChatRequest;
import com.fitness.dto.response.ChatResponse;
import com.fitness.service.IAiService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@DisplayName("AI 对话接口测试")
class ChatControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private IAiService aiService;

    private ChatResponse mockChatResponse;

    @BeforeEach
    void setUp() {
        mockChatResponse = new ChatResponse();
        mockChatResponse.setMessage("这是 AI 的回复");
        mockChatResponse.setRole("assistant");
    }

    @Test
    @DisplayName("测试发送聊天消息")
    void testSendMessage() throws Exception {
        ChatRequest request = new ChatRequest();
        request.setMessage("你好");

        when(aiService.chat(anyLong(), any())).thenReturn(mockChatResponse);

        mockMvc.perform(post("/api/chat")
                        .header("Authorization", "Bearer token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(200));
    }
}
