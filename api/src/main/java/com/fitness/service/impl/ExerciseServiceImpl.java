package com.fitness.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.fitness.entity.Exercise;
import com.fitness.mapper.ExerciseMapper;
import com.fitness.service.IExerciseService;
import org.springframework.stereotype.Service;

import java.util.List;

/**
 * 动作库服务实现
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Service
public class ExerciseServiceImpl extends ServiceImpl<ExerciseMapper, Exercise> implements IExerciseService {

    @Override
    public List<Exercise> getExercises(String category, String targetMuscles, String difficultyLevel) {
        throw new UnsupportedOperationException("获取动作列表功能待实现");
    }

    @Override
    public Exercise getExerciseDetail(Long exerciseId) {
        throw new UnsupportedOperationException("获取动作详情功能待实现");
    }

    @Override
    public List<Exercise> searchExercises(String keyword) {
        throw new UnsupportedOperationException("搜索动作功能待实现");
    }
}
