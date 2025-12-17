package com.fitness.service;

import com.baomidou.mybatisplus.extension.service.IService;
import com.fitness.dto.request.LoginRequest;
import com.fitness.dto.response.LoginResponse;
import com.fitness.entity.User;
import com.fitness.vo.UserVO;

/**
 * 用户服务接口
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
public interface IUserService extends IService<User> {
    
    /**
     * 微信登录
     */
    LoginResponse wxLogin(LoginRequest request);
    
    /**
     * 刷新 Token
     */
    LoginResponse refreshToken(String token);
    
    /**
     * 获取用户信息
     */
    UserVO getUserInfo(Long userId);
    
    /**
     * 更新用户信息
     */
    UserVO updateUserInfo(Long userId, User user);
}
