package com.fitness.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.fitness.dto.request.CreatePlanRequest;
import com.fitness.dto.request.GenerateAiPlanRequest;
import com.fitness.entity.TrainingPlan;
import com.fitness.mapper.TrainingPlanMapper;
import com.fitness.service.IPlanService;
import com.fitness.vo.PlanVO;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 训练计划服务实现
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Service
public class PlanServiceImpl extends ServiceImpl<TrainingPlanMapper, TrainingPlan> implements IPlanService {

    @Override
    public PlanVO createPlan(Long userId, CreatePlanRequest request) {
        throw new UnsupportedOperationException("创建训练计划功能待实现");
    }

    @Override
    public PlanVO generateAiPlan(Long userId, GenerateAiPlanRequest request) {
        throw new UnsupportedOperationException("AI 生成训练计划功能待实现");
    }

    @Override
    public List<PlanVO> getUserPlans(Long userId, Integer status) {
        throw new UnsupportedOperationException("获取训练计划列表功能待实现");
    }

    @Override
    public PlanVO getPlanDetail(Long planId, Long userId) {
        throw new UnsupportedOperationException("获取训练计划详情功能待实现");
    }

    @Override
    public PlanVO updatePlan(Long planId, Long userId, CreatePlanRequest request) {
        throw new UnsupportedOperationException("更新训练计划功能待实现");
    }

    @Override
    public void deletePlan(Long planId, Long userId) {
        throw new UnsupportedOperationException("删除训练计划功能待实现");
    }

    @Override
    public void startPlan(Long planId, Long userId) {
        throw new UnsupportedOperationException("开始训练计划功能待实现");
    }

    @Override
    public void completePlan(Long planId, Long userId) {
        throw new UnsupportedOperationException("完成训练计划功能待实现");
    }
}
