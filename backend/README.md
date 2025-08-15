# 泰健AI平台后端API服务

## 项目简介

这是泰健AI平台的后端API服务，基于Node.js + Express + PostgreSQL构建，提供完整的用户管理、API密钥管理、服务管理等功能。

## 技术栈

- **运行时**: Node.js
- **框架**: Express.js
- **数据库**: PostgreSQL
- **ORM**: Sequelize
- **认证**: JWT
- **验证**: Joi
- **安全**: Helmet, CORS, Rate Limiting
- **日志**: Morgan

## 功能特性

### 用户管理
- 用户注册/登录
- JWT认证
- 角色权限管理（用户、管理员、企业用户）
- 用户资料管理
- 密码修改

### API密钥管理
- 创建、删除、重新生成API密钥
- 密钥权限控制
- 使用统计和监控
- 密钥状态管理（激活、撤销、过期）

### 服务管理
- API服务配置
- 服务状态监控
- 限流和超时设置
- 健康检查

### 知识库管理
- 知识库内容管理
- 分类和标签
- 版本控制

### 插件模板管理
- 插件模板的创建和管理
- 版本控制
- 下载统计

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- PostgreSQL >= 12.0
- npm 或 pnpm

### 安装步骤

1. **克隆项目**
```bash
git clone <repository-url>
cd backend
```

2. **安装依赖**
```bash
npm install
# 或
pnpm install
```

3. **配置环境变量**
```bash
cp env.example .env
```

编辑 `.env` 文件，配置数据库连接等信息：
```env
# 数据库配置
DB_HOST=localhost
DB_PORT=5432
DB_NAME=tajianai_db
DB_USER=postgres
DB_PASSWORD=your_password

# JWT配置
JWT_SECRET=your_jwt_secret_key_here
JWT_EXPIRES_IN=7d

# 服务器配置
PORT=3001
NODE_ENV=development
```

4. **创建数据库**
```sql
CREATE DATABASE tajianai_db;
```

5. **启动服务**
```bash
# 开发模式
npm run dev

# 生产模式
npm start
```

## API文档

### 认证相关

#### 用户注册
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

#### 用户登录
```
POST /api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

#### 获取用户信息
```
GET /api/auth/profile
Authorization: Bearer <token>
```

### API密钥管理

#### 创建API密钥
```
POST /api/api-keys
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "我的API密钥",
  "permissions": {},
  "rate_limit": 1000,
  "expires_at": "2026-12-31T23:59:59Z"
}
```

#### 获取API密钥列表
```
GET /api/api-keys
Authorization: Bearer <token>
```

#### 删除API密钥
```
DELETE /api/api-keys/:id
Authorization: Bearer <token>
```

## 数据库设计

### 用户表 (users)
- id: 主键
- username: 用户名
- email: 邮箱
- password: 密码（加密）
- role: 角色（user/admin/enterprise）
- status: 状态（active/inactive/banned）
- created_at: 创建时间
- updated_at: 更新时间

### API密钥表 (api_keys)
- id: 主键（UUID）
- user_id: 用户ID
- name: 密钥名称
- key_hash: 密钥哈希
- key_prefix: 密钥前缀
- status: 状态（active/revoked/expired）
- permissions: 权限配置（JSONB）
- rate_limit: 限流设置
- expires_at: 过期时间
- usage_count: 使用次数

### 服务表 (services)
- id: 主键
- name: 服务名称
- description: 服务描述
- base_url: 基础URL
- platform: 平台类型
- status: 服务状态
- config: 配置信息（JSONB）

## 部署指南

### Docker部署

1. **构建镜像**
```bash
docker build -t tajianai-backend .
```

2. **运行容器**
```bash
docker run -d \
  --name tajianai-backend \
  -p 3001:3001 \
  --env-file .env \
  tajianai-backend
```

### 云服务器部署

1. **安装Node.js和PM2**
```bash
# 安装Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 安装PM2
npm install -g pm2
```

2. **部署应用**
```bash
# 克隆代码
git clone <repository-url>
cd backend

# 安装依赖
npm install

# 配置环境变量
cp env.example .env
# 编辑.env文件

# 启动应用
pm2 start src/app.js --name "tajianai-backend"
pm2 save
pm2 startup
```

## 开发指南

### 项目结构
```
backend/
├── src/
│   ├── config/          # 配置文件
│   ├── controllers/     # 控制器
│   ├── middleware/      # 中间件
│   ├── models/          # 数据模型
│   ├── routes/          # 路由
│   └── app.js          # 主应用文件
├── package.json
├── env.example
└── README.md
```

### 添加新功能

1. **创建模型**
```javascript
// src/models/NewModel.js
const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const NewModel = sequelize.define('NewModel', {
  // 定义字段
});

module.exports = NewModel;
```

2. **创建控制器**
```javascript
// src/controllers/newController.js
const newController = {
  // 实现CRUD方法
};

module.exports = newController;
```

3. **创建路由**
```javascript
// src/routes/new.js
const express = require('express');
const router = express.Router();
const newController = require('../controllers/newController');

router.get('/', newController.getAll);
router.post('/', newController.create);

module.exports = router;
```

4. **注册路由**
```javascript
// src/app.js
const newRoutes = require('./routes/new');
app.use('/api/new', newRoutes);
```

## 测试

```bash
# 运行测试
npm test

# 运行测试覆盖率
npm run test:coverage
```

## 监控和日志

- 使用Morgan记录HTTP请求日志
- 使用Helmet增强安全性
- 使用Rate Limiting防止API滥用
- 健康检查端点：`/health`

## 贡献指南

1. Fork项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建Pull Request

## 许可证

MIT License

## 联系方式

- 项目维护者：泰健AI团队
- 邮箱：support@tajianai.com
