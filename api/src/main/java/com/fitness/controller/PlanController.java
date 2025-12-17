package com.fitness.controller;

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
