#!/usr/bin/env python3
"""
Generate Controllers, Services, Mappers, DTOs, and VOs
"""

from pathlib import Path

BASE_PATH = Path("src/main/java/com/fitness")

FILES = {
    # DTOs - Request
    "dto/request/LoginRequest.java": '''package com.fitness.dto.request;

import lombok.Data;

/**
 * 登录请求
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class LoginRequest {
    private String code;
    private String nickname;
    private String avatarUrl;
    private Integer gender;
}
''',

    "dto/request/CreatePlanRequest.java": '''package com.fitness.dto.request;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;

/**
 * 创建训练计划请求
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class CreatePlanRequest {
    private String planName;
    private String planType;
    private List<String> targetMuscleGroups;
    private String difficultyLevel;
    private Integer durationWeeks;
    private Integer weeklyFrequency;
    private String planDescription;
    private Object exercises;
    private LocalDate startDate;
}
''',

    "dto/request/GenerateAiPlanRequest.java": '''package com.fitness.dto.request;

import lombok.Data;
import java.util.List;

/**
 * AI 生成训练计划请求
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class GenerateAiPlanRequest {
    private String fitnessGoal;
    private String fitnessLevel;
    private List<String> targetMuscleGroups;
    private Integer weeklyFrequency;
    private Integer durationWeeks;
    private List<String> availableEquipment;
    private String additionalRequirements;
}
''',

    "dto/request/CheckinRequest.java": '''package com.fitness.dto.request;

import lombok.Data;
import java.util.List;

/**
 * 打卡请求
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class CheckinRequest {
    private Long planId;
    private Integer trainingDuration;
    private Integer feelingScore;
    private String notes;
    private List<ExerciseSet> exerciseSets;
    
    @Data
    public static class ExerciseSet {
        private Long exerciseId;
        private Integer setNumber;
        private Integer reps;
        private Double weight;
        private Integer restSeconds;
        private Boolean isCompleted;
        private String notes;
    }
}
''',

    "dto/request/ChatRequest.java": '''package com.fitness.dto.request;

import lombok.Data;

/**
 * AI 聊天请求
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class ChatRequest {
    private String message;
    private String context;
}
''',

    # DTOs - Response
    "dto/response/LoginResponse.java": '''package com.fitness.dto.response;

import lombok.Data;

/**
 * 登录响应
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class LoginResponse {
    private String token;
    private Long userId;
    private String nickname;
    private String avatarUrl;
    private Boolean isNewUser;
}
''',

    "dto/response/ChatResponse.java": '''package com.fitness.dto.response;

import lombok.Data;

/**
 * AI 聊天响应
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class ChatResponse {
    private String message;
    private String role;
    private Integer tokenCount;
}
''',

    # VOs
    "vo/UserVO.java": '''package com.fitness.vo;

import lombok.Data;
import java.time.LocalDateTime;

/**
 * 用户视图对象
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class UserVO {
    private Long id;
    private String nickname;
    private String avatarUrl;
    private Integer gender;
    private String phone;
    private Integer age;
    private Double height;
    private Double weight;
    private String fitnessGoal;
    private String fitnessLevel;
    private LocalDateTime createdAt;
}
''',

    "vo/PlanVO.java": '''package com.fitness.vo;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;

/**
 * 训练计划视图对象
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class PlanVO {
    private Long id;
    private String planName;
    private String planType;
    private String targetMuscleGroups;
    private String difficultyLevel;
    private Integer durationWeeks;
    private Integer weeklyFrequency;
    private String planDescription;
    private Object exercises;
    private Integer status;
    private LocalDate startDate;
    private LocalDate endDate;
    private LocalDateTime createdAt;
}
''',

    "vo/CheckinVO.java": '''package com.fitness.vo;

import lombok.Data;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

/**
 * 打卡记录视图对象
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Data
public class CheckinVO {
    private Long id;
    private Long planId;
    private String planName;
    private LocalDate checkinDate;
    private Integer trainingDuration;
    private Integer feelingScore;
    private String notes;
    private List<SetVO> sets;
    private LocalDateTime createdAt;
    
    @Data
    public static class SetVO {
        private Long exerciseId;
        private String exerciseName;
        private Integer setNumber;
        private Integer reps;
        private Double weight;
        private Integer restSeconds;
        private Boolean isCompleted;
        private String notes;
    }
}
''',

    # Mappers
    "mapper/UserMapper.java": '''package com.fitness.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.fitness.entity.User;
import org.apache.ibatis.annotations.Mapper;

/**
 * 用户 Mapper
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Mapper
public interface UserMapper extends BaseMapper<User> {
}
''',

    "mapper/TrainingPlanMapper.java": '''package com.fitness.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.fitness.entity.TrainingPlan;
import org.apache.ibatis.annotations.Mapper;

/**
 * 训练计划 Mapper
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Mapper
public interface TrainingPlanMapper extends BaseMapper<TrainingPlan> {
}
''',

    "mapper/ExerciseMapper.java": '''package com.fitness.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.fitness.entity.Exercise;
import org.apache.ibatis.annotations.Mapper;

/**
 * 动作库 Mapper
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Mapper
public interface ExerciseMapper extends BaseMapper<Exercise> {
}
''',

    "mapper/CheckinRecordMapper.java": '''package com.fitness.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.fitness.entity.CheckinRecord;
import org.apache.ibatis.annotations.Mapper;

/**
 * 打卡记录 Mapper
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Mapper
public interface CheckinRecordMapper extends BaseMapper<CheckinRecord> {
}
''',

    "mapper/CheckinSetMapper.java": '''package com.fitness.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.fitness.entity.CheckinSet;
import org.apache.ibatis.annotations.Mapper;

/**
 * 打卡组数 Mapper
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Mapper
public interface CheckinSetMapper extends BaseMapper<CheckinSet> {
}
''',

    "mapper/ChatMessageMapper.java": '''package com.fitness.mapper;

import com.baomidou.mybatisplus.core.mapper.BaseMapper;
import com.fitness.entity.ChatMessage;
import org.apache.ibatis.annotations.Mapper;

/**
 * 聊天消息 Mapper
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Mapper
public interface ChatMessageMapper extends BaseMapper<ChatMessage> {
}
''',

    # Service Interfaces
    "service/IUserService.java": '''package com.fitness.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.fitness.dto.request.LoginRequest;
import com.fitness.dto.response.LoginResponse;
import com.fitness.entity.User;
import com.fitness.vo.UserVO;

/**
 * 用户服务接口
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
public interface IUserService extends IService<User> {
    
    /**
     * 微信登录
     */
    LoginResponse wxLogin(LoginRequest request);
    
    /**
     * 刷新 Token
     */
    LoginResponse refreshToken(String token);
    
    /**
     * 获取用户信息
     */
    UserVO getUserInfo(Long userId);
    
    /**
     * 更新用户信息
     */
    UserVO updateUserInfo(Long userId, User user);
}
''',

    "service/IPlanService.java": '''package com.fitness.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.fitness.dto.request.CreatePlanRequest;
import com.fitness.dto.request.GenerateAiPlanRequest;
import com.fitness.entity.TrainingPlan;
import com.fitness.vo.PlanVO;

import java.util.List;

/**
 * 训练计划服务接口
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
public interface IPlanService extends IService<TrainingPlan> {
    
    /**
     * 创建自定义训练计划
     */
    PlanVO createPlan(Long userId, CreatePlanRequest request);
    
    /**
     * AI 生成训练计划
     */
    PlanVO generateAiPlan(Long userId, GenerateAiPlanRequest request);
    
    /**
     * 获取用户的训练计划列表
     */
    List<PlanVO> getUserPlans(Long userId, Integer status);
    
    /**
     * 获取训练计划详情
     */
    PlanVO getPlanDetail(Long planId, Long userId);
    
    /**
     * 更新训练计划
     */
    PlanVO updatePlan(Long planId, Long userId, CreatePlanRequest request);
    
    /**
     * 删除训练计划
     */
    void deletePlan(Long planId, Long userId);
    
    /**
     * 开始训练计划
     */
    void startPlan(Long planId, Long userId);
    
    /**
     * 完成训练计划
     */
    void completePlan(Long planId, Long userId);
}
''',

    "service/ICheckinService.java": '''package com.fitness.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.fitness.dto.request.CheckinRequest;
import com.fitness.entity.CheckinRecord;
import com.fitness.vo.CheckinVO;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * 打卡服务接口
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
public interface ICheckinService extends IService<CheckinRecord> {
    
    /**
     * 创建打卡记录
     */
    CheckinVO createCheckin(Long userId, CheckinRequest request);
    
    /**
     * 获取打卡记录列表
     */
    List<CheckinVO> getCheckins(Long userId, LocalDate startDate, LocalDate endDate);
    
    /**
     * 获取打卡记录详情
     */
    CheckinVO getCheckinDetail(Long checkinId, Long userId);
    
    /**
     * 获取今日打卡状态
     */
    CheckinVO getTodayCheckin(Long userId);
    
    /**
     * 获取打卡统计
     */
    Map<String, Object> getCheckinStats(Long userId);
}
''',

    "service/IExerciseService.java": '''package com.fitness.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.fitness.entity.Exercise;

import java.util.List;

/**
 * 动作库服务接口
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
public interface IExerciseService extends IService<Exercise> {
    
    /**
     * 获取动作列表
     */
    List<Exercise> getExercises(String category, String targetMuscles, String difficultyLevel);
    
    /**
     * 获取动作详情
     */
    Exercise getExerciseDetail(Long exerciseId);
    
    /**
     * 搜索动作
     */
    List<Exercise> searchExercises(String keyword);
}
''',

    "service/IAiService.java": '''package com.fitness.service;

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
''',

    # Controllers
    "controller/AuthController.java": '''package com.fitness.controller;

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
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Tag(name = "认证接口")
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final IUserService userService;

    @Operation(summary = "微信小程序登录")
    @PostMapping("/wx-login")
    public Result<LoginResponse> wxLogin(@RequestBody LoginRequest request) {
        LoginResponse response = userService.wxLogin(request);
        return Result.success(response);
    }

    @Operation(summary = "刷新 Token")
    @PostMapping("/refresh-token")
    public Result<LoginResponse> refreshToken(@RequestHeader("Authorization") String token) {
        LoginResponse response = userService.refreshToken(token);
        return Result.success(response);
    }
}
''',

    "controller/UserController.java": '''package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.entity.User;
import com.fitness.security.CurrentUser;
import com.fitness.service.IUserService;
import com.fitness.vo.UserVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

/**
 * 用户控制器
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Tag(name = "用户接口")
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final IUserService userService;

    @Operation(summary = "获取用户信息")
    @GetMapping("/me")
    public Result<UserVO> getUserInfo(@CurrentUser Long userId) {
        UserVO userVO = userService.getUserInfo(userId);
        return Result.success(userVO);
    }

    @Operation(summary = "更新用户信息")
    @PutMapping("/me")
    public Result<UserVO> updateUserInfo(@CurrentUser Long userId, @RequestBody User user) {
        UserVO userVO = userService.updateUserInfo(userId, user);
        return Result.success(userVO);
    }
}
''',

    "controller/PlanController.java": '''package com.fitness.controller;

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
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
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

    @Operation(summary = "更新训练计划")
    @PutMapping("/{planId}")
    public Result<PlanVO> updatePlan(@CurrentUser Long userId,
                                     @PathVariable Long planId,
                                     @RequestBody CreatePlanRequest request) {
        PlanVO plan = planService.updatePlan(planId, userId, request);
        return Result.success(plan);
    }

    @Operation(summary = "删除训练计划")
    @DeleteMapping("/{planId}")
    public Result<Void> deletePlan(@CurrentUser Long userId,
                                   @PathVariable Long planId) {
        planService.deletePlan(planId, userId);
        return Result.success();
    }

    @Operation(summary = "开始训练计划")
    @PostMapping("/{planId}/start")
    public Result<Void> startPlan(@CurrentUser Long userId,
                                  @PathVariable Long planId) {
        planService.startPlan(planId, userId);
        return Result.success();
    }

    @Operation(summary = "完成训练计划")
    @PostMapping("/{planId}/complete")
    public Result<Void> completePlan(@CurrentUser Long userId,
                                     @PathVariable Long planId) {
        planService.completePlan(planId, userId);
        return Result.success();
    }
}
''',

    "controller/CheckinController.java": '''package com.fitness.controller;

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
import java.util.Map;

/**
 * 训练打卡控制器
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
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

    @Operation(summary = "获取打卡记录详情")
    @GetMapping("/{checkinId}")
    public Result<CheckinVO> getCheckinDetail(@CurrentUser Long userId,
                                              @PathVariable Long checkinId) {
        CheckinVO checkin = checkinService.getCheckinDetail(checkinId, userId);
        return Result.success(checkin);
    }

    @Operation(summary = "获取今日打卡状态")
    @GetMapping("/today")
    public Result<CheckinVO> getTodayCheckin(@CurrentUser Long userId) {
        CheckinVO checkin = checkinService.getTodayCheckin(userId);
        return Result.success(checkin);
    }

    @Operation(summary = "获取打卡统计")
    @GetMapping("/stats")
    public Result<Map<String, Object>> getCheckinStats(@CurrentUser Long userId) {
        Map<String, Object> stats = checkinService.getCheckinStats(userId);
        return Result.success(stats);
    }
}
''',

    "controller/ExerciseController.java": '''package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.entity.Exercise;
import com.fitness.service.IExerciseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * 动作库控制器
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Tag(name = "动作库接口")
@RestController
@RequestMapping("/api/exercises")
@RequiredArgsConstructor
public class ExerciseController {

    private final IExerciseService exerciseService;

    @Operation(summary = "获取动作列表")
    @GetMapping
    public Result<List<Exercise>> getExercises(
            @RequestParam(required = false) String category,
            @RequestParam(required = false) String targetMuscles,
            @RequestParam(required = false) String difficultyLevel) {
        List<Exercise> exercises = exerciseService.getExercises(category, targetMuscles, difficultyLevel);
        return Result.success(exercises);
    }

    @Operation(summary = "获取动作详情")
    @GetMapping("/{exerciseId}")
    public Result<Exercise> getExerciseDetail(@PathVariable Long exerciseId) {
        Exercise exercise = exerciseService.getExerciseDetail(exerciseId);
        return Result.success(exercise);
    }

    @Operation(summary = "搜索动作")
    @GetMapping("/search")
    public Result<List<Exercise>> searchExercises(@RequestParam String keyword) {
        List<Exercise> exercises = exerciseService.searchExercises(keyword);
        return Result.success(exercises);
    }
}
''',

    "controller/ChatController.java": '''package com.fitness.controller;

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
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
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
''',
}

def create_file(path, content):
    """Create a file with the given content"""
    file_path = Path(path)
    file_path.parent.mkdir(parents=True, exist_ok=True)
    file_path.write_text(content, encoding='utf-8')
    print(f"✅ Created: {path}")

def main():
    print("🚀 Generating Controllers, Services, Mappers, DTOs, and VOs...")
    print("=" * 70)
    
    for file_path, content in FILES.items():
        full_path = BASE_PATH / file_path
        create_file(full_path, content)
    
    print("=" * 70)
    print(f"✨ Successfully generated {len(FILES)} files!")

if __name__ == "__main__":
    main()