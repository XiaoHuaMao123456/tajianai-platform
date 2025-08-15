const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

const Service = sequelize.define('Service', {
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
  base_url: {
    type: DataTypes.STRING(255),
    allowNull: false,
    validate: {
      isUrl: true
    }
  },
  platform: {
    type: DataTypes.ENUM('miniProgram', 'coze', 'web', 'other'),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('active', 'inactive', 'maintenance'),
    defaultValue: 'active',
    allowNull: false
  },
  rate_limit: {
    type: DataTypes.INTEGER,
    defaultValue: 100,
    allowNull: false
  },
  timeout: {
    type: DataTypes.INTEGER,
    defaultValue: 5000,
    allowNull: false
  },
  api_key_required: {
    type: DataTypes.BOOLEAN,
    defaultValue: true,
    allowNull: false
  },
  config: {
    type: DataTypes.JSONB,
    defaultValue: {},
    allowNull: false
  },
  health_check_url: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  version: {
    type: DataTypes.STRING(20),
    defaultValue: '1.0.0',
    allowNull: false
  },
  created_by: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: 'users',
      key: 'id'
    }
  }
}, {
  tableName: 'services'
});

module.exports = Service;
