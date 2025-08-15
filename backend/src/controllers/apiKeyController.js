const { ApiKey, User } = require('../models');
const Joi = require('joi');

// 验证schema
const createApiKeySchema = Joi.object({
  name: Joi.string().min(3).max(100).required().messages({
    'string.min': '名称至少3个字符',
    'string.max': '名称最多100个字符',
    'any.required': '名称不能为空'
  }),
  permissions: Joi.object().default({}),
  rate_limit: Joi.number().integer().min(1).max(10000).default(1000),
  expires_at: Joi.date().greater('now').optional()
});

// 创建API密钥
const createApiKey = async (req, res) => {
  try {
    const { error, value } = createApiKeySchema.validate(req.body);
    if (error) {
      return res.status(400).json({
        success: false,
        message: error.details[0].message
      });
    }

    const { name, permissions, rate_limit, expires_at } = value;
    const userId = req.user.id;

    // 创建API密钥
    const apiKey = await ApiKey.create({
      user_id: userId,
      name,
      permissions,
      rate_limit,
      expires_at
    });

    // 获取原始密钥（仅在创建时可用）
    const plainKey = apiKey.getPlainKey();

    res.status(201).json({
      success: true,
      message: 'API密钥创建成功',
      data: {
        api_key: {
          id: apiKey.id,
          name: apiKey.name,
          key: plainKey, // 仅在创建时返回完整密钥
          key_prefix: apiKey.key_prefix,
          status: apiKey.status,
          permissions: apiKey.permissions,
          rate_limit: apiKey.rate_limit,
          expires_at: apiKey.expires_at,
          created_at: apiKey.created_at
        }
      }
    });
  } catch (error) {
    console.error('创建API密钥错误:', error);
    res.status(500).json({
      success: false,
      message: '创建API密钥失败'
    });
  }
};

// 获取用户的API密钥列表
const getUserApiKeys = async (req, res) => {
  try {
    const userId = req.user.id;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const { count, rows: apiKeys } = await ApiKey.findAndCountAll({
      where: { user_id: userId },
      attributes: [
        'id', 'name', 'key_prefix', 'status', 'permissions', 
        'rate_limit', 'expires_at', 'last_used_at', 'usage_count', 
        'created_at'
      ],
      order: [['created_at', 'DESC']],
      limit,
      offset
    });

    const totalPages = Math.ceil(count / limit);

    res.json({
      success: true,
      data: {
        api_keys: apiKeys,
        pagination: {
          current_page: page,
          total_pages: totalPages,
          total_count: count,
          per_page: limit
        }
      }
    });
  } catch (error) {
    console.error('获取API密钥列表错误:', error);
    res.status(500).json({
      success: false,
      message: '获取API密钥列表失败'
    });
  }
};

// 获取单个API密钥详情
const getApiKey = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const apiKey = await ApiKey.findOne({
      where: { id, user_id: userId },
      attributes: [
        'id', 'name', 'key_prefix', 'status', 'permissions', 
        'rate_limit', 'expires_at', 'last_used_at', 'usage_count', 
        'created_at'
      ]
    });

    if (!apiKey) {
      return res.status(404).json({
        success: false,
        message: 'API密钥不存在'
      });
    }

    res.json({
      success: true,
      data: { api_key: apiKey }
    });
  } catch (error) {
    console.error('获取API密钥详情错误:', error);
    res.status(500).json({
      success: false,
      message: '获取API密钥详情失败'
    });
  }
};

// 更新API密钥
const updateApiKey = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const { name, permissions, rate_limit, expires_at } = req.body;

    const apiKey = await ApiKey.findOne({
      where: { id, user_id: userId }
    });

    if (!apiKey) {
      return res.status(404).json({
        success: false,
        message: 'API密钥不存在'
      });
    }

    // 更新API密钥
    const updateData = {};
    if (name) updateData.name = name;
    if (permissions !== undefined) updateData.permissions = permissions;
    if (rate_limit !== undefined) updateData.rate_limit = rate_limit;
    if (expires_at !== undefined) updateData.expires_at = expires_at;

    await apiKey.update(updateData);

    res.json({
      success: true,
      message: 'API密钥更新成功',
      data: {
        api_key: {
          id: apiKey.id,
          name: apiKey.name,
          key_prefix: apiKey.key_prefix,
          status: apiKey.status,
          permissions: apiKey.permissions,
          rate_limit: apiKey.rate_limit,
          expires_at: apiKey.expires_at,
          last_used_at: apiKey.last_used_at,
          usage_count: apiKey.usage_count,
          created_at: apiKey.created_at
        }
      }
    });
  } catch (error) {
    console.error('更新API密钥错误:', error);
    res.status(500).json({
      success: false,
      message: '更新API密钥失败'
    });
  }
};

