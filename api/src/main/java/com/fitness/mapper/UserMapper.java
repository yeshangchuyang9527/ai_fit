package com.fitness.mapper;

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
