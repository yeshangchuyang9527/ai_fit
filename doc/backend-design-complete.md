# AI 健身小程序 - 后端技术设计文档（完整版）

## 📋 文档信息

- **项目名称**：AI 健身小程序后端服务
- **技术栈**：Java 17 + Spring Boot 3.x + PostgreSQL 14+
- **架构模式**：RESTful API + 分层架构
- **创建时间**：2025-12-17
- **文档版本**：v1.0

---

## 目录

1. [技术架构概览](#1-技术架构概览)
2. [项目结构设计](#2-项目结构设计)
3. [核心模块设计](#3-核心模块设计)
4. [核心业务模块](#4-核心业务模块)
5. [配置文件](#5-配置文件)
6. [API 接口设计](#6-api-接口设计)
7. [数据库设计要点](#7-数据库设计要点)
8. [安全与性能](#8-安全与性能)
9. [部署与运维](#9-部署与运维)
10. [开发规范](#10-开发规范)
11. [附录](#11-附录)

---

## 1. 技术架构概览

### 1.1 核心技术栈

```
┌─────────────────────────────────────────────────────────┐
│                    前端层（Taro + React）                 │
└─────────────────────────────────────────────────────────┘
                            ↓ HTTPS
┌─────────────────────────────────────────────────────────┐
│                  API Gateway / Nginx                     │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│              Spring Boot 3.x Application                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │ Controller  │  │   Service   │  │     DAO     │    │
│  │    层       │→ │     层      │→ │     层      │    │
│  └─────────────┘  └─────────────┘  └─────────────┘    │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│              PostgreSQL 14+ Database                     │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│         AI 服务（OpenAI / 本地大模型）                    │
└─────────────────────────────────────────────────────────┘
```

### 1.2 技术选型

| 技术分类 | 技术选型 | 版本 | 说明 |
|---------|---------|------|------|
| **核心框架** | Spring Boot | 3.2.x | 主框架 |
| **Java 版本** | Java | 17 LTS | 长期支持版本 |
| **数据库** | PostgreSQL | 14+ | 主数据库 |
| **ORM 框架** | MyBatis-Plus | 3.5.x | 持久层框架 |
| **缓存** | Redis | 7.x | 分布式缓存 |
| **安全认证** | Spring Security + JWT | - | 认证授权 |
| **API 文档** | Knife4j (Swagger) | 4.x | API 文档生成 |
| **日志** | Logback + SLF4J | - | 日志框架 |
| **工具类** | Hutool | 5.8.x | Java 工具库 |
| **JSON** | Jackson | - | JSON 序列化 |
| **HTTP 客户端** | OkHttp / RestTemplate | - | 调用外部 API |
| **AI SDK** | OpenAI Java SDK | - | AI 服务集成 |

---

## 2. 项目结构设计

### 2.1 Maven 项目结构

```
ai-fitness-backend/
├── pom.xml                          # Maven 配置文件
├── src/
│   ├── main/
│   │   ├── java/
│   │   │   └── com/
│   │   │       └── fitness/
│   │   │           ├── AiFitnessApplication.java    # 启动类
│   │   │           ├── config/                      # 配置类
│   │   │           │   ├── SecurityConfig.java      # 安全配置
│   │   │           │   ├── MyBatisPlusConfig.java   # MyBatis-Plus 配置
│   │   │           │   ├── RedisConfig.java         # Redis 配置
│   │   │           │   ├── SwaggerConfig.java       # Swagger 配置
│   │   │           │   └── CorsConfig.java          # 跨域配置
│   │   │           ├── controller/                  # 控制器层
│   │   │           │   ├── AuthController.java      # 认证接口
│   │   │           │   ├── UserController.java      # 用户接口
│   │   │           │   ├── PlanController.java      # 训练计划接口
│   │   │           │   ├── CheckinController.java   # 打卡接口
│   │   │           │   ├── ExerciseController.java  # 动作库接口
│   │   │           │   └── ChatController.java      # AI 聊天接口
│   │   │           ├── service/                     # 服务层
│   │   │           │   ├── IUserService.java
│   │   │           │   ├── impl/
│   │   │           │   │   └── UserServiceImpl.java
│   │   │           │   ├── IPlanService.java
│   │   │           │   ├── ICheckinService.java
│   │   │           │   ├── IExerciseService.java
│   │   │           │   ├── IChatService.java
│   │   │           │   └── IAiService.java          # AI 服务接口
│   │   │           ├── mapper/                      # MyBatis Mapper
│   │   │           │   ├── UserMapper.java
│   │   │           │   ├── PlanMapper.java
│   │   │           │   ├── CheckinMapper.java
│   │   │           │   ├── ExerciseMapper.java
│   │   │           │   └── ChatMapper.java
│   │   │           ├── entity/                      # 实体类（对应数据库表）
│   │   │           │   ├── User.java
│   │   │           │   ├── TrainingPlan.java
│   │   │           │   ├── Exercise.java
│   │   │           │   ├── CheckinRecord.java
│   │   │           │   ├── CheckinSet.java
│   │   │           │   ├── ChatMessage.java
│   │   │           │   └── SystemConfig.java
│   │   │           ├── dto/                         # 数据传输对象
│   │   │           │   ├── request/
│   │   │           │   │   ├── LoginRequest.java
│   │   │           │   │   ├── CreatePlanRequest.java
│   │   │           │   │   ├── CheckinRequest.java
│   │   │           │   │   └── ChatRequest.java
│   │   │           │   └── response/
│   │   │           │       ├── LoginResponse.java
│   │   │           │       ├── PlanResponse.java
│   │   │           │       └── ChatResponse.java
│   │   │           ├── vo/                          # 视图对象
│   │   │           │   ├── UserVO.java
│   │   │           │   ├── PlanVO.java
│   │   │           │   └── CheckinVO.java
│   │   │           ├── common/                      # 公共类
│   │   │           │   ├── Result.java              # 统一返回结果
│   │   │           │   ├── PageResult.java          # 分页结果
│   │   │           │   ├── ResultCode.java          # 返回码枚举
│   │   │           │   └── Constants.java           # 常量类
│   │   │           ├── exception/                   # 异常处理
│   │   │           │   ├── BusinessException.java   # 业务异常
│   │   │           │   └── GlobalExceptionHandler.java # 全局异常处理
│   │   │           ├── security/                    # 安全相关
│   │   │           │   ├── JwtTokenProvider.java    # JWT 工具类
│   │   │           │   ├── JwtAuthenticationFilter.java # JWT 过滤器
│   │   │           │   └── UserDetailsServiceImpl.java
│   │   │           ├── util/                        # 工具类
│   │   │           │   ├── WeChatUtil.java          # 微信工具类
│   │   │           │   ├── RedisUtil.java           # Redis 工具类
│   │   │           │   └── DateUtil.java            # 日期工具类
│   │   │           └── aspect/                      # AOP 切面
│   │   │               ├── LogAspect.java           # 日志切面
│   │   │               └── RateLimitAspect.java     # 限流切面
│   │   └── resources/
│   │       ├── application.yml                      # 主配置文件
│   │       ├── application-dev.yml                  # 开发环境配置
│   │       ├── application-prod.yml                 # 生产环境配置
│   │       ├── mapper/                              # MyBatis XML 映射文件
│   │       │   ├── UserMapper.xml
│   │       │   └── ...
│   │       └── logback-spring.xml                   # 日志配置
│   └── test/
│       └── java/
│           └── com/
│               └── fitness/
│                   └── service/
│                       └── UserServiceTest.java
└── README.md
```

---

## 3. 核心模块设计

### 3.1 统一返回结果封装

```java
package com.fitness.common;

import lombok.Data;
import java.io.Serializable;

/**
 * 统一返回结果
 */
@Data
public class Result<T> implements Serializable {
    private Integer code;
    private String message;
    private T data;
    private Long timestamp;

    public Result() {
        this.timestamp = System.currentTimeMillis();
    }

    public static <T> Result<T> success() {
        Result<T> result = new Result<>();
        result.setCode(ResultCode.SUCCESS.getCode());
        result.setMessage(ResultCode.SUCCESS.getMessage());
        return result;
    }

    public static <T> Result<T> success(T data) {
        Result<T> result = success();
        result.setData(data);
        return result;
    }

    public static <T> Result<T> error(String message) {
        Result<T> result = new Result<>();
        result.setCode(ResultCode.ERROR.getCode());
        result.setMessage(message);
        return result;
    }

    public static <T> Result<T> error(Integer code, String message) {
        Result<T> result = new Result<>();
        result.setCode(code);
        result.setMessage(message);
        return result;
    }
}
```

### 3.2 返回码枚举

```java
package com.fitness.common;

import lombok.Getter;

/**
 * 返回码枚举
 */
@Getter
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
}
```

### 3.3 全局异常处理

```java
package com.fitness.exception;

import com.fitness.common.Result;
import com.fitness.common.ResultCode;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

/**
 * 全局异常处理器
 */
@Slf4j
@RestControllerAdvice
public class GlobalExceptionHandler {

    /**
     * 业务异常
     */
    @ExceptionHandler(BusinessException.class)
    public Result<?> handleBusinessException(BusinessException e) {
        log.error("业务异常：{}", e.getMessage());
        return Result.error(e.getCode(), e.getMessage());
    }

    /**
     * 参数校验异常
     */
    @ExceptionHandler(IllegalArgumentException.class)
    public Result<?> handleIllegalArgumentException(IllegalArgumentException e) {
        log.error("参数异常：{}", e.getMessage());
        return Result.error(ResultCode.PARAM_ERROR.getCode(), e.getMessage());
    }

    /**
     * 未知异常
     */
    @ExceptionHandler(Exception.class)
    public Result<?> handleException(Exception e) {
        log.error("系统异常：", e);
        return Result.error(ResultCode.ERROR.getCode(), "系统异常，请稍后重试");
    }
}
```

---

## 4. 核心业务模块

### 4.1 用户认证模块

#### 4.1.1 微信登录控制器

```java
package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.dto.request.LoginRequest;
import com.fitness.dto.response.LoginResponse;
import com.fitness.service.IUserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * 认证控制器
 */
@Tag(name = "认证接口")
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final IUserService userService;

    /**
     * 微信小程序登录
     */
    @Operation(summary = "微信小程序登录")
    @PostMapping("/wx-login")
    public Result<LoginResponse> wxLogin(@RequestBody LoginRequest request) {
        LoginResponse response = userService.wxLogin(request);
        return Result.success(response);
    }

    /**
     * 刷新 Token
     */
    @Operation(summary = "刷新 Token")
    @PostMapping("/refresh-token")
    public Result<LoginResponse> refreshToken(@RequestHeader("Authorization") String token) {
        LoginResponse response = userService.refreshToken(token);
        return Result.success(response);
    }
}
```

#### 4.1.2 JWT Token 工具类

```java
package com.fitness.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

/**
 * JWT Token 工具类
 */
@Slf4j
@Component
public class JwtTokenProvider {

    @Value("${jwt.secret}")
    private String secret;

    @Value("${jwt.expiration}")
    private Long expiration; // 单位：毫秒

    /**
     * 生成 Token
     */
    public String generateToken(Long userId, String openid) {
        Date now = new Date();
        Date expiryDate = new Date(now.getTime() + expiration);

        SecretKey key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));

        return Jwts.builder()
                .setSubject(String.valueOf(userId))
                .claim("openid", openid)
                .setIssuedAt(now)
                .setExpiration(expiryDate)
                .signWith(key, SignatureAlgorithm.HS512)
                .compact();
    }

    /**
     * 从 Token 中获取用户 ID
     */
    public Long getUserIdFromToken(String token) {
        Claims claims = parseToken(token);
        return Long.parseLong(claims.getSubject());
    }

    /**
     * 验证 Token
     */
    public boolean validateToken(String token) {
        try {
            parseToken(token);
            return true;
        } catch (JwtException | IllegalArgumentException e) {
            log.error("Token 验证失败：{}", e.getMessage());
            return false;
        }
    }

    /**
     * 解析 Token
     */
    private Claims parseToken(String token) {
        SecretKey key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8));
        return Jwts.parserBuilder()
                .setSigningKey(key)
                .build()
                .parseClaimsJws(token)
                .getBody();
    }
}
```

### 4.2 训练计划模块

#### 4.2.1 训练计划实体类

```java
package com.fitness.entity;

import com.baomidou.mybatisplus.annotation.*;
import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 训练计划实体
 */
@Data
@TableName("fit_training_plans")
public class TrainingPlan {
    
    @TableId(type = IdType.AUTO)
    private Long id;
    
    private Long userId;
    
    private String planName;
    
    private String planType; // ai_generated / custom / template
    
    private String targetMuscleGroups; // JSON 数组
    
    private String difficultyLevel;
    
    private Integer durationWeeks;
    
    private Integer weeklyFrequency;
    
    private String planDescription;
    
    @TableField(typeHandler = com.baomidou.mybatisplus.extension.handlers.JacksonTypeHandler.class)
    private Object exercises; // JSONB 字段
    
    private String aiPrompt;
    
    private String aiModel;
    
    private Integer status; // 0-已归档，1-进行中，2-已完成
    
    private LocalDate startDate;
    
    private LocalDate endDate;
    
    @TableLogic
    private LocalDateTime deletedAt;
    
    @TableField(fill = FieldFill.INSERT)
    private LocalDateTime createdAt;
    
    @TableField(fill = FieldFill.INSERT_UPDATE)
    private LocalDateTime updatedAt;
}
```

#### 4.2.2 训练计划控制器

```java
package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.dto.request.CreatePlanRequest;
import com.fitness.dto.request.GenerateAiPlanRequest;
import com.fitness.security.CurrentUser;
import com.fitness.service.IPlanService;
import com.fitness.vo.PlanVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 训练计划控制器
 */
@Tag(name = "训练计划接口")
@RestController
@RequestMapping("/api/plans")
@RequiredArgsConstructor
public class PlanController {

    private final IPlanService planService;

    @Operation(summary = "创建自定义训练计划")
    @PostMapping
    public Result<PlanVO> createPlan(@CurrentUser Long userId,
                                     @RequestBody CreatePlanRequest request) {
        PlanVO plan = planService.createPlan(userId, request);
        return Result.success(plan);
    }

    @Operation(summary = "AI 生成训练计划")
    @PostMapping("/generate")
    public Result<PlanVO> generateAiPlan(@CurrentUser Long userId,
                                         @RequestBody GenerateAiPlanRequest request) {
        PlanVO plan = planService.generateAiPlan(userId, request);
        return Result.success(plan);
    }

    @Operation(summary = "获取训练计划列表")
    @GetMapping
    public Result<List<PlanVO>> getUserPlans(@CurrentUser Long userId,
                                             @RequestParam(required = false) Integer status) {
        List<PlanVO> plans = planService.getUserPlans(userId, status);
        return Result.success(plans);
    }

    @Operation(summary = "获取训练计划详情")
    @GetMapping("/{planId}")
    public Result<PlanVO> getPlanDetail(@CurrentUser Long userId,
                                        @PathVariable Long planId) {
        PlanVO plan = planService.getPlanDetail(planId, userId);
        return Result.success(plan);
    }
}
```

### 4.3 训练打卡模块

#### 4.3.1 打卡控制器

```java
package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.dto.request.CheckinRequest;
import com.fitness.security.CurrentUser;
import com.fitness.service.ICheckinService;
import com.fitness.vo.CheckinVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

/**
 * 训练打卡控制器
 */
@Tag(name = "训练打卡接口")
@RestController
@RequestMapping("/api/checkins")
@RequiredArgsConstructor
public class CheckinController {

    private final ICheckinService checkinService;

    @Operation(summary = "创建打卡记录")
    @PostMapping
    public Result<CheckinVO> createCheckin(@CurrentUser Long userId,
                                           @RequestBody CheckinRequest request) {
        CheckinVO checkin = checkinService.createCheckin(userId, request);
        return Result.success(checkin);
    }

    @Operation(summary = "获取打卡记录列表")
    @GetMapping
    public Result<List<CheckinVO>> getCheckins(
            @CurrentUser Long userId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        List<CheckinVO> checkins = checkinService.getCheckins(userId, startDate, endDate);
        return Result.success(checkins);
    }

    @Operation(summary = "获取今日打卡状态")
    @GetMapping("/today")
    public Result<CheckinVO> getTodayCheckin(@CurrentUser Long userId) {
        CheckinVO checkin = checkinService.getTodayCheckin(userId);
        return Result.success(checkin);
    }
}
```

### 4.4 AI 服务模块

#### 4.4.1 AI 聊天控制器

```java
package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.dto.request.ChatRequest;
import com.fitness.dto.response.ChatResponse;
import com.fitness.security.CurrentUser;
import com.fitness.service.IAiService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter;

/**
 * AI 聊天控制器
 */
@Tag(name = "AI 聊天接口")
@RestController
@RequestMapping("/api/chat")
@RequiredArgsConstructor
public class ChatController {

    private final IAiService aiService;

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
```

---

## 5. 配置文件

### 5.1 application.yml

```yaml
spring:
  application:
    name: ai-fitness-backend
  
  profiles:
    active: dev
  
  # 数据源配置
  datasource:
    driver-class-name: org.postgresql.Driver
    url: jdbc:postgresql://localhost:5432/ai_fitness?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai
    username: postgres
    password: your_password
    hikari:
      minimum-idle: 5
      maximum-pool-size: 20
      connection-timeout: 30000
      idle-timeout: 600000
      max-lifetime: 1800000
  
  # Redis 配置
  data:
    redis:
      host: localhost
      port: 6379
      password: 
      database: 0
      timeout: 5000ms
      lettuce:
        pool:
          max-active: 8
          max-idle: 8
          min-idle: 0
          max-wait: -1ms
  
  # Jackson 配置
  jackson:
    time-zone: Asia/Shanghai
    date-format: yyyy-MM-dd HH:mm:ss
    default-property-inclusion: non_null

# MyBatis-Plus 配置
mybatis-plus:
  mapper-locations: classpath:mapper/*.xml
  type-aliases-package: com.fitness.entity
  configuration:
    map-underscore-to-camel-case: true
    log-impl: org.apache.ibatis.logging.slf4j.Slf4jImpl
  global-config:
    db-config:
      id-type: auto
      logic-delete-field: deletedAt
      logic-delete-value: now()
      logic-not-delete-value: 'null'

# JWT 配置
jwt:
  secret: your-secret-key-at-least-256-bits-long-for-hs512-algorithm
  expiration: 604800000 # 7 天（毫秒）

# 微信小程序配置
wechat:
  mini-program:
    app-id: your-app-id
    app-secret: your-app-secret

# AI 配置
ai:
  api:
    key: your-openai-api-key
    base-url: https://api.openai.com/v1
  model:
    default: gpt-4
    chat: gpt-3.5-turbo

# 服务器配置
server:
  port: 8003
  servlet:
    context-path: /

# 日志配置
logging:
  level:
    root: INFO
    com.fitness: DEBUG
  file:
    name: logs/ai-fitness.log
  pattern:
    console: '%d{yyyy-MM-dd HH:mm:ss} [%thread] %-5level %logger{50} - %msg%n'
```

---

## 6. API 接口设计

### 6.1 接口规范

#### 6.1.1 请求规范

- **Base URL**: `http://localhost:8003/api`
- **Content-Type**: `application/json`
- **认证方式**: JWT Token（Header: `Authorization: Bearer <token>`）

#### 6.1.2 响应规范

```json
{
  "code": 200,
  "message": "操作成功",
  "data": {},
  "timestamp": 1702800000000
}
```

### 6.2 核心接口列表

#### 6.2.1 认证接口

| 接口 | 方法 | 路径 | 说明 |
|-----|------|------|------|
| 微信登录 | POST | `/api/auth/wx-login` | 微信小程序登录 |
| 刷新 Token | POST | `/api/auth/refresh-token` | 刷新 JWT Token |

#### 6.2.2 用户