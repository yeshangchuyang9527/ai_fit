package com.fitness;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * AI 健身小程序启动类
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@SpringBootApplication
@MapperScan("com.fitness.mapper")
public class AiFitnessApplication {

    public static void main(String[] args) {
        SpringApplication.run(AiFitnessApplication.class, args);
        System.out.println("""
            
            ========================================
            🏋️  AI Fitness Backend Started Successfully!
            📚 API Documentation: http://localhost:8003/doc.html
            🚀 Server Port: 8003
            ========================================
            """);
    }
}