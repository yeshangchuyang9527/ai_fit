-- ============================================
-- AI 健身小程序 - PostgreSQL 数据库初始化脚本
-- ============================================
-- 数据库版本：PostgreSQL 14.18
-- 字符集：UTF8
-- 时区：Asia/Shanghai
-- 创建时间：2025-12-17
-- ============================================

-- ============================================
-- 0. 创建数据库（如果不存在）
-- ============================================
-- 注意：CREATE DATABASE 不能在事务中执行
-- 如果数据库已存在，会报错但不影响后续执行

-- 断开当前数据库连接并创建新数据库
-- 方式1：在 psql 中执行（推荐）
-- \c postgres
-- DROP DATABASE IF EXISTS ai_fitness;
-- CREATE DATABASE ai_fitness WITH ENCODING 'UTF8' LC_COLLATE='zh_CN.UTF-8' LC_CTYPE='zh_CN.UTF-8' TEMPLATE=template0;
-- \c ai_fitness

-- 方式2：使用命令行
-- createdb -U postgres -E UTF8 -l zh_CN.UTF-8 ai_fitness

-- 如果已经连接到 ai_fitness 数据库，可以跳过上述步骤，直接执行下面的脚本

-- 设置客户端编码
SET client_encoding = 'UTF8';

-- 设置时区
SET timezone = 'Asia/Shanghai';

-- 显示当前数据库
SELECT current_database() AS current_db;

-- ============================================
-- 1. 用户表 (fit_users)
-- ============================================
DROP TABLE IF EXISTS fit_users CASCADE;

