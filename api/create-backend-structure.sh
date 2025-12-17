#!/bin/bash

# AI Fitness Backend Structure Creation Script
# This script creates all necessary directories and placeholder files

BASE_DIR="src/main/java/com/fitness"
RESOURCES_DIR="src/main/resources"

# Create directory structure
echo "Creating directory structure..."

mkdir -p "$BASE_DIR/common"
mkdir -p "$BASE_DIR/config"
mkdir -p "$BASE_DIR/controller"
mkdir -p "$BASE_DIR/dto/request"
mkdir -p "$BASE_DIR/dto/response"
mkdir -p "$BASE_DIR/entity"
mkdir -p "$BASE_DIR/exception"
mkdir -p "$BASE_DIR/mapper"
mkdir -p "$BASE_DIR/security"
mkdir -p "$BASE_DIR/service"
mkdir -p "$BASE_DIR/service/impl"
mkdir -p "$BASE_DIR/util"
mkdir -p "$BASE_DIR/vo"
mkdir -p "$BASE_DIR/aspect"

mkdir -p "$RESOURCES_DIR/mapper"
mkdir -p "src/test/java/com/fitness"

echo "✅ Directory structure created successfully!"
echo ""
echo "📁 Project Structure:"
echo "api/"
echo "├── src/main/java/com/fitness/"
echo "│   ├── common/          # 公共类"
echo "│   ├── config/          # 配置类"
echo "│   ├── controller/      # 控制器"
echo "│   ├── dto/             # 数据传输对象"
echo "│   ├── entity/          # 实体类"
echo "│   ├── exception/       # 异常处理"
echo "│   ├── mapper/          # MyBatis Mapper"
echo "│   ├── security/        # 安全相关"
echo "│   ├── service/         # 服务层"
echo "│   ├── util/            # 工具类"
echo "│   ├── vo/              # 视图对象"
echo "│   └── aspect/          # AOP 切面"
echo "└── src/main/resources/"
echo "    ├── mapper/          # MyBatis XML"
echo "    └── application.yml  # 配置文件"