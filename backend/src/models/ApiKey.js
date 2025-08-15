const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');
const crypto = require('crypto');

const ApiKey = sequelize.define('ApiKey', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  key_hash: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  key_prefix: {
    type: DataTypes.STRING(8),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('active', 'revoked', 'expired'),
    defaultValue: 'active',
    allowNull: false
  },
  permissions: {
    type: DataTypes.JSONB,
    defaultValue: {},
    allowNull: false
  },
  rate_limit: {
    type: DataTypes.INTEGER,
    defaultValue: 1000,
    allowNull: false
  },
  expires_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  last_used_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  usage_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    allowNull: false
  }
}, {
  tableName: 'api_keys',
  hooks: {
    beforeCreate: async (apiKey) => {
      // 生成API密钥
      const key = crypto.randomBytes(32).toString('hex');
      apiKey.key_hash = crypto.createHash('sha256').update(key).digest('hex');
      apiKey.key_prefix = key.substring(0, 8);
      
      // 将原始密钥存储到实例中，用于返回给用户
      apiKey._plainKey = key;
    }
  }
});

// 实例方法：获取原始密钥（仅在创建时可用）
ApiKey.prototype.getPlainKey = function() {
  return this._plainKey;
};

// 实例方法：验证API密钥
ApiKey.prototype.validateKey = function(key) {
  const hash = crypto.createHash('sha256').update(key).digest('hex');
  return hash === this.key_hash;
};

// 实例方法：更新使用统计
ApiKey.prototype.updateUsage = async function() {
  this.last_used_at = new Date();
  this.usage_count += 1;
  await this.save();
};

// 实例方法：检查是否过期
ApiKey.prototype.isExpired = function() {
  if (!this.expires_at) return false;
  return new Date() > this.expires_at;
};

module.exports = ApiKey;
