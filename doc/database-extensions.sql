/*
 AI Fitness - 数据库扩展脚本
 
 包含模块：
 1. 社区模块（Community Module）
 2. 健身数据管理模块（Fitness Data Management Module）
 
 Date: 2025-12-22
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ============================================
-- 社区模块表结构
-- ============================================

-- ----------------------------
-- Table structure for fit_community_posts
-- ----------------------------
DROP TABLE IF EXISTS `fit_community_posts`;
CREATE TABLE `fit_community_posts` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 fit_users.id）',
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '动态内容',
  `post_type` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'TEXT' COMMENT '动态类型：TEXT-纯文字，IMAGE-图片，VIDEO-视频',
  `media_urls` json DEFAULT NULL COMMENT '媒体文件 URL 数组（JSON）',
  `tags` json DEFAULT NULL COMMENT '话题标签数组（JSON）',
  `like_count` int NOT NULL DEFAULT '0' COMMENT '点赞数',
  `comment_count` int NOT NULL DEFAULT '0' COMMENT '评论数',
  `view_count` int NOT NULL DEFAULT '0' COMMENT '浏览数',
  `is_deleted` tinyint NOT NULL DEFAULT '0' COMMENT '是否删除：1-是，0-否',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_created_at` (`created_at` DESC),
  KEY `idx_post_type` (`post_type`),
  KEY `idx_is_deleted` (`is_deleted`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='社区动态表';

-- ----------------------------
-- Table structure for fit_community_comments
-- ----------------------------
DROP TABLE IF EXISTS `fit_community_comments`;
CREATE TABLE `fit_community_comments` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `post_id` bigint NOT NULL COMMENT '动态 ID（逻辑外键，关联 fit_community_posts.id）',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 fit_users.id）',
  `parent_id` bigint DEFAULT NULL COMMENT '父评论 ID（NULL 表示一级评论）',
  `content` text COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '评论内容',
  `like_count` int NOT NULL DEFAULT '0' COMMENT '点赞数',
  `is_deleted` tinyint NOT NULL DEFAULT '0' COMMENT '是否删除：1-是，0-否',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_post_id` (`post_id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_parent_id` (`parent_id`),
  KEY `idx_created_at` (`created_at` DESC),
  KEY `idx_is_deleted` (`is_deleted`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='社区评论表';

-- ----------------------------
-- Table structure for fit_community_likes
-- ----------------------------
DROP TABLE IF EXISTS `fit_community_likes`;
CREATE TABLE `fit_community_likes` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 fit_users.id）',
  `target_id` bigint NOT NULL COMMENT '目标 ID（动态 ID 或评论 ID）',
  `target_type` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '目标类型：POST-动态，COMMENT-评论',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_target` (`user_id`,`target_id`,`target_type`),
  KEY `idx_target` (`target_id`,`target_type`),
  KEY `idx_created_at` (`created_at` DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='社区点赞表';

-- ----------------------------
-- Table structure for fit_community_follows
-- ----------------------------
DROP TABLE IF EXISTS `fit_community_follows`;
CREATE TABLE `fit_community_follows` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `follower_id` bigint NOT NULL COMMENT '关注者 ID（逻辑外键，关联 fit_users.id）',
  `following_id` bigint NOT NULL COMMENT '被关注者 ID（逻辑外键，关联 fit_users.id）',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_follower_following` (`follower_id`,`following_id`),
  KEY `idx_follower_id` (`follower_id`),
  KEY `idx_following_id` (`following_id`),
  KEY `idx_created_at` (`created_at` DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='社区关注关系表';

-- ----------------------------
-- Table structure for fit_community_reports
-- ----------------------------
DROP TABLE IF EXISTS `fit_community_reports`;
CREATE TABLE `fit_community_reports` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `reporter_id` bigint NOT NULL COMMENT '举报者 ID（逻辑外键，关联 fit_users.id）',
  `target_id` bigint NOT NULL COMMENT '目标 ID（动态 ID 或评论 ID）',
  `target_type` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '目标类型：POST-动态，COMMENT-评论',
  `reason` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '举报原因：SPAM-垃圾信息，INAPPROPRIATE-不当内容，HARASSMENT-骚扰，FALSE_INFO-虚假信息，OTHER-其他',
  `description` text COLLATE utf8mb4_unicode_ci COMMENT '详细描述',
  `status` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING' COMMENT '处理状态：PENDING-待处理，REVIEWED-已审核，RESOLVED-已解决',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_reporter_id` (`reporter_id`),
  KEY `idx_target` (`target_id`,`target_type`),
  KEY `idx_status` (`status`),
  KEY `idx_created_at` (`created_at` DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='社区举报表';

-- ============================================
-- 健身数据管理模块表结构
-- ============================================

-- ----------------------------
-- Table structure for fit_training_records
-- ----------------------------
DROP TABLE IF EXISTS `fit_training_records`;
CREATE TABLE `fit_training_records` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 fit_users.id）',
  `training_date` date NOT NULL COMMENT '训练日期',
  `exercise_type` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '运动类型：STRENGTH-力量训练，CARDIO-有氧运动，YOGA-瑜伽，PILATES-普拉提，HIIT-高强度间歇训练，OTHER-其他',
  `duration_minutes` int NOT NULL COMMENT '训练时长（分钟）',
  `calories_burned` decimal(10,2) DEFAULT NULL COMMENT '消耗卡路里',
  `heart_rate_avg` int DEFAULT NULL COMMENT '平均心率（bpm）',
  `heart_rate_max` int DEFAULT NULL COMMENT '最大心率（bpm）',
  `distance_km` decimal(10,2) DEFAULT NULL COMMENT '运动距离（公里）',
  `notes` text COLLATE utf8mb4_unicode_ci COMMENT '备注',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_training_date` (`training_date` DESC),
  KEY `idx_exercise_type` (`exercise_type`),
  KEY `idx_created_at` (`created_at` DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='训练记录表';

-- ----------------------------
-- Table structure for fit_training_exercises
-- ----------------------------
DROP TABLE IF EXISTS `fit_training_exercises`;
CREATE TABLE `fit_training_exercises` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `record_id` bigint NOT NULL COMMENT '训练记录 ID（逻辑外键，关联 fit_training_records.id）',
  `exercise_name` varchar(100) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '动作名称',
  `sets` int DEFAULT NULL COMMENT '组数',
  `reps` int DEFAULT NULL COMMENT '每组次数',
  `weight_kg` decimal(10,2) DEFAULT NULL COMMENT '重量（kg）',
  `rest_seconds` int DEFAULT NULL COMMENT '组间休息时间（秒）',
  PRIMARY KEY (`id`),
  KEY `idx_record_id` (`record_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='训练动作详情表';

-- ----------------------------
-- Table structure for fit_body_metrics
-- ----------------------------
DROP TABLE IF EXISTS `fit_body_metrics`;
CREATE TABLE `fit_body_metrics` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 fit_users.id）',
  `record_date` date NOT NULL COMMENT '记录日期',
  `weight_kg` decimal(5,2) DEFAULT NULL COMMENT '体重（kg）',
  `body_fat_percentage` decimal(4,2) DEFAULT NULL COMMENT '体脂率（%）',
  `bmi` decimal(4,2) DEFAULT NULL COMMENT 'BMI 指数',
  `muscle_mass_kg` decimal(5,2) DEFAULT NULL COMMENT '肌肉量（kg）',
  `waist_cm` decimal(5,2) DEFAULT NULL COMMENT '腰围（cm）',
  `chest_cm` decimal(5,2) DEFAULT NULL COMMENT '胸围（cm）',
  `arm_cm` decimal(5,2) DEFAULT NULL COMMENT '臂围（cm）',
  `leg_cm` decimal(5,2) DEFAULT NULL COMMENT '腿围（cm）',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_date` (`user_id`,`record_date`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_record_date` (`record_date` DESC)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='身体数据表';

-- ----------------------------
-- Table structure for fit_fitness_goals
-- ----------------------------
DROP TABLE IF EXISTS `fit_fitness_goals`;
CREATE TABLE `fit_fitness_goals` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 fit_users.id）',
  `goal_type` varchar(50) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '目标类型：DAILY_STEPS-每日步数，WEEKLY_TRAINING-周训练次数，MONTHLY_TRAINING-月训练次数，WEIGHT_LOSS-减重，MUSCLE_GAIN-增肌，OTHER-其他',
  `target_value` decimal(10,2) NOT NULL COMMENT '目标值',
  `current_value` decimal(10,2) NOT NULL DEFAULT '0.00' COMMENT '当前值',
  `unit` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '单位：steps-步数，times-次数，kg-公斤，%-%',
  `start_date` date NOT NULL COMMENT '开始日期',
  `end_date` date NOT NULL COMMENT '结束日期',
  `status` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'IN_PROGRESS' COMMENT '状态：IN_PROGRESS-进行中，COMPLETED-已完成，FAILED-未完成',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  `updated_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT '更新时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_goal_type` (`goal_type`),
  KEY `idx_status` (`status`),
  KEY `idx_end_date` (`end_date`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='健身目标表';

-- ----------------------------
-- Table structure for fit_diet_records
-- ----------------------------
DROP TABLE IF EXISTS `fit_diet_records`;
CREATE TABLE `fit_diet_records` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 fit_users.id）',
  `record_date` date NOT NULL COMMENT '记录日期',
  `meal_type` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '餐食类型：BREAKFAST-早餐，LUNCH-午餐，DINNER-晚餐，SNACK-加餐',
  `food_name` varchar(200) COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '食物名称',
  `calories` decimal(10,2) DEFAULT NULL COMMENT '热量（kcal）',
  `protein_g` decimal(10,2) DEFAULT NULL COMMENT '蛋白质（g）',
  `carbs_g` decimal(10,2) DEFAULT NULL COMMENT '碳水化合物（g）',
  `fat_g` decimal(10,2) DEFAULT NULL COMMENT '脂肪（g）',
  `notes` text COLLATE utf8mb4_unicode_ci COMMENT '备注',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_record_date` (`record_date` DESC),
  KEY `idx_meal_type` (`meal_type`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='饮食记录表';

-- ----------------------------
-- Table structure for fit_sleep_records
-- ----------------------------
DROP TABLE IF EXISTS `fit_sleep_records`;
CREATE TABLE `fit_sleep_records` (
  `id` bigint NOT NULL AUTO_INCREMENT COMMENT '主键',
  `user_id` bigint NOT NULL COMMENT '用户 ID（逻辑外键，关联 fit_users.id）',
  `sleep_date` date NOT NULL COMMENT '睡眠日期',
  `sleep_start` datetime NOT NULL COMMENT '入睡时间',
  `sleep_end` datetime NOT NULL COMMENT '起床时间',
  `duration_hours` decimal(4,2) NOT NULL COMMENT '睡眠时长（小时）',
  `quality` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT NULL COMMENT '睡眠质量：EXCELLENT-优秀，GOOD-良好，FAIR-一般，POOR-较差',
  `deep_sleep_minutes` int DEFAULT NULL COMMENT '深度睡眠时长（分钟）',
  `light_sleep_minutes` int DEFAULT NULL COMMENT '浅度睡眠时长（分钟）',
  `awake_minutes` int DEFAULT NULL COMMENT '清醒时长（分钟）',
  `notes` text COLLATE utf8mb4_unicode_ci COMMENT '备注',
  `created_at` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`),
  UNIQUE KEY `uk_user_date` (`user_id`,`sleep_date`),
  KEY `idx_user_id` (`user_id`),
  KEY `idx_sleep_date` (`sleep_date` DESC),
  KEY `idx_quality` (`quality`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='睡眠记录表';

-- ============================================
-- 用户表扩展字段
-- ============================================

-- 为 fit_users 表添加 AI 人格字段
ALTER TABLE `fit_users` 
ADD COLUMN `ai_persona` varchar(20) COLLATE utf8mb4_unicode_ci DEFAULT 'COMPANION' COMMENT 'AI 助手人格类型：BRO-兄弟型，COMPANION-温和陪伴型' AFTER `weight`;

-- 添加检查约束（MySQL 8.0.16+）
ALTER TABLE `fit_users` 
ADD CONSTRAINT `chk_ai_persona` CHECK (`ai_persona` IN ('BRO', 'COMPANION'));

-- ============================================
-- 视图创建
-- ============================================

-- 用户社区统计视图
DROP VIEW IF EXISTS `fit_v_user_community_stats`;
CREATE VIEW `fit_v_user_community_stats` AS
SELECT 
    u.id AS user_id,
    u.nickname,
    COUNT(DISTINCT p.id) AS total_posts,
    COUNT(DISTINCT c.id) AS total_comments,
    SUM(p.like_count) AS total_post_likes,
    (SELECT COUNT(*) FROM fit_community_follows WHERE following_id = u.id) AS followers_count,
    (SELECT COUNT(*) FROM fit_community_follows WHERE follower_id = u.id) AS following_count
FROM fit_users u
LEFT JOIN fit_community_posts p ON u.id = p.user_id AND p.is_deleted = 0
LEFT JOIN fit_community_comments c ON u.id = c.user_id AND c.is_deleted = 0
WHERE u.deleted_at IS NULL
GROUP BY u.id, u.nickname;

-- 用户健身数据统计视图
DROP VIEW IF EXISTS `fit_v_user_fitness_stats`;
CREATE VIEW `fit_v_user_fitness_stats` AS
SELECT 
    u.id AS user_id,
    u.nickname,
    COUNT(DISTINCT tr.id) AS total_training_records,
    SUM(tr.duration_minutes) AS total_training_minutes,
    SUM(tr.calories_burned) AS total_calories_burned,
    COUNT(DISTINCT bm.id) AS total_body_metrics,
    COUNT(DISTINCT fg.id) AS total_goals,
    COUNT(DISTINCT CASE WHEN fg.status = 'COMPLETED' THEN fg.id END) AS completed_goals,
    MAX(tr.training_date) AS last_training_date
FROM fit_users u
LEFT JOIN fit_training_records tr ON u.id = tr.user_id
LEFT JOIN fit_body_metrics bm ON u.id = bm.user_id
LEFT JOIN fit_fitness_goals fg ON u.id = fg.user_id
WHERE u.deleted_at IS NULL
GROUP BY u.id, u.nickname;

-- ============================================
-- 索引优化建议
-- ============================================

-- 社区模块复合索引
CREATE INDEX `idx_posts_user_created` ON `fit_community_posts`(`user_id`, `created_at` DESC);
CREATE INDEX `idx_comments_post_created` ON `fit_community_comments`(`post_id`, `created_at` DESC);

-- 健身数据模块复合索引
CREATE INDEX `idx_training_user_date` ON `fit_training_records`(`user_id`, `training_date` DESC);
CREATE INDEX `idx_body_metrics_user_date` ON `fit_body_metrics`(`user_id`, `record_date` DESC);
CREATE INDEX `idx_goals_user_status` ON `fit_fitness_goals`(`user_id`, `status`);
CREATE INDEX `idx_diet_user_date` ON `fit_diet_records`(`user_id`, `record_date` DESC);
CREATE INDEX `idx_sleep_user_date` ON `fit_sleep_records`(`user_id`, `sleep_date` DESC);

SET FOREIGN_KEY_CHECKS = 1;

-- ============================================
-- 初始化数据（可选）
-- ============================================

-- 插入示例话题标签
-- INSERT INTO fit_system_configs (config_key, config_value, description) 
-- VALUES ('popular_tags', '["增肌", "减脂", "健身打卡", "饮食记录", "运动分享"]', '热门话题标签');

-- 插入运动类型配置
-- INSERT INTO fit_system_configs (config_key, config_value, description) 
-- VALUES ('exercise_types', '["STRENGTH", "CARDIO", "YOGA", "PILATES", "HIIT", "OTHER"]', '运动类型列表');