const jwt = require('jsonwebtoken');
const { User } = require('../models');

// JWT认证中间件
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        success: false,
        message: '访问令牌缺失'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // 获取用户信息
    const user = await User.findByPk(decoded.userId, {
      attributes: { exclude: ['password'] }
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: '用户不存在'
      });
    }

    if (user.status !== 'active') {
      return res.status(403).json({
        success: false,
        message: '账户已被禁用'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: '无效的访问令牌'
      });
    }
    
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: '访问令牌已过期'
      });
    }

    console.error('认证中间件错误:', error);
    return res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
};

// 角色权限中间件
const requireRole = (roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: '需要登录'
      });
    }

    const userRole = req.user.role;
    const allowedRoles = Array.isArray(roles) ? roles : [roles];

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        success: false,
        message: '权限不足'
      });
    }

    next();
  };
};

// API密钥认证中间件
const authenticateApiKey = async (req, res, next) => {
  try {
    const apiKey = req.headers['x-api-key'] || req.headers['authorization']?.replace('Bearer ', '');

    if (!apiKey) {
      return res.status(401).json({
        success: false,
        message: 'API密钥缺失'
      });
    }

    const { ApiKey } = require('../models');
    
    // 查找API密钥
    const keyRecord = await ApiKey.findOne({
      where: {
        key_prefix: apiKey.substring(0, 8),
        status: 'active'
      },
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'username', 'email', 'role', 'status']
      }]
    });

    if (!keyRecord) {
      return res.status(401).json({
        success: false,
        message: '无效的API密钥'
      });
    }

    // 验证密钥
    if (!keyRecord.validateKey(apiKey)) {
      return res.status(401).json({
        success: false,
        message: '无效的API密钥'
      });
    }

    // 检查是否过期
    if (keyRecord.isExpired()) {
      return res.status(401).json({
        success: false,
        message: 'API密钥已过期'
      });
    }

    // 检查用户状态
    if (keyRecord.user.status !== 'active') {
      return res.status(403).json({
        success: false,
        message: '用户账户已被禁用'
      });
    }

    // 更新使用统计
    await keyRecord.updateUsage();

    req.apiKey = keyRecord;
    req.user = keyRecord.user;
    next();
  } catch (error) {
    console.error('API密钥认证错误:', error);
    return res.status(500).json({
      success: false,
      message: '服务器内部错误'
    });
  }
};

module.exports = {
  authenticateToken,
  requireRole,
  authenticateApiKey
};
