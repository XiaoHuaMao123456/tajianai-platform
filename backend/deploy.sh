#!/bin/bash

# 泰健AI平台后端部署脚本

set -e

echo "🚀 开始部署泰健AI平台后端服务..."

# 检查Docker是否安装
if ! command -v docker &> /dev/null; then
    echo "❌ Docker未安装，请先安装Docker"
    exit 1
fi

# 检查Docker Compose是否安装
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose未安装，请先安装Docker Compose"
    exit 1
fi

# 创建必要的目录
echo "📁 创建必要的目录..."
mkdir -p uploads
mkdir -p logs

# 检查环境变量文件
if [ ! -f .env ]; then
    echo "⚠️  未找到.env文件，正在创建..."
    cp env.example .env
    echo "📝 请编辑.env文件配置数据库连接等信息"
    echo "💡 默认配置："
    echo "   - 数据库密码: tajianai_password"
    echo "   - JWT密钥: your_super_secret_jwt_key_here"
    echo "   - 管理员账户: admin@tajianai.com / admin123"
    echo "   - 测试账户: user@tajianai.com / user123"
fi

# 停止现有容器
echo "🛑 停止现有容器..."
docker-compose down

# 构建镜像
echo "🔨 构建Docker镜像..."
docker-compose build

# 启动服务
echo "🚀 启动服务..."
docker-compose up -d

# 等待服务启动
echo "⏳ 等待服务启动..."
sleep 10

# 检查服务状态
echo "🔍 检查服务状态..."
docker-compose ps

# 检查健康状态
echo "🏥 检查健康状态..."
if curl -f http://localhost:3001/health > /dev/null 2>&1; then
    echo "✅ 后端服务启动成功！"
    echo "📍 服务地址: http://localhost:3001"
    echo "📊 健康检查: http://localhost:3001/health"
    echo "🗄️  数据库: localhost:5432"
    echo "🔴 Redis: localhost:6379"
else
    echo "❌ 后端服务启动失败，请检查日志："
    docker-compose logs backend
    exit 1
fi

echo ""
echo "🎉 部署完成！"
echo ""
echo "📋 下一步操作："
echo "1. 配置前端API地址为: http://localhost:3001"
echo "2. 使用默认账户登录测试："
echo "   - 管理员: admin@tajianai.com / admin123"
echo "   - 用户: user@tajianai.com / user123"
echo "3. 查看日志: docker-compose logs -f"
echo "4. 停止服务: docker-compose down"
echo ""
echo "📚 更多信息请查看 README.md"
