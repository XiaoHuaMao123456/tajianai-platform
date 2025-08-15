const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Plugin = sequelize.define('Plugin', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  category: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  version: {
    type: DataTypes.STRING(20),
    defaultValue: '1.0.0',
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('draft', 'active', 'beta', 'deprecated'),
    defaultValue: 'draft',
    allowNull: false
  },
  template_code: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  config_schema: {
    type: DataTypes.JSONB,
    defaultValue: {},
    allowNull: false
  },
  dependencies: {
    type: DataTypes.JSONB,
    defaultValue: [],
    allowNull: false
  },
  download_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    allowNull: false
  },
  rating: {
    type: DataTypes.DECIMAL(3, 2),
    defaultValue: 0.00,
    allowNull: false
  },
  rating_count: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
    allowNull: false
  },
  image_url: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  documentation_url: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  repository_url: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  license: {
    type: DataTypes.STRING(50),
    defaultValue: 'MIT',
    allowNull: false
  },
  author: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  created_by: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  updated_by: {
    type: DataTypes.INTEGER,
    allowNull: true,
    references: {
      model: 'users',
      key: 'id'
    }
  },
  published_at: {
    type: DataTypes.DATE,
    allowNull: true
  },
  meta_data: {
    type: DataTypes.JSONB,
    defaultValue: {},
    allowNull: false
  }
}, {
  tableName: 'plugins',
  hooks: {
    beforeUpdate: (plugin) => {
      if (plugin.changed('status') && plugin.status === 'active') {
        plugin.published_at = new Date();
      }
    }
  }
});

module.exports = Plugin;