// 删除API密钥
const deleteApiKey = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const apiKey = await ApiKey.findOne({
      where: { id, user_id: userId }
    });

    if (!apiKey) {
      return res.status(404).json({
        success: false,
        message: 'API密钥不存在'
      });
    }

    await apiKey.destroy();

    res.json({
      success: true,
      message: 'API密钥删除成功'
    });
  } catch (error) {
    console.error('删除API密钥错误:', error);
    res.status(500).json({
      success: false,
      message: '删除API密钥失败'
    });
  }
};

// 重新生成API密钥
const regenerateApiKey = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const apiKey = await ApiKey.findOne({
      where: { id, user_id: userId }
    });

    if (!apiKey) {
      return res.status(404).json({
        success: false,
        message: 'API密钥不存在'
      });
    }

    // 重新生成密钥
    const crypto = require('crypto');
    const newKey = crypto.randomBytes(32).toString('hex');
    const newKeyHash = crypto.createHash('sha256').update(newKey).digest('hex');
    const newKeyPrefix = newKey.substring(0, 8);

    await apiKey.update({
      key_hash: newKeyHash,
      key_prefix: newKeyPrefix
    });

    res.json({
      success: true,
      message: 'API密钥重新生成成功',
      data: {
        api_key: {
          id: apiKey.id,
          name: apiKey.name,
          key: newKey, // 返回新生成的密钥
          key_prefix: newKeyPrefix,
          status: apiKey.status,
          created_at: apiKey.created_at
        }
      }
    });
  } catch (error) {
    console.error('重新生成API密钥错误:', error);
    res.status(500).json({
      success: false,
      message: '重新生成API密钥失败'
    });
  }
};

// 管理员：获取所有API密钥
const getAllApiKeys = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;
    const search = req.query.search || '';

    const whereClause = {};
    if (search) {
      whereClause[require('sequelize').Op.or] = [
        { name: { [require('sequelize').Op.iLike]: `%${search}%` } },
        { key_prefix: { [require('sequelize').Op.iLike]: `%${search}%` } }
      ];
    }

    const { count, rows: apiKeys } = await ApiKey.findAndCountAll({
      where: whereClause,
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'username', 'email', 'role']
      }],
      attributes: [
        'id', 'name', 'key_prefix', 'status', 'permissions', 
        'rate_limit', 'expires_at', 'last_used_at', 'usage_count', 
        'created_at'
      ],
      order: [['created_at', 'DESC']],
      limit,
      offset
    });

    const totalPages = Math.ceil(count / limit);

    res.json({
      success: true,
      data: {
        api_keys: apiKeys,
        pagination: {
          current_page: page,
          total_pages: totalPages,
          total_count: count,
          per_page: limit
        }
      }
    });
  } catch (error) {
    console.error('获取所有API密钥错误:', error);
    res.status(500).json({
      success: false,
      message: '获取所有API密钥失败'
    });
  }
};

// 管理员：更新API密钥状态
const updateApiKeyStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['active', 'revoked', 'expired'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: '无效的状态值'
      });
    }

    const apiKey = await ApiKey.findByPk(id, {
      include: [{
        model: User,
        as: 'user',
        attributes: ['id', 'username', 'email']
      }]
    });

    if (!apiKey) {
      return res.status(404).json({
        success: false,
        message: 'API密钥不存在'
      });
    }

    await apiKey.update({ status });

    res.json({
      success: true,
      message: 'API密钥状态更新成功',
      data: {
        api_key: {
          id: apiKey.id,
          name: apiKey.name,
          key_prefix: apiKey.key_prefix,
          status: apiKey.status,
          user: apiKey.user
        }
      }
    });
  } catch (error) {
    console.error('更新API密钥状态错误:', error);
    res.status(500).json({
      success: false,
      message: '更新API密钥状态失败'
    });
  }
};

module.exports = {
  createApiKey,
  getUserApiKeys,
  getApiKey,
  updateApiKey,
  deleteApiKey,
  regenerateApiKey,
  getAllApiKeys,
  updateApiKeyStatus
};
