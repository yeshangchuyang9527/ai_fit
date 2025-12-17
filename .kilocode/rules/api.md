# API & Backend Rules (api.md)

## 1. 技术栈限定
- Java 17
- Spring Boot
- Spring Security + JWT
- PostgreSQL
- Redis（缓存 / 限流）
- OpenAI API（后端调用）

禁止：
- Controller 直接操作数据库
- 在 Controller 中拼 Prompt
- 在 Service 中返回未定义结构的数据

## 2. 分层架构（强制）
Controller
↓
Application Service
↓
Domain Service
↓
Repository

markdown
复制代码

- Controller：参数校验 + 返回结果
- Service：业务逻辑
- Domain：核心业务规则
- Repository：数据访问

## 3. API 设计规范
- REST 风格
- 返回统一结构：
{
"code": 0,
"message": "success",
"data": {}
}

markdown
复制代码
- 错误码必须可枚举、可追踪

## 4. AI 模块设计规则
- AI 必须是独立模块（ai-service）
- Prompt 使用模板管理
- Prompt 输入必须结构化（DTO）
- AI 输出必须：
  - JSON 可解析
  - 有兜底校验

禁止：
- 将用户原始输入直接传给模型
- 相信模型一定返回正确格式

## 5. Mock 与真实 AI 切换
- 必须支持：
  - mock 实现
  - real 实现
- 通过配置切换（profile / config）
- Mock 返回结构必须与真实一致

## 6. 安全与稳定
- 所有 AI 接口必须限流
- 所有用户输入必须校验
- AI 调用必须有：
  - 超时
  - 重试
  - 失败降级

## 7. 日志与可观测性
- 记录：
  - AI 请求耗时
  - Prompt 模板 ID
  - 模型名称
- 不记录敏感信息（token / key）

## 8. 可扩展性要求
- 允许未来接入：
  - 不同模型（OpenAI / 国内模型）
  - RAG（pgvector）
- 不允许模型逻辑写死在业务代码中

> 后端是 AI 能力的“安全边界与大脑”，必须稳定、可控。