package com.fitness.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fitness.dto.request.CreatePlanRequest;
import com.fitness.service.IPlanService;
import com.fitness.vo.PlanVO;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Collections;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.ArgumentMatchers.anyInt;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@DisplayName("训练计划接口测试")
class PlanControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private IPlanService planService;

    private PlanVO mockPlanVO;

    @BeforeEach
    void setUp() {
        mockPlanVO = new PlanVO();
        mockPlanVO.setId(1L);
        mockPlanVO.setPlanName("测试计划");
        mockPlanVO.setPlanDescription("测试描述");
    }

    @Test
    @DisplayName("测试创建训练计划")
    void testCreatePlan() throws Exception {
        CreatePlanRequest request = new CreatePlanRequest();
        request.setPlanName("测试计划");
        request.setPlanDescription("测试描述");
        request.setExercises(Collections.emptyList());

        when(planService.createPlan(anyLong(), any())).thenReturn(mockPlanVO);

        mockMvc.perform(post("/api/plans")
                        .header("Authorization", "Bearer token")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(200));
    }

    @Test
    @DisplayName("测试获取用户训练计划列表")
    void testGetUserPlans() throws Exception {
        when(planService.getUserPlans(anyLong(), anyInt())).thenReturn(Collections.singletonList(mockPlanVO));

        mockMvc.perform(get("/api/plans")
                        .header("Authorization", "Bearer token")
                        .param("status", "1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.code").value(200))
                .andExpect(jsonPath("$.data").isArray());
    }
}
