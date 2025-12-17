# AI 健身微信小程序 - 数据库设计文档

> 数据库：MySQL 8.0+  
> 版本：V1 (MVP)  
> 更新时间：2025-12-17

---

## 目录

1. [数据库概述](#1-数据库概述)
2. [表设计](#2-表设计)
3. [索引设计](#3-索引设计)
4. [数据字典](#4-数据字典)
5. [SQL 建表语句](#5-sql-建表语句)

---

## 1. 数据库概述

### 1.1 数据库命名

- **数据库名称**：`ai_fitness`
- **字符集**：`utf8mb4`
- **排序规则**：`utf8mb4_unicode_ci`

### 1.2 表命名规范

- 使用小写字母和下划线
- 表名使用复数形式（如 users, plans）
- 关联表使用两个表名组合（如 user_plans）

### 1.3 字段命名规范

- 主键统一使用 `id`
- 创建时间：`created_at`
- 更新时间：`updated_at`
- 删除时间：`deleted_at`（软删除）
- 布尔类型：`is_xxx`

---

## 2. 表设计

### 2.1 用户表（users）

存储用户基本信息和身体档案。

| 字段名 | 类型 | 长度 | 允许NULL | 默认值 | 说明 |
|--------|------|------|----------|--------|------|
| id | BIGINT | - | NO | AUTO_INCREMENT | 主键 |
| openid | VARCHAR | 64 | NO | - | 微信 openid（唯一） |
| unionid | VARCHAR | 64 | YES | NULL | 微信 unionid |
| nickname | VARCHAR | 50 | YES | NULL | 昵称 |
| avatar | VARCHAR | 255 | YES | NULL | 头像 URL |
| gender | TINYINT | - | YES | NULL | 性别：1-男，2-女 |
| age | TINYINT | - | YES | NULL | 年龄 |
| height | DECIMAL | 5,2 | YES | NULL | 身高（cm） |
| weight | DECIMAL | 5,2 | YES | NULL | 体重（kg） |
| phone | VARCHAR | 20 | YES | NULL | 手机号 |
| status | TINYINT | - | NO | 1 | 状态：1-正常，0-禁用 |
| created_at | DATETIME | - | NO | CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME | - | NO | CURRENT_TIMESTAMP ON UPDATE | 更新时间 |
| deleted_at | DATETIME | - | YES | NULL | 删除时间（软删除） |

**索引**：
- PRIMARY KEY (`id`)
- UNIQUE KEY `uk_openid` (`openid`)
- KEY `idx_created_at` (`created_at`)

---

### 2.2 训练计划表（training_plans）

存储用户的训练计划。

| 字段名 | 类型 | 长度 | 允许NULL | 默认值 | 说明 |
|--------|------|------|----------|--------|------|
| id | BIGINT | - | NO | AUTO_INCREMENT | 主键 |
| user_id | BIGINT | - | NO | - | 用户 ID |
| name | VARCHAR | 100 | NO | - | 计划名称 |
| description | TEXT | - | YES | NULL | 计划描述 |
| target_muscle | VARCHAR | 255 | YES | NULL | 目标肌群（JSON 数组） |
| difficulty | VARCHAR | 20 | NO | 'beginner' | 难度：beginner/intermediate/advanced |
| is_ai_generated | TINYINT | - | NO | 0 | 是否 AI 生成：1-是，0-否 |
| ai_prompt | TEXT | - | YES | NULL | AI 生成时的 Prompt |
| status | TINYINT | - | NO | 1 | 状态：1-启用，0-禁用 |
| created_at | DATETIME | - | NO | CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME | - | NO | CURRENT_TIMESTAMP ON UPDATE | 更新时间 |
| deleted_at | DATETIME | - | YES | NULL | 删除时间 |

**索引**：
- PRIMARY KEY (`id`)
- KEY `idx_user_id` (`user_id`)
- KEY `idx_created_at` (`created_at`)

---

### 2.3 训练动作表（exercises）

存储训练计划中的具体动作。

| 字段名 | 类型 | 长度 | 允许NULL | 默认值 | 说明 |
|--------|------|------|----------|--------|------|
| id | BIGINT | - | NO | AUTO_INCREMENT | 主键 |
| plan_id | BIGINT | - | NO | - | 训练计划 ID |
| name | VARCHAR | 100 | NO | - | 动作名称 |
| target_muscle | VARCHAR | 50 | YES | NULL | 目标肌群 |
| sets | INT | - | NO | 3 | 组数 |
| reps | VARCHAR | 20 | NO | '10' | 次数（如 "8-12" 或 "10"） |
| weight | DECIMAL | 6,2 | YES | NULL | 建议重量（kg） |
| rest_time | INT | - | NO | 60 | 组间休息时间（秒） |
| video_url | VARCHAR | 255 | YES | NULL | 教学视频 URL |
| sort_order | INT | - | NO | 0 | 排序序号 |
| created_at | DATETIME | - | NO | CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME | - | NO | CURRENT_TIMESTAMP ON UPDATE | 更新时间 |

**索引**：
- PRIMARY KEY (`id`)
- KEY `idx_plan_id` (`plan_id`)
- KEY `idx_sort_order` (`sort_order`)

---

### 2.4 训练打卡记录表（checkin_records）

存储用户的训练打卡记录。

| 字段名 | 类型 | 长度 | 允许NULL | 默认值 | 说明 |
|--------|------|------|----------|--------|------|
| id | BIGINT | - | NO | AUTO_INCREMENT | 主键 |
| user_id | BIGINT | - | NO | - | 用户 ID |
| plan_id | BIGINT | - | NO | - | 训练计划 ID |
| session_id | VARCHAR | 64 | NO | - | 训练会话 ID（唯一） |
| start_time | DATETIME | - | NO | - | 开始时间 |
| end_time | DATETIME | - | YES | NULL | 结束时间 |
| total_duration | INT | - | YES | NULL | 总时长（秒） |
| status | TINYINT | - | NO | 1 | 状态：1-进行中，2-已完成，3-已放弃 |
| created_at | DATETIME | - | NO | CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME | - | NO | CURRENT_TIMESTAMP ON UPDATE | 更新时间 |

**索引**：
- PRIMARY KEY (`id`)
- UNIQUE KEY `uk_session_id` (`session_id`)
- KEY `idx_user_id` (`user_id`)
- KEY `idx_plan_id` (`plan_id`)
- KEY `idx_start_time` (`start_time`)

---

### 2.5 训练组数记录表（checkin_sets）

存储每组训练的详细数据。

| 字段名 | 类型 | 长度 | 允许NULL | 默认值 | 说明 |
|--------|------|------|----------|--------|------|
| id | BIGINT | - | NO | AUTO_INCREMENT | 主键 |
| checkin_id | BIGINT | - | NO | - | 打卡记录 ID |
| exercise_id | BIGINT | - | NO | - | 动作 ID |
| set_number | INT | - | NO | - | 第几组 |
| reps | INT | - | NO | - | 实际完成次数 |
| weight | DECIMAL | 6,2 | YES | NULL | 实际重量（kg） |
| completed | TINYINT | - | NO | 1 | 是否完成：1-是，0-否 |
| created_at | DATETIME | - | NO | CURRENT_TIMESTAMP | 创建时间 |

**索引**：
- PRIMARY KEY (`id`)
- KEY `idx_checkin_id` (`checkin_id`)
- KEY `idx_exercise_id` (`exercise_id`)

---

### 2.6 AI 聊天记录表（chat_messages）

存储用户与 AI 教练的聊天记录。

| 字段名 | 类型 | 长度 | 允许NULL | 默认值 | 说明 |
|--------|------|------|----------|--------|------|
| id | BIGINT | - | NO | AUTO_INCREMENT | 主键 |
| user_id | BIGINT | - | NO | - | 用户 ID |
| role | VARCHAR | 20 | NO | - | 角色：user/assistant |
| content | TEXT | - | NO | - | 消息内容 |
| context_ids | TEXT | - | YES | NULL | 上下文消息 ID（JSON 数组） |
| tokens | INT | - | YES | NULL | Token 消耗数 |
| model | VARCHAR | 50 | YES | NULL | 使用的模型 |
| created_at | DATETIME | - | NO | CURRENT_TIMESTAMP | 创建时间 |

**索引**：
- PRIMARY KEY (`id`)
- KEY `idx_user_id` (`user_id`)
- KEY `idx_created_at` (`created_at`)

---

### 2.7 系统配置表（system_configs）

存储系统配置信息。

| 字段名 | 类型 | 长度 | 允许NULL | 默认值 | 说明 |
|--------|------|------|----------|--------|------|
| id | BIGINT | - | NO | AUTO_INCREMENT | 主键 |
| config_key | VARCHAR | 100 | NO | - | 配置键（唯一） |
| config_value | TEXT | - | YES | NULL | 配置值 |
| description | VARCHAR | 255 | YES | NULL | 配置描述 |
| created_at | DATETIME | - | NO | CURRENT_TIMESTAMP | 创建时间 |
| updated_at | DATETIME | - | NO | CURRENT_TIMESTAMP ON UPDATE | 更新时间 |

**索引**：
- PRIMARY KEY (`id`)
- UNIQUE KEY `uk_config_key` (`config_key`)

---

## 3. 索引设计

### 3.1 主键索引

所有表都使用 `id` 作为主键，采用 `BIGINT AUTO_INCREMENT`。

### 3.2 唯一索引

- `users.openid`：保证微信用户唯一性
- `checkin_records.session_id`：保证训练会话唯一性
- `system_configs.config_key`：保证配置键唯一性

### 3.3 普通索引

- 外键字段：`user_id`, `plan_id`, `exercise_id`, `checkin_id`
- 时间字段：`created_at`, `start_time`
- 排序字段：`sort_order`

### 3.4 索引优化建议

1. **避免过多索引**：每个表索引不超过 5 个
2. **联合索引**：高频查询条件可建立联合索引
3. **定期分析**：使用 `ANALYZE TABLE` 更新索引统计信息

---

## 4. 数据字典

### 4.1 性别枚举

| 值 | 说明 |
|----|------|
| 1 | 男 |
| 2 | 女 |

### 4.2 难度枚举

| 值 | 说明 |
|----|------|
| beginner | 新手 |
| intermediate | 中级 |
| advanced | 高级 |

### 4.3 训练状态枚举

| 值 | 说明 |
|----|------|
| 1 | 进行中 |
| 2 | 已完成 |
| 3 | 已放弃 |

### 4.4 聊天角色枚举

| 值 | 说明 |
|----|------|
| user | 用户 |
| assistant | AI 助手 |

---

## 5. SQL 建表语句

### 5.1 创建数据库

```sql
CREATE DATABASE IF NOT EXISTS `ai_fitness` 
DEFAULT CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `ai_fitness`;
```

### 5.2 用户表

```sql
CREATE TABLE `users` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `openid` VARCHAR(64) NOT NULL COMMENT '微信 openid',
  `unionid` VARCHAR(64) DEFAULT NULL COMMENT '微信 unionid',
  `nickname` VARCHAR(50) DEFAULT NULL COMMENT '昵称',
  `avatar` VARCHAR(255) DEFAULT NULL COMMENT '头像 URL',
  `gender` TINYINT DEFAULT NULL COMMENT '性别：1-男，2-女',
  `age` TINYINT DEFAULT NULL COMMENT '年龄',
  `height` DECIMAL(5,2) DEFAULT NULL COMMENT '身高（cm）',
  `weight` DECIMAL(5,2) DEFAULT NULL COMMENT '体重（kg）',
  `phone` VARCHAR(20) DEFAULT NULL COMMENT '手机号',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1-正常，0-禁用',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '删除时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_openid` (`openid`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';
```

### 5.3 训练计划表

```sql
CREATE TABLE `training_plans` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` BIGINT NOT NULL COMMENT '用户 ID',
  `name` VARCHAR(100) NOT NULL COMMENT '计划名称',
  `description` TEXT COMMENT '计划描述',
  `target_muscle` VARCHAR(255) DEFAULT NULL COMMENT '目标肌群（JSON 数组）',
  `difficulty` VARCHAR(20) NOT NULL DEFAULT 'beginner' COMMENT '难度',
  `is_ai_generated` TINYINT NOT NULL DEFAULT 0 COMMENT '是否 AI 生成',
  `ai_prompt` TEXT COMMENT 'AI 生成时的 Prompt',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1-启用，0-禁用',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` DATETIME DEFAULT NULL COMMENT '删除时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='训练计划表';
```

### 5.4 训练动作表

```sql
CREATE TABLE `exercises` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `plan_id` BIGINT NOT NULL COMMENT '训练计划 ID',
  `name` VARCHAR(100) NOT NULL COMMENT '动作名称',
  `target_muscle` VARCHAR(50) DEFAULT NULL COMMENT '目标肌群',
  `sets` INT NOT NULL DEFAULT 3 COMMENT '组数',
  `reps` VARCHAR(20) NOT NULL DEFAULT '10' COMMENT '次数',
  `weight` DECIMAL(6,2) DEFAULT NULL COMMENT '建议重量（kg）',
  `rest_time` INT NOT NULL DEFAULT 60 COMMENT '组间休息时间（秒）',
  `video_url` VARCHAR(255) DEFAULT NULL COMMENT '教学视频 URL',
  `sort_order` INT NOT NULL DEFAULT 0 COMMENT '排序序号',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_plan_id` (`plan_id`),
  KEY `idx_sort_order` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='训练动作表';
```

### 5.5 训练打卡记录表

```sql
CREATE TABLE `checkin_records` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` BIGINT NOT NULL COMMENT '用户 ID',
  `plan_id` BIGINT NOT NULL COMMENT '训练计划 ID',
  `session_id` VARCHAR(64) NOT NULL COMMENT '训练会话 ID',
  `start_time` DATETIME NOT NULL COMMENT '开始时间',
  `end_time` DATETIME DEFAULT NULL COMMENT '结束时间',
  `total_duration` INT DEFAULT NULL COMMENT '总时长（秒）',
  `status` TINYINT NOT NULL DEFAULT 1 COMMENT '状态：1-进行中，2-已完成，3-已放弃',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_session_id` (`session_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_plan_id` (`plan_id`),
  KEY `idx_start_time` (`start_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='训练打卡记录表';
```

### 5.6 训练组数记录表

```sql
CREATE TABLE `checkin_sets` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `checkin_id` BIGINT NOT NULL COMMENT '打卡记录 ID',
  `exercise_id` BIGINT NOT NULL COMMENT '动作 ID',
  `set_number` INT NOT NULL COMMENT '第几组',
  `reps` INT NOT NULL COMMENT '实际完成次数',
  `weight` DECIMAL(6,2) DEFAULT NULL COMMENT '实际重量（kg）',
  `completed` TINYINT NOT NULL DEFAULT 1 COMMENT '是否完成',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_checkin_id` (`checkin_id`),
  KEY `idx_exercise_id` (`exercise_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='训练组数记录表';
```

### 5.7 AI 聊天记录表

```sql
CREATE TABLE `chat_messages` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` BIGINT NOT NULL COMMENT '用户 ID',
  `role` VARCHAR(20) NOT NULL COMMENT '角色：user/assistant',
  `content` TEXT NOT NULL COMMENT '消息内容',
  `context_ids` TEXT COMMENT '上下文消息 ID（JSON 数组）',
  `tokens` INT DEFAULT NULL COMMENT 'Token 消耗数',
  `model` VARCHAR(50) DEFAULT NULL COMMENT '使用的模型',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='AI 聊天记录表';
```

### 5.8 系统配置表

```sql
CREATE TABLE `system_configs` (
  `id` BIGINT NOT NULL AUTO_INCREMENT COMMENT '主键',
  `config_key` VARCHAR(100) NOT NULL COMMENT '配置键',
  `config_value` TEXT COMMENT '配置值',
  `description` VARCHAR(255) DEFAULT NULL COMMENT '配置描述',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_config_key` (`config_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统配置表';
```

---

## 6. 数据库优化建议

### 6.1 分表策略

当数据量增长到一定规模时，考虑以下分表策略：

1. **chat_messages**：按月分表（如 `chat_messages_202501`）
2. **checkin_records**：按年分表（如 `checkin_records_2025`）
3. **checkin_sets**：按年分表（如 `checkin_sets_2025`）

### 6.2 读写分离

- 主库：处理写操作
- 从库：处理读操作
- 使用 MySQL 主从复制

### 6.3 缓存策略

- 用户信息：Redis 缓存，TTL 30 分钟
- 训练计划：Redis 缓存，TTL 1 小时
- 系统配置：Redis 缓存，永久有效

### 6.4 备份策略

- 全量备份：每天凌晨 2:00
- 增量备份：每 6 小时一次
- 保留周期：30 天

---

## 7. ER 图

```
┌─────────────┐
│    users    │
└──────┬──────┘
       │
       │ 1:N
       │
┌──────▼──────────┐
│ training_plans  │
└──────┬──────────┘
       │
       │ 1:N
       │
┌──────▼──────┐
│  exercises  │
└─────────────┘

┌─────────────┐
│    users    │
└──────┬──────┘
       │
       │ 1:N
       │
┌──────▼────────────┐
│ checkin_records   │
└──────┬────────────┘
       │
       │ 1:N
       │
┌──────▼──────────┐
│  checkin_sets   │
└─────────────────┘

┌─────────────┐
│    users    │
└──────┬──────┘
       │
       │ 1:N
       │
┌──────▼──────────┐
│ chat_messages   │
└─────────────────┘
```

---

**文档版本**：V1.0  
**最后更新**：2025-12-17  
**维护者**：后端团队
