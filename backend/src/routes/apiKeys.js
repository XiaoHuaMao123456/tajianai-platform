const express = require('express');
const router = express.Router();
const apiKeyController = require('../controllers/apiKeyController');
const { authenticateToken, requireRole } = require('../middleware/auth');

// 用户API密钥管理
router.post('/', authenticateToken, apiKeyController.createApiKey);
router.get('/', authenticateToken, apiKeyController.getUserApiKeys);
router.get('/:id', authenticateToken, apiKeyController.getApiKey);
router.put('/:id', authenticateToken, apiKeyController.updateApiKey);
router.delete('/:id', authenticateToken, apiKeyController.deleteApiKey);
router.post('/:id/regenerate', authenticateToken, apiKeyController.regenerateApiKey);

// 管理员API密钥管理
router.get('/admin/all', authenticateToken, requireRole('admin'), apiKeyController.getAllApiKeys);
router.put('/admin/:id/status', authenticateToken, requireRole('admin'), apiKeyController.updateApiKeyStatus);

module.exports = router;
