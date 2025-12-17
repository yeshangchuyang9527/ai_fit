package com.fitness.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.fitness.dto.request.CheckinRequest;
import com.fitness.entity.CheckinRecord;
import com.fitness.vo.CheckinVO;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * 打卡服务接口
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
public interface ICheckinService extends IService<CheckinRecord> {
    
    /**
     * 创建打卡记录
     */
    CheckinVO createCheckin(Long userId, CheckinRequest request);
    
    /**
     * 获取打卡记录列表
     */
    List<CheckinVO> getCheckins(Long userId, LocalDate startDate, LocalDate endDate);
    
    /**
     * 获取打卡记录详情
     */
    CheckinVO getCheckinDetail(Long checkinId, Long userId);
    
    /**
     * 获取今日打卡状态
     */
    CheckinVO getTodayCheckin(Long userId);
    
    /**
     * 获取打卡统计
     */
    Map<String, Object> getCheckinStats(Long userId);
}
