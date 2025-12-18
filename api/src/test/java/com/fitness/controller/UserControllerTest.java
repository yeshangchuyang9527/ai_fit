package com.fitness.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fitness.service.IUserService;
import com.fitness.vo.UserVO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@DisplayName("用户接口测试")
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private IUserService userService;

    private UserVO mockUserVO;

    @BeforeEach
    void setUp() {
        mockUserVO = new UserVO();
        mockUserVO.setId(1L);
        mockUserVO.setNickname("测试用户");
        mockUserVO.setAvatarUrl("https://example.com/avatar.jpg");
    }

    @Test
    @DisplayName("测试获取用户信息")
    void testGetUserInfo() throws Exception {
        when(userService.getUserInfo(anyLong())).thenReturn(mockUserVO);

        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer token"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(200))
                .andExpect(jsonPath("$.data.nickname").value("测试用户"));
    }
}
