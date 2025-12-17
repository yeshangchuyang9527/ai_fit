package com.fitness.mapper;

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
