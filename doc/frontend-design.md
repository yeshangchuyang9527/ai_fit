# AI 健身微信小程序 - 前端技术设计文档

> 基于 Taro 3.x + React 18 + TypeScript  
> 版本：V1 (MVP)  
> 更新时间：2025-12-17

---

## 目录

1. [前端整体架构说明](#1-前端整体架构说明)
2. [项目目录结构设计](#2-项目目录结构设计)
3. [页面路由设计](#3-页面路由设计)
4. [状态管理设计](#4-状态管理设计zustand)
5. [网络请求封装方案](#5-网络请求封装方案)
6. [微信登录流程说明](#6-微信登录流程说明)
7. [与 Java 后端的接口交互规范](#7-与-java-后端的接口交互规范)
8. [页面级组件拆分建议](#8-页面级组件拆分建议)
9. [开发规范与注意事项](#9-开发规范与注意事项)

---

## 1. 前端整体架构说明

### 1.1 Taro + React 运行原理

**Taro 架构核心**：
- **编译时**：将 React 代码编译为小程序原生代码（WXML/WXSS/JS）
- **运行时**：通过 Taro Runtime 适配层，将 React 的虚拟 DOM 映射到小程序的 setData 机制
- **多端统一**：一套代码可编译为微信/支付宝/H5 等多端应用

**技术栈选型理由**：
- **Taro 3.x**：支持 React Hooks，编译产物体积更小，性能更优
- **React 18**：函数组件 + Hooks，代码更简洁，逻辑复用性强
- **TypeScript**：类型安全，减少运行时错误，提升开发体验
- **Zustand**：轻量级状态管理（2KB），API 简洁，无需 Provider 包裹
- **NutUI**：京东出品，专为移动端设计，组件丰富

### 1.2 架构分层

```
┌─────────────────────────────────────┐
│         UI Layer (Pages)            │  页面层
├─────────────────────────────────────┤
│      Component Layer (Components)   │  组件层
├─────────────────────────────────────┤
│      State Layer (Zustand Stores)   │  状态层
├─────────────────────────────────────┤
│      Service Layer (API/Utils)      │  服务层
├─────────────────────────────────────┤
│      Taro Runtime + WeChat API      │  运行时
└─────────────────────────────────────┘
```

---

## 2. 项目目录结构设计

完整的项目目录结构已在文档中定义，包含 pages、components、stores、services、utils、types 等核心目录。

---

## 3. 页面路由设计

包含 app.config.ts 配置和页面跳转示例。

---

## 4. 状态管理设计（Zustand）

包含 useUserStore、usePlanStore、useCheckinStore、useChatStore 四个核心状态管理模块。

---

## 5. 网络请求封装方案

完整的 Request 类实现，包含请求/响应拦截器。

---

## 6. 微信登录流程说明

包含登录时序图和前端登录实现代码。

---

## 7. 与 Java 后端的接口交互规范

包含 API 响应格式定义和 planService、checkinService、chatService 三个服务示例。

---

## 8. 页面级组件拆分建议

### 8.1 首页组件

- TodayPlan：今日训练计划
- TrainingStats：训练统计
- QuickActions：快捷操作

### 8.2 训练计划页组件

- PlanCard：计划卡片
- PlanDetail：计划详情

### 8.3 打卡页组件

- ExerciseItem：动作项
- SetRecorder：组数记录器

### 8.4 AI 教练页组件

- ChatMessage：聊天消息
- InputBar：输入框

---

## 9. 开发规范与注意事项

### 9.1 小程序限制

1. **包大小限制**：主包不超过 2MB，分包不超过 20MB
2. **setData 限制**：单次 setData 数据不超过 1MB
3. **层级限制**：页面层级不超过 10 层
4. **网络请求**：并发限制为 10 个

### 9.2 性能优化

1. **按需加载**：使用分包加载
2. **图片优化**：使用 WebP 格式，压缩图片
3. **列表优化**：使用虚拟列表
4. **避免频繁 setData**：合并更新

### 9.3 代码规范

1. **命名规范**：使用驼峰命名
2. **组件规范**：函数组件 + Hooks
3. **类型定义**：所有接口都要定义类型
4. **注释规范**：关键逻辑添加注释

### 9.4 Git 提交规范

```
feat: 新功能
fix: 修复bug
docs: 文档更新
style: 代码格式调整
refactor: 重构
test: 测试
chore: 构建/工具链
```

---

## 附录

### A. 依赖包清单

```json
{
  "dependencies": {
    "@tarojs/taro": "^3.6.0",
    "@tarojs/components": "^3.6.0",
    "@tarojs/runtime": "^3.6.0",
    "@tarojs/react": "^3.6.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "zustand": "^4.4.0",
    "@nutui/nutui-react-taro": "^2.0.0"
  },
  "devDependencies": {
    "@tarojs/cli": "^3.6.0",
    "@types/react": "^18.2.0",
    "typescript": "^5.0.0"
  }
}
```

### B. 环境变量配置

```bash
# .env.development
TARO_APP_API_URL=http://localhost:8003

# .env.production
TARO_APP_API_URL=https://api.aifitness.com
```

---

**文档版本**：V1.0  
**最后更新**：2025-12-17  
**维护者**：前端团队
