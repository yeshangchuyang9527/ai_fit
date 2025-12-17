package com.fitness.common;

/**
 * 返回码枚举
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
public enum ResultCode {
    SUCCESS(200, "操作成功"),
    ERROR(500, "操作失败"),
    
    // 认证相关 1xxx
    UNAUTHORIZED(1001, "未登录或登录已过期"),
    FORBIDDEN(1002, "无权限访问"),
    TOKEN_INVALID(1003, "Token 无效"),
    TOKEN_EXPIRED(1004, "Token 已过期"),
    
    // 用户相关 2xxx
    USER_NOT_FOUND(2001, "用户不存在"),
    USER_DISABLED(2002, "用户已被禁用"),
    PHONE_EXISTS(2003, "手机号已存在"),
    
    // 训练计划相关 3xxx
    PLAN_NOT_FOUND(3001, "训练计划不存在"),
    PLAN_LIMIT_EXCEEDED(3002, "训练计划数量已达上限"),
    
    // 打卡相关 4xxx
    CHECKIN_EXISTS(4001, "今日已打卡"),
    CHECKIN_NOT_FOUND(4002, "打卡记录不存在"),
    
    // AI 相关 5xxx
    AI_SERVICE_ERROR(5001, "AI 服务异常"),
    AI_QUOTA_EXCEEDED(5002, "AI 调用次数已达上限"),
    
    // 参数相关 9xxx
    PARAM_ERROR(9001, "参数错误"),
    PARAM_MISSING(9002, "缺少必要参数");

    private final Integer code;
    private final String message;

    ResultCode(Integer code, String message) {
        this.code = code;
        this.message = message;
    }

    public Integer getCode() {
        return code;
    }

    public String getMessage() {
        return message;
    }
}
