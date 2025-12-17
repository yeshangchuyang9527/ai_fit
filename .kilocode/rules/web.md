# Web Rules (web.md)

## 1. 技术栈限定
- 框架：Taro 3.x + React 18
- 语言：TypeScript
- 状态管理：Zustand
- UI：NutUI / Taro UI
- 图表：ECharts 小程序版

禁止：
- 直接操作 DOM
- 使用浏览器专属 API（window / document）
- 引入不支持小程序的 React 库

## 2. 项目结构规范
- 页面（pages）只负责展示与交互
- 业务逻辑必须抽到 hooks / services
- 网络请求统一封装，不允许页面直接写请求

推荐结构：
src/
├── pages/
├── components/
├── hooks/
├── stores/
├── services/
├── utils/
└── types/

markdown
复制代码

## 3. 状态管理规则
- Zustand Store 必须按领域拆分
  - userStore
  - trainingStore
  - aiChatStore
- 不允许一个 Store 管理所有状态
- Store 中不允许出现 UI 逻辑

## 4. 请求与鉴权
- 所有请求必须经过统一 request 封装
- 自动注入 token
- 统一处理：
  - 登录失效
  - 网络错误
  - 后端错误码

## 5. React 编码规范
- 只使用函数组件
- 必须使用 Hooks
- 禁止在 render 中写复杂逻辑
- useEffect 必须有清晰依赖说明

## 6. AI 相关页面规则
- AI 聊天必须支持：
  - loading 状态
  - 错误提示
  - 历史上下文
- 不在前端拼接 Prompt
- 前端只传结构化参数

## 7. 性能与体验
- 控制页面状态粒度，避免无效渲染
- 列表必须考虑虚拟化（如后期）
- 明确区分「加载中 / 空数据 / 错误态」

> Web 层只负责“表达与交互”，不负责业务决策。