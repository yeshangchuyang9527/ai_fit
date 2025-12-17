-- ============================================
-- AI 健身小程序 - 创建数据库脚本
-- ============================================
-- 数据库版本：PostgreSQL 14.18
-- 使用方法：psql -U postgres -f create-database.sql
-- ============================================

-- 断开所有连接到 ai_fitness 数据库的会话（如果存在）
SELECT pg_terminate_backend(pg_stat_activity.pid)
FROM pg_stat_activity
WHERE pg_stat_activity.datname = 'ai_fitness'
  AND pid <> pg_backend_pid();

-- 删除数据库（如果存在）
DROP DATABASE IF EXISTS ai_fitness;

-- 创建数据库
CREATE DATABASE ai_fitness
    WITH 
    ENCODING = 'UTF8'
    LC_COLLATE = 'zh_CN.UTF-8'
    LC_CTYPE = 'zh_CN.UTF-8'
    TEMPLATE = template0
    CONNECTION LIMIT = -1;

-- 添加数据库注释
COMMENT ON DATABASE ai_fitness IS 'AI 健身小程序数据库';

-- 显示创建结果
\echo '=========================================='
\echo 'Database ai_fitness created successfully!'
\echo '=========================================='
\echo ''
\echo 'Next steps:'
\echo '1. Connect to database: \c ai_fitness'
\echo '2. Run init script: \i doc/init-postgresql.sql'
\echo ''