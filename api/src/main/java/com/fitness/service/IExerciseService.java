package com.fitness.service;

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
