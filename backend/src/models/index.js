const User = require('./User');
const ApiKey = require('./ApiKey');
const Service = require('./Service');
const KnowledgeBase = require('./KnowledgeBase');
const Plugin = require('./Plugin');

// 定义模型关联关系
User.hasMany(ApiKey, { foreignKey: 'user_id', as: 'apiKeys' });
ApiKey.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

User.hasMany(Service, { foreignKey: 'created_by', as: 'createdServices' });
Service.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

User.hasMany(KnowledgeBase, { foreignKey: 'created_by', as: 'createdKnowledgeBases' });
KnowledgeBase.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

User.hasMany(KnowledgeBase, { foreignKey: 'updated_by', as: 'updatedKnowledgeBases' });
KnowledgeBase.belongsTo(User, { foreignKey: 'updated_by', as: 'updater' });

User.hasMany(Plugin, { foreignKey: 'created_by', as: 'createdPlugins' });
Plugin.belongsTo(User, { foreignKey: 'created_by', as: 'creator' });

User.hasMany(Plugin, { foreignKey: 'updated_by', as: 'updatedPlugins' });
Plugin.belongsTo(User, { foreignKey: 'updated_by', as: 'updater' });

module.exports = {
  User,
  ApiKey,
  Service,
  KnowledgeBase,
  Plugin
};
