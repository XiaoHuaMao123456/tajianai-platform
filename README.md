# 泰健AI平台

项目编号: 7538281032958918962

本项目是由 [网站开发专家](https://space.coze.cn/) 创建的全栈AI平台管理系统。

[**项目地址**](https://space.coze.cn/task/7538281032958918962)

## 🚀 项目概述

泰健AI平台是一个现代化的全栈Web应用，提供用户管理、API密钥管理、服务管理、知识库管理和插件模板管理等功能。支持多角色权限控制（用户、管理员、企业用户）。

## 🛠️ 技术栈

### 前端
- **React 18** - 用户界面框架
- **TypeScript** - 类型安全
- **Vite** - 构建工具
- **Tailwind CSS** - 样式框架
- **React Router** - 路由管理
- **Framer Motion** - 动画效果
- **Recharts** - 数据可视化
- **Zod** - 数据验证

### 后端
- **Node.js** - 运行时环境
- **Express.js** - Web框架
- **PostgreSQL** - 主数据库
- **Sequelize** - ORM框架
- **JWT** - 身份认证
- **bcryptjs** - 密码加密
- **Joi** - 数据验证

### 部署
- **Docker** - 容器化
- **Docker Compose** - 服务编排
- **Nginx** - 反向代理
- **PM2** - 进程管理

## ✨ 功能特性

### 用户功能
- 🔐 用户注册/登录/登出
- 👤 个人资料管理
- 🔑 API密钥管理
- 📊 使用统计和图表
- 🎨 响应式设计

### 管理员功能
- 👥 用户管理
- 🔑 API密钥管理
- 🛠️ 服务管理
- 📚 知识库管理
- 🔌 插件模板管理
- ⚙️ 系统设置

### 系统特性
- 🔒 基于角色的访问控制
- 🚀 高性能API设计
- 📈 实时数据统计
- 🔄 自动数据备份
- 🛡️ 安全防护机制

## 📦 快速开始

### 环境要求
- Node.js 18+
- pnpm 8+
- PostgreSQL 14+
- Docker (可选)

### 本地开发

1. **克隆项目**
```bash
git clone <your-repo-url>
cd project
```

2. **安装依赖**
```bash
# 安装前端依赖
pnpm install

# 安装后端依赖
cd backend
npm install
cd ..
```

3. **环境配置**
```bash
# 复制前端环境配置
cp env.local .env.local

# 复制后端环境配置
cp backend/env.example backend/.env
```

4. **启动开发服务器**
```bash
# 启动前端 (端口 3000)
pnpm run dev

# 启动后端 (端口 3001)
cd backend
npm run dev
```

5. **访问应用**
- 前端: http://localhost:3000
- 后端API: http://localhost:3001/api

### 默认账户
- 管理员: admin@tajianai.com / admin123
- 普通用户: user@tajianai.com / user123

## 🚀 部署

### Docker 部署
```bash
# 一键部署
cd backend
chmod +x deploy.sh
./deploy.sh
```

### 云服务器部署
详细部署指南请参考 [DEPLOYMENT.md](./DEPLOYMENT.md)

## 📁 项目结构

```
project/
├── src/                    # 前端源码
│   ├── components/         # 组件
│   ├── pages/             # 页面
│   ├── contexts/          # 上下文
│   ├── hooks/             # 自定义钩子
│   ├── services/          # API服务
│   └── lib/               # 工具库
├── backend/               # 后端源码
│   ├── src/
│   │   ├── controllers/   # 控制器
│   │   ├── models/        # 数据模型
│   │   ├── routes/        # 路由
│   │   ├── middleware/    # 中间件
│   │   └── config/        # 配置
│   ├── Dockerfile         # Docker配置
│   └── docker-compose.yml # 服务编排
├── DEPLOYMENT.md          # 部署指南
└── README.md             # 项目说明
```

## 🔧 开发指南

### 代码规范
- 使用 TypeScript 进行类型检查
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码

### 提交规范
```bash
git add .
git commit -m "feat: 添加新功能"
git push origin main
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📞 联系

如有问题，请联系项目维护者。
