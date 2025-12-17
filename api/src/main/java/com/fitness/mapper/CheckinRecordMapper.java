package com.fitness.mapper;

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
