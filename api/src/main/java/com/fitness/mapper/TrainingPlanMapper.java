package com.fitness.mapper;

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
