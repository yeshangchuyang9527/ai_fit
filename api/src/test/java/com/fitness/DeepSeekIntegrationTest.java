package com.fitness;

import com.fitness.client.DeepSeekClient;
import com.fitness.config.DeepSeekConfig;
import lombok.extern.slf4j.Slf4j;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import java.util.List;
import java.util.Map;

@Slf4j
@SpringBootTest
public class DeepSeekIntegrationTest {
    
    @Autowired
    private DeepSeekConfig deepSeekConfig;
    
    @Autowired
    private DeepSeekClient deepSeekClient;
    
    @Test
    public void testDeepSeekConfig() {
        log.info("=== DeepSeek 配置测试 ===");
        log.info("API Key: {}", maskApiKey(deepSeekConfig.getApiKey()));
        log.info("Base URL: {}", deepSeekConfig.getBaseUrl());
        log.info("Model: {}", deepSeekConfig.getModel());
        log.info("Timeout: {}s", deepSeekConfig.getTimeout());
        log.info("Max Tokens: {}", deepSeekConfig.getMaxTokens());
        log.info("Temperature: {}", deepSeekConfig.getTemperature());
    }
    
    @Test
    public void testDeepSeekClientSimpleChat() throws Exception {
        log.info("=== DeepSeek 客户端简单聊天测试 ===");
        
        List<Map<String, String>> messages = DeepSeekClient.buildMessages(
                "你是一位专业的健身教练",
                "请简单介绍一下深蹲这个动作的要点"
        );
        
        String response = deepSeekClient.chat(messages);
        
        log.info("用户问题: 请简单介绍一下深蹲这个动作的要点");
        log.info("AI 回复: {}", response);
        
        assert response != null && !response.isEmpty();
    }
    
    private String maskApiKey(String apiKey) {
        if (apiKey == null || apiKey.length() < 10) {
            return "***";
        }
        return apiKey.substring(0, 7) + "..." + apiKey.substring(apiKey.length() - 4);
    }
}
