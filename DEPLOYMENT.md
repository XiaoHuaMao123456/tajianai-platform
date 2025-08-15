# 泰健AI平台完整部署指南

## 项目概述

泰健AI平台是一个完整的AI服务平台，包含前端React应用和后端Node.js API服务，使用PostgreSQL作为主数据库。

## 系统架构

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   前端React     │    │   后端API       │    │   PostgreSQL    │
│   (Vite)       │◄──►│   (Express)     │◄──►│   数据库        │
│   Port: 3000   │    │   Port: 3001    │    │   Port: 5432    │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 环境要求

### 开发环境
- Node.js >= 16.0.0
- npm 或 pnpm
- PostgreSQL >= 12.0
- Git

### 生产环境
- Docker & Docker Compose
- 或云服务器（Ubuntu 20.04+）
- 域名和SSL证书（推荐）

## 快速部署（Docker方式）

### 1. 克隆项目
```bash
git clone <repository-url>
cd project
```

### 2. 配置环境变量
```bash
# 后端配置
cd backend
cp env.example .env
# 编辑.env文件，配置数据库连接等信息

# 前端配置
cd ..
cp env.local .env.local
# 编辑.env.local文件，配置API地址
```

### 3. 一键部署
```bash
cd backend
chmod +x deploy.sh
./deploy.sh
```

### 4. 验证部署
- 后端API: http://localhost:3001/health
- 前端应用: http://localhost:3000
- 数据库: localhost:5432

## 详细部署步骤

### 方式一：Docker部署（推荐）

#### 1. 安装Docker
```bash
# Ubuntu/Debian
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# CentOS/RHEL
sudo yum install -y docker
sudo systemctl start docker
sudo systemctl enable docker
```

#### 2. 安装Docker Compose
```bash
sudo curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

#### 3. 部署应用
```bash
cd backend
docker-compose up -d
```

#### 4. 查看服务状态
```bash
docker-compose ps
docker-compose logs -f
```

### 方式二：手动部署

#### 1. 安装Node.js
```bash
# 使用NodeSource仓库
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# 验证安装
node --version
npm --version
```

#### 2. 安装PostgreSQL
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install postgresql postgresql-contrib

# 启动服务
sudo systemctl start postgresql
sudo systemctl enable postgresql

# 创建数据库和用户
sudo -u postgres psql
CREATE DATABASE tajianai_db;
CREATE USER tajianai_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE tajianai_db TO tajianai_user;
\q
```

#### 3. 部署后端
```bash
cd backend

# 安装依赖
npm install

# 配置环境变量
cp env.example .env
# 编辑.env文件

# 启动服务
npm run dev
```

#### 4. 部署前端
```bash
# 安装依赖
npm install

# 配置环境变量
cp env.local .env.local

# 构建生产版本
npm run build

# 启动服务
npm run preview
```

## 云服务器部署

### 1. 购买云服务器
推荐配置：
- CPU: 2核心
- 内存: 4GB
- 存储: 40GB SSD
- 操作系统: Ubuntu 20.04 LTS

### 2. 连接服务器
```bash
ssh root@your-server-ip
```

### 3. 安装必要软件
```bash
# 更新系统
apt update && apt upgrade -y

# 安装Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sh get-docker.sh

# 安装Docker Compose
curl -L "https://github.com/docker/compose/releases/download/v2.20.0/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
chmod +x /usr/local/bin/docker-compose
```

### 4. 部署应用
```bash
# 克隆项目
git clone <repository-url>
cd project/backend

# 配置环境变量
cp env.example .env
nano .env

# 启动服务
docker-compose up -d
```

### 5. 配置域名和SSL
```bash
# 安装Nginx
apt install nginx -y

# 配置Nginx
nano /etc/nginx/sites-available/tajianai
```