CREATE TABLE fit_users (
    id BIGSERIAL PRIMARY KEY,
    openid VARCHAR(64) NOT NULL UNIQUE,
    union_id VARCHAR(64),
    nickname VARCHAR(50),
    avatar_url VARCHAR(500),
    gender SMALLINT DEFAULT 0,
    phone VARCHAR(20),
    
    -- 身体档案
    height DECIMAL(5,2),
    weight DECIMAL(5,2),
    age SMALLINT,
    fitness_level VARCHAR(20) DEFAULT 'beginner',
    fitness_goal VARCHAR(50),
    
    -- 状态字段
    status SMALLINT DEFAULT 1,
    deleted_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX idx_users_openid ON fit_users(openid);
CREATE INDEX idx_users_phone ON fit_users(phone);
CREATE INDEX idx_users_deleted_at ON fit_users(deleted_at);

-- 添加注释
COMMENT ON TABLE fit_users IS '用户表';
COMMENT ON COLUMN fit_users.id IS '主键ID';
COMMENT ON COLUMN fit_users.openid IS '微信 openid';
COMMENT ON COLUMN fit_users.union_id IS '微信 unionid';
COMMENT ON COLUMN fit_users.nickname IS '昵称';
COMMENT ON COLUMN fit_users.avatar_url IS '头像 URL';
COMMENT ON COLUMN fit_users.gender IS '性别：0-未知，1-男，2-女';
COMMENT ON COLUMN fit_users.phone IS '手机号';
COMMENT ON COLUMN fit_users.height IS '身高（cm）';
COMMENT ON COLUMN fit_users.weight IS '体重（kg）';
COMMENT ON COLUMN fit_users.age IS '年龄';
COMMENT ON COLUMN fit_users.fitness_level IS '健身水平：beginner/intermediate/advanced';
COMMENT ON COLUMN fit_users.fitness_goal IS '健身目标：增肌/减脂/塑形/提升体能';
COMMENT ON COLUMN fit_users.status IS '状态：0-禁用，1-正常';
COMMENT ON COLUMN fit_users.deleted_at IS '软删除时间';
COMMENT ON COLUMN fit_users.created_at IS '创建时间';
COMMENT ON COLUMN fit_users.updated_at IS '更新时间';

-- ============================================
-- 2. 训练计划表 (fit_training_plans)
-- ============================================
DROP TABLE IF EXISTS fit_training_plans CASCADE;

CREATE TABLE fit_training_plans (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    plan_name VARCHAR(100) NOT NULL,
    plan_type VARCHAR(20) DEFAULT 'custom',
    
    -- 计划内容
    target_muscle_groups TEXT,
    difficulty_level VARCHAR(20),
    duration_weeks SMALLINT,
    weekly_frequency SMALLINT,
    plan_description TEXT,
    exercises JSONB,
    
    -- AI 生成相关
    ai_prompt TEXT,
    ai_model VARCHAR(50),
    
    -- 状态字段
    status SMALLINT DEFAULT 1,
    start_date DATE,
    end_date DATE,
    deleted_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX idx_plans_user_id ON fit_training_plans(user_id);
CREATE INDEX idx_plans_status ON fit_training_plans(status);
CREATE INDEX idx_plans_start_date ON fit_training_plans(start_date);
CREATE INDEX idx_plans_deleted_at ON fit_training_plans(deleted_at);

-- 添加注释
COMMENT ON TABLE fit_training_plans IS '训练计划表';
COMMENT ON COLUMN fit_training_plans.id IS '主键ID';
COMMENT ON COLUMN fit_training_plans.user_id IS '用户 ID（逻辑外键：fit_users.id）';
COMMENT ON COLUMN fit_training_plans.plan_name IS '计划名称';
COMMENT ON COLUMN fit_training_plans.plan_type IS '计划类型：ai_generated/custom/template';
COMMENT ON COLUMN fit_training_plans.target_muscle_groups IS '目标肌群（JSON 数组）';
COMMENT ON COLUMN fit_training_plans.difficulty_level IS '难度：easy/medium/hard';
COMMENT ON COLUMN fit_training_plans.duration_weeks IS '计划周期（周）';
COMMENT ON COLUMN fit_training_plans.weekly_frequency IS '每周训练频率';
COMMENT ON COLUMN fit_training_plans.plan_description IS '计划描述';
COMMENT ON COLUMN fit_training_plans.exercises IS '训练动作列表（JSON）';
COMMENT ON COLUMN fit_training_plans.ai_prompt IS 'AI 生成时的 Prompt';
COMMENT ON COLUMN fit_training_plans.ai_model IS 'AI 模型名称';
COMMENT ON COLUMN fit_training_plans.status IS '状态：0-已归档，1-进行中，2-已完成';
COMMENT ON COLUMN fit_training_plans.start_date IS '开始日期';
COMMENT ON COLUMN fit_training_plans.end_date IS '结束日期';
COMMENT ON COLUMN fit_training_plans.deleted_at IS '软删除时间';
COMMENT ON COLUMN fit_training_plans.created_at IS '创建时间';
COMMENT ON COLUMN fit_training_plans.updated_at IS '更新时间';

-- ============================================
-- 3. 训练动作库表 (fit_exercises)
-- ============================================
DROP TABLE IF EXISTS fit_exercises CASCADE;

CREATE TABLE fit_exercises (
    id BIGSERIAL PRIMARY KEY,
    exercise_name VARCHAR(100) NOT NULL,
    exercise_name_en VARCHAR(100),
    category VARCHAR(50),
    
    -- 动作详情
    target_muscles TEXT,
    equipment VARCHAR(50),
    difficulty_level VARCHAR(20),
    
    -- 动作指导
    description TEXT,
    instructions TEXT,
    video_url VARCHAR(500),
    image_url VARCHAR(500),
    
    -- 推荐参数
    recommended_sets SMALLINT,
    recommended_reps VARCHAR(20),
    recommended_rest_seconds SMALLINT,
    
    -- 状态字段
    is_system BOOLEAN DEFAULT true,
    status SMALLINT DEFAULT 1,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX idx_exercises_category ON fit_exercises(category);
CREATE INDEX idx_exercises_difficulty ON fit_exercises(difficulty_level);
CREATE INDEX idx_exercises_status ON fit_exercises(status);

-- 添加注释
COMMENT ON TABLE fit_exercises IS '训练动作库表';
COMMENT ON COLUMN fit_exercises.id IS '主键ID';
COMMENT ON COLUMN fit_exercises.exercise_name IS '动作名称';
COMMENT ON COLUMN fit_exercises.exercise_name_en IS '动作英文名';
COMMENT ON COLUMN fit_exercises.category IS '动作分类：力量/有氧/拉伸/核心';
COMMENT ON COLUMN fit_exercises.target_muscles IS '目标肌群（JSON 数组）';
COMMENT ON COLUMN fit_exercises.equipment IS '所需器械';
COMMENT ON COLUMN fit_exercises.difficulty_level IS '难度：beginner/intermediate/advanced';
COMMENT ON COLUMN fit_exercises.description IS '动作描述';
COMMENT ON COLUMN fit_exercises.instructions IS '动作要领（JSON 数组）';
COMMENT ON COLUMN fit_exercises.video_url IS '视频教程 URL';
COMMENT ON COLUMN fit_exercises.image_url IS '动作示意图 URL';
COMMENT ON COLUMN fit_exercises.recommended_sets IS '推荐组数';
COMMENT ON COLUMN fit_exercises.recommended_reps IS '推荐次数（如：8-12）';
COMMENT ON COLUMN fit_exercises.recommended_rest_seconds IS '推荐组间休息（秒）';
COMMENT ON COLUMN fit_exercises.is_system IS '是否系统预置';
COMMENT ON COLUMN fit_exercises.status IS '状态：0-禁用，1-启用';
COMMENT ON COLUMN fit_exercises.created_at IS '创建时间';
COMMENT ON COLUMN fit_exercises.updated_at IS '更新时间';

-- ============================================
-- 4. 训练打卡记录表 (fit_checkin_records)
-- ============================================
DROP TABLE IF EXISTS fit_checkin_records CASCADE;

CREATE TABLE fit_checkin_records (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    plan_id BIGINT,
    checkin_date DATE NOT NULL,
    
    -- 训练内容
    training_duration SMALLINT,
    total_volume DECIMAL(10,2),
    exercises_completed SMALLINT,
    
    -- 状态与评价
    completion_rate DECIMAL(5,2),
    feeling_score SMALLINT,
    notes TEXT,
    
    -- 时间字段
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX idx_checkin_user_id ON fit_checkin_records(user_id);
CREATE INDEX idx_checkin_plan_id ON fit_checkin_records(plan_id);
CREATE INDEX idx_checkin_date ON fit_checkin_records(checkin_date);
CREATE UNIQUE INDEX idx_checkin_user_date ON fit_checkin_records(user_id, checkin_date);

-- 添加注释
COMMENT ON TABLE fit_checkin_records IS '训练打卡记录表';
COMMENT ON COLUMN fit_checkin_records.id IS '主键ID';
COMMENT ON COLUMN fit_checkin_records.user_id IS '用户 ID（逻辑外键：fit_users.id）';
COMMENT ON COLUMN fit_checkin_records.plan_id IS '训练计划 ID（逻辑外键：fit_training_plans.id）';
COMMENT ON COLUMN fit_checkin_records.checkin_date IS '打卡日期';
COMMENT ON COLUMN fit_checkin_records.training_duration IS '训练时长（分钟）';
COMMENT ON COLUMN fit_checkin_records.total_volume IS '总训练量（kg）';
COMMENT ON COLUMN fit_checkin_records.exercises_completed IS '完成动作数';
COMMENT ON COLUMN fit_checkin_records.completion_rate IS '完成率（%）';
COMMENT ON COLUMN fit_checkin_records.feeling_score IS '训练感受评分（1-5）';
COMMENT ON COLUMN fit_checkin_records.notes IS '训练备注';
COMMENT ON COLUMN fit_checkin_records.created_at IS '创建时间';
COMMENT ON COLUMN fit_checkin_records.updated_at IS '更新时间';

-- ============================================
-- 5. 训练组数记录表 (fit_checkin_sets)
-- ============================================
DROP TABLE IF EXISTS fit_checkin_sets CASCADE;

CREATE TABLE fit_checkin_sets (
    id BIGSERIAL PRIMARY KEY,
    checkin_id BIGINT NOT NULL,
    exercise_id BIGINT NOT NULL,
    
    -- 组数详情
    set_number SMALLINT NOT NULL,
    reps SMALLINT,
    weight DECIMAL(6,2),
    rest_seconds SMALLINT,
    
    -- 状态
    is_completed BOOLEAN DEFAULT true,
    notes VARCHAR(200),
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX idx_sets_checkin_id ON fit_checkin_sets(checkin_id);
CREATE INDEX idx_sets_exercise_id ON fit_checkin_sets(exercise_id);

-- 添加注释
COMMENT ON TABLE fit_checkin_sets IS '训练组数记录表';
COMMENT ON COLUMN fit_checkin_sets.id IS '主键ID';
COMMENT ON COLUMN fit_checkin_sets.checkin_id IS '打卡记录 ID（逻辑外键：fit_checkin_records.id）';
COMMENT ON COLUMN fit_checkin_sets.exercise_id IS '动作 ID（逻辑外键：fit_exercises.id）';
COMMENT ON COLUMN fit_checkin_sets.set_number IS '第几组';
COMMENT ON COLUMN fit_checkin_sets.reps IS '完成次数';
COMMENT ON COLUMN fit_checkin_sets.weight IS '重量（kg）';
COMMENT ON COLUMN fit_checkin_sets.rest_seconds IS '组间休息（秒）';
COMMENT ON COLUMN fit_checkin_sets.is_completed IS '是否完成';
COMMENT ON COLUMN fit_checkin_sets.notes IS '备注';
COMMENT ON COLUMN fit_checkin_sets.created_at IS '创建时间';

-- ============================================
-- 6. AI 聊天记录表 (fit_chat_messages)
-- ============================================
DROP TABLE IF EXISTS fit_chat_messages CASCADE;

CREATE TABLE fit_chat_messages (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL,
    session_id VARCHAR(64) NOT NULL,
    
    -- 消息内容
    role VARCHAR(20) NOT NULL,
    content TEXT NOT NULL,
    
    -- AI 相关
    ai_model VARCHAR(50),
    prompt_tokens INTEGER,
    completion_tokens INTEGER,
    
    -- 上下文
    context_data JSONB,
    
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX idx_chat_user_id ON fit_chat_messages(user_id);
CREATE INDEX idx_chat_session_id ON fit_chat_messages(session_id);
CREATE INDEX idx_chat_created_at ON fit_chat_messages(created_at);

-- 添加注释
COMMENT ON TABLE fit_chat_messages IS 'AI 聊天记录表';
COMMENT ON COLUMN fit_chat_messages.id IS '主键ID';
COMMENT ON COLUMN fit_chat_messages.user_id IS '用户 ID（逻辑外键：fit_users.id）';
COMMENT ON COLUMN fit_chat_messages.session_id IS '会话 ID';
COMMENT ON COLUMN fit_chat_messages.role IS '角色：user/assistant/system';
COMMENT ON COLUMN fit_chat_messages.content IS '消息内容';
COMMENT ON COLUMN fit_chat_messages.ai_model IS 'AI 模型名称';
COMMENT ON COLUMN fit_chat_messages.prompt_tokens IS 'Prompt tokens 数';
COMMENT ON COLUMN fit_chat_messages.completion_tokens IS 'Completion tokens 数';
COMMENT ON COLUMN fit_chat_messages.context_data IS '上下文数据（用户档案、训练记录等）';
COMMENT ON COLUMN fit_chat_messages.created_at IS '创建时间';

-- ============================================
-- 7. 系统配置表 (fit_system_configs)
-- ============================================
DROP TABLE IF EXISTS fit_system_configs CASCADE;

CREATE TABLE fit_system_configs (
    id BIGSERIAL PRIMARY KEY,
    config_key VARCHAR(100) NOT NULL UNIQUE,
    config_value TEXT,
    config_type VARCHAR(20) DEFAULT 'string',
    description VARCHAR(200),
    is_public BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 创建索引
CREATE INDEX idx_config_key ON fit_system_configs(config_key);

-- 添加注释
COMMENT ON TABLE fit_system_configs IS '系统配置表';
COMMENT ON COLUMN fit_system_configs.id IS '主键ID';
COMMENT ON COLUMN fit_system_configs.config_key IS '配置键';
COMMENT ON COLUMN fit_system_configs.config_value IS '配置值';
COMMENT ON COLUMN fit_system_configs.config_type IS '配置类型：string/number/json/boolean';
COMMENT ON COLUMN fit_system_configs.description IS '配置说明';
COMMENT ON COLUMN fit_system_configs.is_public IS '是否公开（前端可访问）';
COMMENT ON COLUMN fit_system_configs.created_at IS '创建时间';
COMMENT ON COLUMN fit_system_configs.updated_at IS '更新时间';

-- ============================================
-- 8. 插入初始系统配置数据
-- ============================================
INSERT INTO fit_system_configs (config_key, config_value, config_type, description, is_public) VALUES
('ai.model.default', 'gpt-4', 'string', '默认 AI 模型', false),
('ai.prompt.training_plan', '你是一名专业的健身教练...', 'string', '训练计划生成 Prompt', false),
('ai.prompt.chat', '你是一名 AI 健身助手...', 'string', '聊天 Prompt', false),
('app.version', '1.0.0', 'string', '应用版本号', true),
('app.maintenance', 'false', 'boolean', '维护模式', true),
('training.max_plans_per_user', '10', 'number', '每个用户最多创建计划数', false),
('training.default_rest_seconds', '90', 'number', '默认组间休息时间（秒）', true);

-- ============================================
-- 9. 创建统计视图
-- ============================================
CREATE OR REPLACE VIEW fit_v_user_training_stats AS
SELECT 
    u.id AS user_id,
    u.nickname,
    COUNT(DISTINCT cr.id) AS total_checkins,
    COUNT(DISTINCT cr.checkin_date) AS training_days,
    SUM(cr.training_duration) AS total_duration_minutes,
    SUM(cr.total_volume) AS total_volume_kg,
    AVG(cr.feeling_score) AS avg_feeling_score,
    MAX(cr.checkin_date) AS last_checkin_date,
    COUNT(DISTINCT tp.id) AS total_plans
FROM fit_users u
LEFT JOIN fit_checkin_records cr ON u.id = cr.user_id
LEFT JOIN fit_training_plans tp ON u.id = tp.user_id AND tp.deleted_at IS NULL
WHERE u.deleted_at IS NULL
GROUP BY u.id, u.nickname;

-- 添加视图注释
COMMENT ON VIEW fit_v_user_training_stats IS '用户训练统计视图';

-- ============================================
-- 10. 创建更新时间触发器函数
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 为需要的表添加触发器
CREATE TRIGGER update_fit_users_updated_at 
    BEFORE UPDATE ON fit_users
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_fit_training_plans_updated_at 
    BEFORE UPDATE ON fit_training_plans
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_fit_exercises_updated_at 
    BEFORE UPDATE ON fit_exercises
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_fit_checkin_records_updated_at 
    BEFORE UPDATE ON fit_checkin_records
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_fit_system_configs_updated_at 
    BEFORE UPDATE ON fit_system_configs
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- 初始化完成
-- ============================================
-- 查看所有表
-- \dt fit_*

-- 查看视图
-- \dv fit_*

-- 查看表结构示例
-- \d fit_users

-- 验证数据
SELECT 'Database initialization completed successfully!' AS status;
SELECT COUNT(*) AS config_count FROM fit_system_configs;