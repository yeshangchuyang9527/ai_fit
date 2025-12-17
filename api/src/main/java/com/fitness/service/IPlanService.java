package com.fitness.service;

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
