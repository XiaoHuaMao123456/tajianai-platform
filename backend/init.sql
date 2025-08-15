-- 创建数据库扩展
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- 创建管理员用户（密码：admin123）
INSERT INTO users (username, email, password, role, status, created_at, updated_at) 
VALUES (
  'admin',
  'admin@tajianai.com',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj4J/HS.iK8O', -- admin123
  'admin',
  'active',
  NOW(),
  NOW()
) ON CONFLICT (email) DO NOTHING;

-- 创建测试用户（密码：user123）
INSERT INTO users (username, email, password, role, status, created_at, updated_at) 
VALUES (
  'user',
  'user@tajianai.com',
  '$2a$12$8K1p/a0dL1LXMIgoEDFrwOfgqwAGcwZQh3UPHz3pLJjHpWqjqK8O', -- user123
  'user',
  'active',
  NOW(),
  NOW()
) ON CONFLICT (email) DO NOTHING;

-- 创建示例服务
INSERT INTO services (name, description, base_url, platform, status, rate_limit, timeout, api_key_required, config, version, created_by, created_at, updated_at) 
VALUES 
(
  '用户认证服务',
  '提供用户登录和认证功能',
  'https://api.tajianai.com/auth',
  'miniProgram',
  'active',
  100,
  5000,
  true,
  '{"auth_type": "jwt", "session_timeout": 3600}',
  '1.0.0',
  1,
  NOW(),
  NOW()
),
(
  '智能问答服务',
  '提供AI智能问答功能',
  'https://api.tajianai.com/qa',
  'coze',
  'active',
  50,
  10000,
  true,
  '{"model": "gpt-3.5-turbo", "max_tokens": 1000}',
  '1.0.0',
  1,
  NOW(),
  NOW()
),
(
  '数据分析服务',
  '提供数据统计和分析功能',
  'https://api.tajianai.com/analytics',
  'web',
  'inactive',
  200,
  8000,
  false,
  '{"cache_enabled": true, "cache_ttl": 300}',
  '1.0.0',
  1,
  NOW(),
  NOW()
);

-- 创建示例知识库
INSERT INTO knowledge_bases (title, description, content, category, tags, status, priority, created_by, created_at, updated_at) 
VALUES 
(
  'API使用指南',
  '详细的API使用说明和示例',
  '# API使用指南\n\n## 快速开始\n\n1. 注册账户\n2. 创建API密钥\n3. 调用API接口\n\n## 认证方式\n\n使用Bearer Token进行认证：\n```\nAuthorization: Bearer your_api_key\n```',
  '文档',
  '["api", "guide", "tutorial"]',
  'published',
  1,
  1,
  NOW(),
  NOW()
),
(
  '常见问题解答',
  '用户常见问题及解决方案',
  '# 常见问题解答\n\n## Q: 如何重置密码？\nA: 在登录页面点击"忘记密码"链接。\n\n## Q: API调用失败怎么办？\nA: 检查API密钥是否正确，网络连接是否正常。',
  'FAQ',
  '["faq", "help", "support"]',
  'published',
  2,
  1,
  NOW(),
  NOW()
);

-- 创建示例插件模板
INSERT INTO plugins (name, description, category, version, status, template_code, config_schema, dependencies, author, created_by, created_at, updated_at) 
VALUES 
(
  '数据分析插件',
  '用于数据可视化和分析的插件模板',
  '数据工具',
  '1.2.0',
  'active',
  'function analyzeData(data) {\n  // 数据分析逻辑\n  return processedData;\n}',
  '{"data_source": {"type": "string", "required": true}, "chart_type": {"type": "string", "enum": ["line", "bar", "pie"]}}',
  '["chart.js", "lodash"]',
  '泰健AI团队',
  1,
  NOW(),
  NOW()
),
(
  '文本处理插件',
  '提供文本分析和处理功能的插件模板',
  '文本工具',
  '1.0.5',
  'active',
  'function processText(text) {\n  // 文本处理逻辑\n  return processedText;\n}',
  '{"text": {"type": "string", "required": true}, "operation": {"type": "string", "enum": ["summarize", "translate", "sentiment"]}}',
  '["natural", "axios"]',
  '泰健AI团队',
  1,
  NOW(),
  NOW()
);
