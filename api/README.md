# AI 健身小程序 - 后端服务

## 📋 项目简介

AI 健身小程序后端服务，基于 Spring Boot 3.x + PostgreSQL 构建，提供用户管理、训练计划、打卡记录、AI 聊天等核心功能。

## 🛠 技术栈

- **核心框架**: Spring Boot 3.2.0
- **Java 版本**: Java 17 LTS
- **数据库**: PostgreSQL 14+
- **ORM 框架**: MyBatis-Plus 3.5.5
- **缓存**: Redis 7.x
- **安全认证**: Spring Security + JWT
- **API 文档**: Knife4j 4.4.0 (Swagger)
- **工具类**: Hutool 5.8.24

## 📁 项目结构

```
api/
├── src/main/java/com/fitness/
│   ├── AiFitnessApplication.java    # 启动类
│   ├── common/                      # 公共类
│   │   ├── Result.java              # 统一返回结果
│   │   ├── ResultCode.java          # 返回码枚举
│   │   ├── Constants.java           # 常量类
│   │   └── PageResult.java          # 分页结果
│   ├── config/                      # 配置类
│   │   ├── SecurityConfig.java      # 安全配置
│   │   ├── MyBatisPlusConfig.java   # MyBatis-Plus 配置
│   │   ├── WebMvcConfig.java        # Web MVC 配置
│   │   └── Knife4jConfig.java       # Swagger 配置
│   ├── controller/                  # 控制器层
│   │   ├── AuthController.java      # 认证接口
│   │   ├── UserController.java      # 用户接口
│   │   ├── PlanController.java      # 训练计划接口
│   │   ├── CheckinController.java   # 打卡接口
│   │   ├── ExerciseController.java  # 动作库接口
│   │   └── ChatController.java      # AI 聊天接口
│   ├── service/                     # 服务层
│   │   ├── IUserService.java
│   │   ├── IPlanService.java
│   │   ├── ICheckinService.java
│   │   ├── IExerciseService.java
│   │   └── IAiService.java
│   ├── mapper/                      # MyBatis Mapper
│   ├── entity/                      # 实体类
│   ├── dto/                         # 数据传输对象
│   ├── vo/                          # 视图对象
│   ├── exception/                   # 异常处理
│   ├── security/                    # 安全相关
│   └── util/                        # 工具类
└── src/main/resources/
    ├── application.yml              # 主配置文件
    ├── application-dev.yml          # 开发环境配置
    ├── application-prod.yml         # 生产环境配置
    └── mapper/                      # MyBatis XML 映射文件
```

## 🚀 快速开始

### 1. 环境要求

- JDK 17+
- Maven 3.8+
- PostgreSQL 14+
- Redis 7.x

### 2. 数据库初始化

```bash
# 创建数据库
createdb ai_fitness

# 执行初始化脚本
psql -U postgres -d ai_fitness -f ../doc/create-database.sql
```

### 3. 配置文件

修改 `src/main/resources/application-dev.yml` 中的数据库和 Redis 配置：

```yaml
spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/ai_fitness
    username: postgres
    password: your_password
  
  data:
    redis:
      host: localhost
      port: 6379
```

### 4. 启动项目

```bash
# 使用 Maven 启动
mvn spring-boot:run

# 或者先编译再运行
mvn clean package
java -jar target/ai-fitness-backend-1.0.0.jar
```

### 5. 访问 API 文档

启动成功后，访问：http://localhost:8003/doc.html

## 📚 API 接口

### 认证接口

- `POST /api/auth/wx-login` - 微信小程序登录
- `POST /api/auth/refresh-token` - 刷新 Token

### 用户接口

- `GET /api/users/me` - 获取用户信息
- `PUT /api/users/me` - 更新用户信息

### 训练计划接口

- `POST /api/plans` - 创建训练计划
- `POST /api/plans/generate` - AI 生成训练计划
- `GET /api/plans` - 获取训练计划列表
- `GET /api/plans/{planId}` - 获取训练计划详情
- `PUT /api/plans/{planId}` - 更新训练计划
- `DELETE /api/plans/{planId}` - 删除训练计划
- `POST /api/plans/{planId}/start` - 开始训练计划
- `POST /api/plans/{planId}/complete` - 完成训练计划

### 打卡接口

- `POST /api/checkins` - 创建打卡记录
- `GET /api/checkins` - 获取打卡记录列表
- `GET /api/checkins/{checkinId}` - 获取打卡记录详情
- `GET /api/checkins/today` - 获取今日打卡状态
- `GET /api/checkins/stats` - 获取打卡统计

### 动作库接口

- `GET /api/exercises` - 获取动作列表
- `GET /api/exercises/{exerciseId}` - 获取动作详情
- `GET /api/exercises/search` - 搜索动作

### AI 聊天接口

- `POST /api/chat` - AI 聊天
- `POST /api/chat/stream` - AI 流式聊天（SSE）

## 🔐 认证方式

所有需要认证的接口都需要在请求头中携带 JWT Token：

```
Authorization: Bearer <your_jwt_token>
```

## 📝 开发规范

### 代码规范

- 使用 Lombok 简化代码
- 统一使用 Result 封装返回结果
- 异常统一由 GlobalExceptionHandler 处理
- 使用 @CurrentUser 注解获取当前登录用户

### 命名规范

- 实体类：对应数据库表，使用 @TableName 注解
- DTO：数据传输对象，分为 request 和 response
- VO：视图对象，用于返回给前端
- Service：业务逻辑层，接口以 I 开头
- Controller：控制器层，使用 RESTful 风格

## 🔧 待实现功能

以下服务实现类需要根据具体业务逻辑补充：

- [ ] UserServiceImpl - 用户服务实现
- [ ] PlanServiceImpl - 训练计划服务实现
- [ ] CheckinServiceImpl - 打卡服务实现
- [ ] ExerciseServiceImpl - 动作库服务实现
- [ ] AiServiceImpl - AI 服务实现

## 📦 部署

### Docker 部署

```bash
# 构建镜像
docker build -t ai-fitness-backend:1.0.0 .

# 运行容器
docker run -d \
  -p 8003:8003 \
  -e SPRING_PROFILES_ACTIVE=prod \
  -e DB_HOST=your_db_host \
  -e DB_PASSWORD=your_db_password \
  --name ai-fitness-backend \
  ai-fitness-backend:1.0.0
```

### 传统部署

```bash
# 打包
mvn clean package -DskipTests

# 运行
java -jar -Dspring.profiles.active=prod target/ai-fitness-backend-1.0.0.jar
```

## 📄 许可证

Apache License 2.0

## 👥 贡献者

AI Fitness Team

## 📧 联系方式

- Email: support@aifitness.com
- 文档: 查看 `../doc/` 目录下的设计文档