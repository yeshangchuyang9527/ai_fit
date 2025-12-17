package com.fitness.controller;

import com.fitness.common.Result;
import com.fitness.entity.User;
import com.fitness.security.CurrentUser;
import com.fitness.service.IUserService;
import com.fitness.vo.UserVO;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.*;

/**
 * 用户控制器
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Tag(name = "用户接口")
@RestController
@RequestMapping("/api/users")
public class UserController {

    private final IUserService userService;

    public UserController(IUserService userService) {
        this.userService = userService;
    }

    @Operation(summary = "获取用户信息")
    @GetMapping("/me")
    public Result<UserVO> getUserInfo(@CurrentUser Long userId) {
        UserVO userVO = userService.getUserInfo(userId);
        return Result.success(userVO);
    }

    @Operation(summary = "更新用户信息")
    @PutMapping("/me")
    public Result<UserVO> updateUserInfo(@CurrentUser Long userId, @RequestBody User user) {
        UserVO userVO = userService.updateUserInfo(userId, user);
        return Result.success(userVO);
    }
}
