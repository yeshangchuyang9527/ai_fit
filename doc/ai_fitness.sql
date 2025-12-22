/*
 Navicat Premium Dump SQL

 Source Server         : localhost
 Source Server Type    : MySQL
 Source Server Version : 90300 (9.3.0)
 Source Host           : localhost:3306
 Source Schema         : ai_fitness

 Target Server Type    : MySQL
 Target Server Version : 90300 (9.3.0)
 File Encoding         : 65001

 Date: 22/12/2025 12:27:25
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for fit_chat_messages
-- ----------------------------
DROP TABLE IF EXISTS `fit_chat_messages`;
CREATE TABLE `fit_chat_messages` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 users.id）',
  `role` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '角色：user/assistant',
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '消息内容',
  `context_ids` text COLLATE utf8mb4_unicode_ci COMMENT '上下文消息 ID（JSON 数组）',
  `tokens` int DEFAULT NULL COMMENT 'Token 消耗数',
  `model` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '使用的模型',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='AI 聊天记录表';

-- ----------------------------
-- Records of fit_chat_messages
-- ----------------------------
BEGIN;
COMMIT;

-- ----------------------------
-- Table structure for fit_checkin_records
-- ----------------------------
DROP TABLE IF EXISTS `fit_checkin_records`;
CREATE TABLE `fit_checkin_records` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 users.id）',
  `plan_id` bigint NOT NULL COMMENT '训练计划 ID（逻辑外键，关联 training_plans.id）',
  `session_id` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '训练会话 ID（唯一）',
  `start_time` datetime NOT NULL COMMENT '开始时间',
  `end_time` datetime DEFAULT NULL COMMENT '结束时间',
  `total_duration` int DEFAULT NULL COMMENT '总时长（秒）',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态：1-进行中，2-已完成，3-已放弃',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_session_id` (`session_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_plan_id` (`plan_id`),
  KEY `idx_start_time` (`start_time`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='训练打卡记录表';

-- ----------------------------
-- Records of fit_checkin_records
-- ----------------------------
BEGIN;
COMMIT;

-- ----------------------------
-- Table structure for fit_checkin_sets
-- ----------------------------
DROP TABLE IF EXISTS `fit_checkin_sets`;
CREATE TABLE `fit_checkin_sets` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `checkin_id` bigint NOT NULL COMMENT '打卡记录 ID（逻辑外键，关联 checkin_records.id）',
  `exercise_id` bigint NOT NULL COMMENT '动作 ID（逻辑外键，关联 exercises.id）',
  `set_number` int NOT NULL COMMENT '第几组',
  `reps` int NOT NULL COMMENT '实际完成次数',
  `weight` decimal(6,2) DEFAULT NULL COMMENT '实际重量（kg）',
  `completed` tinyint NOT NULL DEFAULT '1' COMMENT '是否完成：1-是，0-否',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_checkin_id` (`checkin_id`),
  KEY `idx_exercise_id` (`exercise_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='训练组数记录表';

-- ----------------------------
-- Records of fit_checkin_sets
-- ----------------------------
BEGIN;
COMMIT;

-- ----------------------------
-- Table structure for fit_exercises
-- ----------------------------
DROP TABLE IF EXISTS `fit_exercises`;
CREATE TABLE `fit_exercises` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `plan_id` bigint NOT NULL COMMENT '训练计划 ID（逻辑外键，关联 training_plans.id）',
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '动作名称',
  `target_muscle` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '目标肌群',
  `sets` int NOT NULL DEFAULT '3' COMMENT '组数',
  `reps` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT '10' COMMENT '次数（如 "8-12" 或 "10"）',
  `weight` decimal(6,2) DEFAULT NULL COMMENT '建议重量（kg）',
  `rest_time` int NOT NULL DEFAULT '60' COMMENT '组间休息时间（秒）',
  `video_url` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '教学视频 URL',
  `sort_order` int NOT NULL DEFAULT '0' COMMENT '排序序号',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_plan_id` (`plan_id`),
  KEY `idx_sort_order` (`sort_order`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='训练动作表';

-- ----------------------------
-- Records of fit_exercises
-- ----------------------------
BEGIN;
COMMIT;

-- ----------------------------
-- Table structure for fit_system_configs
-- ----------------------------
DROP TABLE IF EXISTS `fit_system_configs`;
CREATE TABLE `fit_system_configs` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `config_key` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '配置键',
  `config_value` text COLLATE utf8mb4_unicode_ci COMMENT '配置值',
  `description` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '配置描述',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_config_key` (`config_key`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='系统配置表';

-- ----------------------------
-- Records of fit_system_configs
-- ----------------------------
BEGIN;
INSERT INTO `fit_system_configs` (`id`, `config_key`, `config_value`, `description`, `created_at`, `updated_at`) VALUES (1, 'ai_model', 'gpt-4', 'AI 模型名称', '2025-12-17 10:38:17', '2025-12-17 10:38:17');
INSERT INTO `fit_system_configs` (`id`, `config_key`, `config_value`, `description`, `created_at`, `updated_at`) VALUES (2, 'ai_temperature', '0.7', 'AI 温度参数', '2025-12-17 10:38:17', '2025-12-17 10:38:17');
INSERT INTO `fit_system_configs` (`id`, `config_key`, `config_value`, `description`, `created_at`, `updated_at`) VALUES (3, 'max_chat_history', '20', '最大聊天历史记录数', '2025-12-17 10:38:17', '2025-12-17 10:38:17');
INSERT INTO `fit_system_configs` (`id`, `config_key`, `config_value`, `description`, `created_at`, `updated_at`) VALUES (4, 'session_timeout', '3600', '会话超时时间（秒）', '2025-12-17 10:38:17', '2025-12-17 10:38:17');
INSERT INTO `fit_system_configs` (`id`, `config_key`, `config_value`, `description`, `created_at`, `updated_at`) VALUES (5, 'app_version', '1.0.0', '应用版本号', '2025-12-17 10:38:17', '2025-12-17 10:38:17');
COMMIT;

-- ----------------------------
-- Table structure for fit_training_plans
-- ----------------------------
DROP TABLE IF EXISTS `fit_training_plans`;
CREATE TABLE `fit_training_plans` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 users.id）',
  `name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '计划名称',
  `description` text COLLATE utf8mb4_unicode_ci COMMENT '计划描述',
  `target_muscle` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '目标肌群（JSON 数组）',
  `difficulty` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'beginner' COMMENT '难度：beginner/intermediate/advanced',
  `is_ai_generated` tinyint NOT NULL DEFAULT '0' COMMENT '是否 AI 生成：1-是，0-否',
  `ai_prompt` text COLLATE utf8mb4_unicode_ci COMMENT 'AI 生成时的 Prompt',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态：1-启用，0-禁用',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` datetime DEFAULT NULL COMMENT '删除时间（软删除）',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='训练计划表';

-- ----------------------------
-- Records of fit_training_plans
-- ----------------------------
BEGIN;
COMMIT;

-- ----------------------------
-- Table structure for fit_users
-- ----------------------------
DROP TABLE IF EXISTS `fit_users`;
CREATE TABLE `fit_users` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `openid` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '微信 openid',
  `unionid` varchar(64) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '微信 unionid',
  `nickname` varchar(50) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '昵称',
  `avatar` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '头像 URL',
  `gender` tinyint DEFAULT NULL COMMENT '性别：1-男，2-女',
  `age` tinyint DEFAULT NULL COMMENT '年龄',
  `height` decimal(5,2) DEFAULT NULL COMMENT '身高（cm）',
  `weight` decimal(5,2) DEFAULT NULL COMMENT '体重（kg）',
  `phone` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '手机号',
  `status` tinyint NOT NULL DEFAULT '1' COMMENT '状态：1-正常，0-禁用',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  `deleted_at` datetime DEFAULT NULL COMMENT '删除时间（软删除）',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_openid` (`openid`),
  KEY `idx_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='用户表';

-- ----------------------------
-- Records of fit_users
-- ----------------------------
BEGIN;
COMMIT;

-- ----------------------------
-- View structure for fit_v_user_training_stats
-- ----------------------------
DROP VIEW IF EXISTS `fit_v_user_training_stats`;
CREATE ALGORITHM = UNDEFINED SQL SECURITY DEFINER VIEW `fit_v_user_training_stats` AS select `u`.`id` AS `user_id`,`u`.`nickname` AS `nickname`,count(distinct `cr`.`id`) AS `total_checkins`,count(distinct `cr`.`plan_id`) AS `total_plans`,sum(`cr`.`total_duration`) AS `total_duration_seconds`,max(`cr`.`start_time`) AS `last_training_time` from (`fit_users` `u` left join `fit_checkin_records` `cr` on(((`u`.`id` = `cr`.`user_id`) and (`cr`.`status` = 2)))) where (`u`.`deleted_at` is null) group by `u`.`id`,`u`.`nickname`;

SET FOREIGN_KEY_CHECKS = 1;
