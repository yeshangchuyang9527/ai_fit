package com.fitness.common;

/**
 * 常量类
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
public final class Constants {
    
    // JWT 相关
    public static final String TOKEN_PREFIX = "Bearer ";
    public static final String HEADER_AUTHORIZATION = "Authorization";
    
    // Redis Key 前缀
    public static final String REDIS_USER_PREFIX = "user:";
    public static final String REDIS_TOKEN_PREFIX = "token:";
    public static final String REDIS_CHAT_HISTORY_PREFIX = "chat:history:";
    
    // 训练计划状态
    public static final int PLAN_STATUS_ARCHIVED = 0;
    public static final int PLAN_STATUS_ACTIVE = 1;
    public static final int PLAN_STATUS_COMPLETED = 2;
    
    // 训练计划类型
    public static final String PLAN_TYPE_AI_GENERATED = "ai_generated";
    public static final String PLAN_TYPE_CUSTOM = "custom";
    public static final String PLAN_TYPE_TEMPLATE = "template";
    
    // 难度等级
    public static final String DIFFICULTY_BEGINNER = "beginner";
    public static final String DIFFICULTY_INTERMEDIATE = "intermediate";
    public static final String DIFFICULTY_ADVANCED = "advanced";
    
    // 用户状态
    public static final int USER_STATUS_NORMAL = 1;
    public static final int USER_STATUS_DISABLED = 0;
    
    // 分页默认值
    public static final int DEFAULT_PAGE_SIZE = 20;
    public static final int MAX_PAGE_SIZE = 100;
    
    // AI 相关
    public static final int MAX_CHAT_HISTORY = 10;
    public static final int AI_TIMEOUT_SECONDS = 30;
    
    private Constants() {
        // 私有构造函数，防止实例化
        throw new AssertionError("Constants class cannot be instantiated");
    }
}