Nginx配置示例：
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
    
    location /api {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

```bash
# 启用站点
ln -s /etc/nginx/sites-available/tajianai /etc/nginx/sites-enabled/
nginx -t
systemctl reload nginx

# 安装SSL证书（Let's Encrypt）
apt install certbot python3-certbot-nginx -y
certbot --nginx -d your-domain.com
```

## 数据库管理

### 1. 连接数据库
```bash
# Docker方式
docker exec -it tajianai-postgres psql -U postgres -d tajianai_db

# 手动安装方式
psql -h localhost -U tajianai_user -d tajianai_db
```

### 2. 备份数据库
```bash
# 创建备份
docker exec tajianai-postgres pg_dump -U postgres tajianai_db > backup.sql

# 恢复备份
docker exec -i tajianai-postgres psql -U postgres tajianai_db < backup.sql
```

### 3. 监控数据库
```bash
# 查看数据库状态
docker exec tajianai-postgres psql -U postgres -c "SELECT version();"

# 查看表信息
docker exec tajianai-postgres psql -U postgres -d tajianai_db -c "\dt"
```

## 监控和维护

### 1. 日志管理
```bash
# 查看应用日志
docker-compose logs -f backend

# 查看数据库日志
docker-compose logs -f postgres

# 查看Nginx日志
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log
```

### 2. 性能监控
```bash
# 查看容器资源使用
docker stats

# 查看系统资源
htop
df -h
free -h
```

### 3. 自动备份
创建备份脚本 `backup.sh`：
```bash
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backup"
docker exec tajianai-postgres pg_dump -U postgres tajianai_db > $BACKUP_DIR/backup_$DATE.sql
find $BACKUP_DIR -name "backup_*.sql" -mtime +7 -delete
```

添加到crontab：
```bash
crontab -e
# 每天凌晨2点备份
0 2 * * * /path/to/backup.sh
```

## 故障排除

### 常见问题

#### 1. 数据库连接失败
```bash
# 检查数据库状态
docker-compose ps postgres

# 检查数据库日志
docker-compose logs postgres

# 重启数据库
docker-compose restart postgres
```

#### 2. API服务无法访问
```bash
# 检查服务状态
docker-compose ps backend

# 检查端口占用
netstat -tlnp | grep 3001

# 检查防火墙
ufw status
```

#### 3. 前端无法连接后端
```bash
# 检查API地址配置
cat .env.local

# 测试API连接
curl http://localhost:3001/health

# 检查CORS配置
```

### 性能优化

#### 1. 数据库优化
```sql
-- 创建索引
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_api_keys_user_id ON api_keys(user_id);

-- 分析表
ANALYZE users;
ANALYZE api_keys;
```

#### 2. 应用优化
```bash
# 启用PM2进程管理
npm install -g pm2
pm2 start src/app.js --name "tajianai-backend"
pm2 save
pm2 startup
```

#### 3. Nginx优化
```nginx
# 启用gzip压缩
gzip on;
gzip_types text/plain text/css application/json application/javascript;

# 配置缓存
location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}
```

## 安全配置

### 1. 防火墙设置
```bash
# 启用UFW
ufw enable

# 允许必要端口
ufw allow ssh
ufw allow 80
ufw allow 443
ufw allow 3001

# 查看状态
ufw status
```

### 2. 数据库安全
```sql
-- 创建只读用户
CREATE USER readonly_user WITH PASSWORD 'readonly_password';
GRANT CONNECT ON DATABASE tajianai_db TO readonly_user;
GRANT USAGE ON SCHEMA public TO readonly_user;
GRANT SELECT ON ALL TABLES IN SCHEMA public TO readonly_user;
```

### 3. API安全
```bash
# 生成强JWT密钥
openssl rand -base64 32

# 配置环境变量
JWT_SECRET=your_generated_secret_key
```

## 扩展部署

### 1. 负载均衡
使用Nginx作为负载均衡器：
```nginx
upstream backend {
    server 127.0.0.1:3001;
    server 127.0.0.1:3002;
    server 127.0.0.1:3003;
}

server {
    listen 80;
    location /api {
        proxy_pass http://backend;
    }
}
```

### 2. Redis缓存
```yaml
# docker-compose.yml
redis:
  image: redis:7-alpine
  ports:
    - "6379:6379"
  volumes:
    - redis_data:/data
```

### 3. 监控系统
```bash
# 安装Prometheus和Grafana
docker run -d -p 9090:9090 prom/prometheus
docker run -d -p 3000:3000 grafana/grafana
```

## 联系支持

如果在部署过程中遇到问题，请联系：

- 技术支持：support@tajianai.com
- 文档地址：https://docs.tajianai.com
- 问题反馈：https://github.com/tajianai/platform/issues

---

**注意**：本部署指南适用于生产环境，请根据实际需求调整配置参数。
