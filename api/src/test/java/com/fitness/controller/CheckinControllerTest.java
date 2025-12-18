package com.fitness.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fitness.dto.request.CheckinRequest;
import com.fitness.service.ICheckinService;
import com.fitness.vo.CheckinVO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@DisplayName("训练打卡接口测试")
class CheckinControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private ICheckinService checkinService;

    private CheckinVO mockCheckinVO;

    @BeforeEach
    void setUp() {
        mockCheckinVO = new CheckinVO();
        mockCheckinVO.setId(1L);
        mockCheckinVO.setTrainingDuration(60);
    }

    @Test
    @DisplayName("测试创建打卡记录")
    void testCreateCheckin() throws Exception {
        CheckinRequest request = new CheckinRequest();
        request.setPlanId(1L);

        when(checkinService.createCheckin(anyLong(), any())).thenReturn(mockCheckinVO);

        mockMvc.perform(post("/api/checkins")
                        .header("Authorization", "Bearer token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(200));
    }
}
