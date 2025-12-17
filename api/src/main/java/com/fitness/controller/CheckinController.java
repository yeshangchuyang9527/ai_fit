package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.dto.request.CheckinRequest;
import com.fitness.security.CurrentUser;
import com.fitness.service.ICheckinService;
import com.fitness.vo.CheckinVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

/**
 * 训练打卡控制器
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Tag(name = "训练打卡接口")
@RestController
@RequestMapping("/api/checkins")
public class CheckinController {

    private final ICheckinService checkinService;

    public CheckinController(ICheckinService checkinService) {
        this.checkinService = checkinService;
    }

    @Operation(summary = "创建打卡记录")
    @PostMapping
    public Result<CheckinVO> createCheckin(@CurrentUser Long userId,
                                           @RequestBody CheckinRequest request) {
        CheckinVO checkin = checkinService.createCheckin(userId, request);
        return Result.success(checkin);
    }

    @Operation(summary = "获取打卡记录列表")
    @GetMapping
    public Result<List<CheckinVO>> getCheckins(
            @CurrentUser Long userId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate) {
        List<CheckinVO> checkins = checkinService.getCheckins(userId, startDate, endDate);
        return Result.success(checkins);
    }

    @Operation(summary = "获取打卡记录详情")
    @GetMapping("/{checkinId}")
    public Result<CheckinVO> getCheckinDetail(@CurrentUser Long userId,
                                              @PathVariable Long checkinId) {
        CheckinVO checkin = checkinService.getCheckinDetail(checkinId, userId);
        return Result.success(checkin);
    }

    @Operation(summary = "获取今日打卡状态")
    @GetMapping("/today")
    public Result<CheckinVO> getTodayCheckin(@CurrentUser Long userId) {
        CheckinVO checkin = checkinService.getTodayCheckin(userId);
        return Result.success(checkin);
    }

    @Operation(summary = "获取打卡统计")
    @GetMapping("/stats")
    public Result<Map<String, Object>> getCheckinStats(@CurrentUser Long userId) {
        Map<String, Object> stats = checkinService.getCheckinStats(userId);
        return Result.success(stats);
    }
}
