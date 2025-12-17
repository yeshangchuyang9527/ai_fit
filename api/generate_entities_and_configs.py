#!/usr/bin/env python3
"""
Generate Entity Classes, DTOs, and Configuration Files
"""

from pathlib import Path

BASE_PATH = Path("src/main/java/com/fitness")
RESOURCES_PATH = Path("src/main/resources")

FILES = {
    # Entity Classes
    "entity/User.java": '''package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 用户实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName("fit_users")
public class User {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private String wxOpenid;
    private String wxUnionid;
    private String wxSessionKey;
    private String nickname;
    private String avatarUrl;
    private Integer gender;
    private String phone;
    private Integer age;
    private Double height;
    private Double weight;
    private String fitnessGoal;
    private String fitnessLevel;
    private Integer status;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
    
    @TableLogic
    private LocalDateTime deletedAt;
}
''',

    "entity/TrainingPlan.java": '''package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import com.baomidou.mybatisplus.extension.handlers.JacksonTypeHandler;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 训练计划实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName(value = "fit_training_plans", autoResultMap = true)
public class TrainingPlan {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long userId;
    private String planName;
    private String planType;
    private String targetMuscleGroups;
    private String difficultyLevel;
    private Integer durationWeeks;
    private Integer weeklyFrequency;
    private String planDescription;
    
    @TableField(typeHandler = JacksonTypeHandler.class)
    private Object exercises;
    
    private String aiPrompt;
    private String aiModel;
    private Integer status;
    private LocalDate startDate;
    private LocalDate endDate;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
    
    @TableLogic
    private LocalDateTime deletedAt;
}
''',

    "entity/Exercise.java": '''package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 动作库实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName("fit_exercises")
public class Exercise {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private String exerciseName;
    private String exerciseNameEn;
    private String category;
    private String targetMuscles;
    private String equipment;
    private String difficultyLevel;
    private String description;
    private String videoUrl;
    private String imageUrl;
    private String instructions;
    private String tips;
    private Integer caloriesPerMinute;
    private Integer isPublic;
    private Long createdBy;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
}
''',

    "entity/CheckinRecord.java": '''package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 打卡记录实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName("fit_checkin_records")
public class CheckinRecord {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long userId;
    private Long planId;
    private LocalDate checkinDate;
    private Integer trainingDuration;
    private Integer feelingScore;
    private String notes;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
}
''',

    "entity/CheckinSet.java": '''package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 打卡组数实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName("fit_checkin_sets")
public class CheckinSet {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long checkinId;
    private Long exerciseId;
    private Integer setNumber;
    private Integer reps;
    private Double weight;
    private Integer restSeconds;
    private Boolean isCompleted;
    private String notes;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
''',

    "entity/ChatMessage.java": '''package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDateTime;

/**
 * 聊天消息实体
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
@TableName("fit_chat_messages")
public class ChatMessage {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long userId;
    private String role;
    private String content;
    private String aiModel;
    private Integer tokenCount;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
}
''',

    # Configuration Classes
    "config/MyBatisPlusConfig.java": '''package com.fitness.config;

import com.baomidou.mybatisplus.annotation.DbType;
import com.baomidou.mybatisplus.core.handlers.MetaObjectHandler;
import com.baomidou.mybatisplus.extension.plugins.MybatisPlusInterceptor;
import com.baomidou.mybatisplus.extension.plugins.inner.PaginationInnerInterceptor;
import org.apache.ibatis.reflection.MetaObject;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.time.LocalDateTime;

/**
 * MyBatis-Plus 配置
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Configuration
public class MyBatisPlusConfig {

    /**
     * 分页插件
     */
    @Bean
    public MybatisPlusInterceptor mybatisPlusInterceptor() {
        MybatisPlusInterceptor interceptor = new MybatisPlusInterceptor();
        interceptor.addInnerInterceptor(new PaginationInnerInterceptor(DbType.POSTGRE_SQL));
        return interceptor;
    }

    /**
     * 自动填充配置
     */
    @Bean
    public MetaObjectHandler metaObjectHandler() {
        return new MetaObjectHandler() {
            @Override
            public void insertFill(MetaObject metaObject) {
                this.strictInsertFill(metaObject, "createdAt", LocalDateTime.class, LocalDateTime.now());
                this.strictInsertFill(metaObject, "updatedAt", LocalDateTime.class, LocalDateTime.now());
            }

            @Override
            public void updateFill(MetaObject metaObject) {
                this.strictUpdateFill(metaObject, "updatedAt", LocalDateTime.class, LocalDateTime.now());
            }
        };
    }
}
''',

    "config/SecurityConfig.java": '''package com.fitness.config;

import com.fitness.security.JwtAuthenticationFilter;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

/**
 * Spring Security 配置
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
            .csrf(AbstractHttpConfigurer::disable)
            .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
            .authorizeHttpRequests(auth -> auth
                .requestMatchers("/api/auth/**", "/doc.html", "/webjars/**", "/v3/api-docs/**").permitAll()
                .anyRequest().authenticated()
            )
            .addFilterBefore(jwtAuthenticationFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
''',

    "config/WebMvcConfig.java": '''package com.fitness.config;

import com.fitness.security.CurrentUserMethodArgumentResolver;
import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.method.support.HandlerMethodArgumentResolver;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

import java.util.List;

/**
 * Web MVC 配置
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Configuration
@RequiredArgsConstructor
public class WebMvcConfig implements WebMvcConfigurer {

    private final CurrentUserMethodArgumentResolver currentUserMethodArgumentResolver;

    @Override
    public void addArgumentResolvers(List<HandlerMethodArgumentResolver> resolvers) {
        resolvers.add(currentUserMethodArgumentResolver);
    }

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOriginPatterns("*")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*")
                .allowCredentials(true)
                .maxAge(3600);
    }
}
''',

    "config/Knife4jConfig.java": '''package com.fitness.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

/**
 * Knife4j (Swagger) 配置
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Configuration
public class Knife4jConfig {

    @Bean
    public OpenAPI customOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("AI 健身小程序 API 文档")
                        .version("1.0.0")
                        .description("AI 健身小程序后端接口文档")
                        .contact(new Contact()
                                .name("AI Fitness Team")
                                .email("support@aifitness.com"))
                        .license(new License()
                                .name("Apache 2.0")
                                .url("https://www.apache.org/licenses/LICENSE-2.0.html")));
    }
}
''',
}

def create_file(path, content):
    """Create a file with the given content"""
    file_path = Path(path)
    file_path.parent.mkdir(parents=True, exist_ok=True)
    file_path.write_text(content, encoding='utf-8')
    print(f"✅ Created: {path}")

def main():
    print("🚀 Generating Entity Classes and Configuration Files...")
    print("=" * 70)
    
    for file_path, content in FILES.items():
        full_path = BASE_PATH / file_path
        create_file(full_path, content)
    
    print("=" * 70)
    print(f"✨ Successfully generated {len(FILES)} files!")

if __name__ == "__main__":
    main()