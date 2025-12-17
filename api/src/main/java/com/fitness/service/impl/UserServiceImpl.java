package com.fitness.service.impl;

import com.baomidou.mybatisplus.extension.service.impl.ServiceImpl;
import com.fitness.dto.request.LoginRequest;
import com.fitness.dto.response.LoginResponse;
import com.fitness.entity.User;
import com.fitness.mapper.UserMapper;
import com.fitness.service.IUserService;
import com.fitness.vo.UserVO;
import org.springframework.stereotype.Service;

/**
 * 用户服务实现
 * 
 * @author AI Fitness Team
 * @since 2025-12-17
 */
@Service
public class UserServiceImpl extends ServiceImpl<UserMapper, User> implements IUserService {

    @Override
    public LoginResponse wxLogin(LoginRequest request) {
        // TODO: 实现微信登录逻辑
        throw new UnsupportedOperationException("微信登录功能待实现");
    }

    @Override
    public LoginResponse refreshToken(String token) {
        // TODO: 实现 Token 刷新逻辑
        throw new UnsupportedOperationException("Token 刷新功能待实现");
    }

    @Override
    public UserVO getUserInfo(Long userId) {
        // TODO: 实现获取用户信息逻辑
        throw new UnsupportedOperationException("获取用户信息功能待实现");
    }

    @Override
    public UserVO updateUserInfo(Long userId, User user) {
        // TODO: 实现更新用户信息逻辑
        throw new UnsupportedOperationException("更新用户信息功能待实现");
    }
}
