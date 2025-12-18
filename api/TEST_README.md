# API 集成测试文档

## 概述

本项目包含完整的 API 集成测试，覆盖所有控制器的主要功能。测试使用 Spring Boot Test、MockMvc 和 Mockito 框架。

## 测试文件列表

### 1. AuthControllerTest.java - 认证接口测试
测试内容：
- ✅ 微信登录成功场景
- ✅ Token 刷新功能
- ✅ 登录参数验证

**测试接口：**
- `POST /api/auth/wx-login` - 微信小程序登录
- `POST /api/auth/refresh-token` - 刷新Token

### 2. UserControllerTest.java - 用户接口测试
测试内容：
- ✅ 获取用户信息
- ✅ 更新用户信息
- ✅ 权限验证

**测试接口：**
- `GET /api/users/me` - 获取当前用户信息
- `PUT /api/users/me` - 更新用户信息

### 3. ExerciseControllerTest.java - 动作库接口测试
测试内容：
- ✅ 获取动作列表（无过滤）
- ✅ 按分类过滤动作
- ✅ 按目标肌群过滤
- ✅ 按难度过滤
- ✅ 获取动作详情
- ✅ 搜索动作

**测试接口：**
- `GET /api/exercises` - 获取动作列表
- `GET /api/exercises/{id}` - 获取动作详情
- `GET /api/exercises/search` - 搜索动作

### 4. PlanControllerTest.java - 训练计划接口测试
测试内容：
- ✅ 创建自定义训练计划
- ✅ AI 生成训练计划
- ✅ 获取训练计划列表
- ✅ 获取计划详情
- ✅ 更新训练计划
- ✅ 删除训练计划
- ✅ 开始/完成训练计划

**测试接口：**
- `POST /api/plans` - 创建训练计划
- `POST /api/plans/generate` - AI生成计划
- `GET /api/plans` - 获取计划列表
- `GET /api/plans/{id}` - 获取计划详情
- `PUT /api/plans/{id}` - 更新计划
- `DELETE /api/plans/{id}` - 删除计划
- `POST /api/plans/{id}/start` - 开始计划
- `POST /api/plans/{id}/complete` - 完成计划

### 5. CheckinControllerTest.java - 训练打卡接口测试
测试内容：
- ✅ 创建打卡记录
- ✅ 获取打卡记录列表
- ✅ 按日期范围过滤
- ✅ 获取打卡详情
- ✅ 获取今日打卡状态
- ✅ 获取打卡统计数据

**测试接口：**
- `POST /api/checkins` - 创建打卡记录
- `GET /api/checkins` - 获取打卡列表
- `GET /api/checkins/{id}` - 获取打卡详情
- `GET /api/checkins/today` - 获取今日打卡
- `GET /api/checkins/stats` - 获取打卡统计

### 6. ChatControllerTest.java - AI聊天接口测试
测试内容：
- ✅ AI 普通聊天
- ✅ AI 流式聊天（SSE）
- ✅ 消息验证
- ✅ 权限验证

**测试接口：**
- `POST /api/chat` - AI聊天
- `POST /api/chat/stream` - AI流式聊天

## 运行测试

### 运行所有测试
```bash
cd api
mvn test
```

### 运行特定测试类
```bash
mvn test -Dtest=AuthControllerTest
mvn test -Dtest=UserControllerTest
mvn test -Dtest=ExerciseControllerTest
mvn test -Dtest=PlanControllerTest
mvn test -Dtest=CheckinControllerTest
mvn test -Dtest=ChatControllerTest
```

### 运行特定测试方法
```bash
mvn test -Dtest=AuthControllerTest#testWxLoginSuccess
```

### 生成测试报告
```bash
mvn test
# 报告位置: target/surefire-reports/
```

## 测试配置

测试使用独立的配置文件：`src/test/resources/application-test.yml`

主要配置：
- 使用 H2 内存数据库
- 禁用安全认证（便于测试）
- 启用 SQL 日志
- 使用测试专用的 JWT 密钥

## 测试技术栈

- **Spring Boot Test** - Spring Boot 测试框架
- **MockMvc** - Web 层测试
- **Mockito** - Mock 对象框架
- **JUnit 5** - 测试框架
- **JsonPath** - JSON 断言
- **H2 Database** - 内存数据库

## Mock 策略

所有测试使用 `@MockBean` 来 Mock Service 层：
- `IUserService` - 用户服务
- `IExerciseService` - 动作服务
- `IPlanService` - 计划服务
- `ICheckinService` - 打卡服务
- `IAiService` - AI 服务

这样可以：
1. 隔离测试，只测试 Controller 层
2. 提高测试速度
3. 避免依赖外部服务（数据库、AI API等）

## 测试覆盖率

当前测试覆盖：
- ✅ 所有 Controller 的主要接口
- ✅ 成功场景测试
- ✅ 参数验证测试
- ✅ 权限验证测试
- ✅ 异常场景测试

## 扩展测试

如需添加更多测试用例，可以：

1. **添加边界测试**
```java
@Test
@DisplayName("测试无效参数")
void testInvalidParameters() throws Exception {
    // 测试代码
}
```

2. **添加性能测试**
```java
@Test
@DisplayName("测试接口性能")
void testPerformance() throws Exception {
    // 性能测试代码
}
```

3. **添加集成测试**
```java
@SpringBootTest(webEnvironment = WebEnvironment.RANDOM_PORT)
class IntegrationTest {
    // 完整集成测试
}
```

## 常见问题

### Q: 测试失败怎么办？
A: 检查以下几点：
1. 确保所有依赖已安装：`mvn clean install`
2. 检查 Mock 对象的返回值是否正确
3. 查看测试日志：`target/surefire-reports/`

### Q: 如何调试测试？
A: 
1. 在 IDE 中直接运行测试类
2. 使用 `.andDo(print())` 打印请求响应
3. 设置断点调试

### Q: 测试数据如何准备？
A: 
1. 在 `@BeforeEach` 方法中准备测试数据
2. 使用 Mockito 的 `when().thenReturn()` 模拟返回值
3. 可以创建测试数据工厂类

## 最佳实践

1. **测试命名**：使用清晰的测试方法名，描述测试场景
2. **测试隔离**：每个测试独立，不依赖其他测试
3. **Mock 使用**：合理使用 Mock，避免过度 Mock
4. **断言完整**：验证状态码、响应结构、业务数据
5. **异常测试**：测试异常场景和边界条件

## 持续集成

可以将测试集成到 CI/CD 流程：

```yaml
# .github/workflows/test.yml
name: Run Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Set up JDK 17
        uses: actions/setup-java@v2
        with:
          java-version: '17'
      - name: Run tests
        run: cd api && mvn test
```

## 联系方式

如有问题，请联系开发团队或提交 Issue。
