#!/usr/bin/env python3
"""
Fix Controller classes by removing @RequiredArgsConstructor and adding explicit constructors
"""

from pathlib import Path

BASE_PATH = Path("src/main/java/com/fitness/controller")

FILES = {
    "AuthController.java": '''package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.dto.request.LoginRequest;
import com.fitness.dto.response.LoginResponse;
import com.fitness.service.IUserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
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
public class AuthController {

    private final IUserService userService;

    public AuthController(IUserService userService) {
        this.userService = userService;
    }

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

    "UserController.java": '''package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.entity.User;
import com.fitness.security.CurrentUser;
import com.fitness.service.IUserService;
import com.fitness.vo.UserVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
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
public class UserController {

    private final IUserService userService;

    public UserController(IUserService userService) {
        this.userService = userService;
    }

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

    "PlanController.java": '''package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.dto.request.CreatePlanRequest;
import com.fitness.dto.request.GenerateAiPlanRequest;
import com.fitness.security.CurrentUser;
import com.fitness.service.IPlanService;
import com.fitness.vo.PlanVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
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
public class PlanController {

    private final IPlanService planService;

    public PlanController(IPlanService planService) {
        this.planService = planService;
    }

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

    "CheckinController.java": '''package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.dto.request.CheckinRequest;
import com.fitness.security.CurrentUser;
import com.fitness.service.ICheckinService;
import com.fitness.vo.CheckinVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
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
public class CheckinController {

    private final ICheckinService checkinService;

    public CheckinController(ICheckinService checkinService) {
        this.checkinService = checkinService;
    }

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

    "ExerciseController.java": '''package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.entity.Exercise;
import com.fitness.service.IExerciseService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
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
public class ExerciseController {

    private final IExerciseService exerciseService;

    public ExerciseController(IExerciseService exerciseService) {
        this.exerciseService = exerciseService;
    }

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

    "ChatController.java": '''package com.fitness.controller;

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
''',
}

def create_file(path, content):
    """Create or update a file with the given content"""
    file_path = BASE_PATH / path
    file_path.parent.mkdir(parents=True, exist_ok=True)
    file_path.write_text(content, encoding='utf-8')
    print(f"✅ Fixed: {path}")

def main():
    print("🔧 Fixing Controller classes...")
    print("=" * 70)
    
    for file_path, content in FILES.items():
        create_file(file_path, content)
    
    print("=" * 70)
    print(f"✨ Successfully fixed {len(FILES)} controller files!")
    print("\n📝 Changes made:")
    print("- Removed @RequiredArgsConstructor annotation")
    print("- Added explicit constructors")

if __name__ == "__main__":
    main()