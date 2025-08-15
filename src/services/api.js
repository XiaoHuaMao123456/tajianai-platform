// API基础配置
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api';

// 请求拦截器
const request = async (url, options = {}) => {
  const token = localStorage.getItem('token');
  
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  };

  const config = {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  };

  try {
    const response = await fetch(`${API_BASE_URL}${url}`, config);
    
    // 处理HTTP错误
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || `HTTP ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API请求错误:', error);
    throw error;
  }
};

// API服务类
class ApiService {
  // 认证相关
  static async register(userData) {
    return request('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  static async login(credentials) {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  static async getProfile() {
    return request('/auth/profile');
  }

  static async updateProfile(userData) {
    return request('/auth/profile', {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  }

  static async changePassword(passwordData) {
    return request('/auth/change-password', {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
  }

  static async logout() {
    return request('/auth/logout', {
      method: 'POST',
    });
  }

  // API密钥管理
  static async createApiKey(keyData) {
    return request('/api-keys', {
      method: 'POST',
      body: JSON.stringify(keyData),
    });
  }

  static async getApiKeys(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return request(`/api-keys?${queryString}`);
  }

  static async getApiKey(id) {
    return request(`/api-keys/${id}`);
  }

  static async updateApiKey(id, keyData) {
    return request(`/api-keys/${id}`, {
      method: 'PUT',
      body: JSON.stringify(keyData),
    });
  }

  static async deleteApiKey(id) {
    return request(`/api-keys/${id}`, {
      method: 'DELETE',
    });
  }

  static async regenerateApiKey(id) {
    return request(`/api-keys/${id}/regenerate`, {
      method: 'POST',
    });
  }

  // 管理员API密钥管理
  static async getAllApiKeys(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return request(`/api-keys/admin/all?${queryString}`);
  }

  static async updateApiKeyStatus(id, status) {
    return request(`/api-keys/admin/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  // 服务管理
  static async getServices(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return request(`/services?${queryString}`);
  }

  static async createService(serviceData) {
    return request('/services', {
      method: 'POST',
      body: JSON.stringify(serviceData),
    });
  }

  static async updateService(id, serviceData) {
    return request(`/services/${id}`, {
      method: 'PUT',
      body: JSON.stringify(serviceData),
    });
  }

  static async deleteService(id) {
    return request(`/services/${id}`, {
      method: 'DELETE',
    });
  }

  // 知识库管理
  static async getKnowledgeBases(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return request(`/knowledge?${queryString}`);
  }

  static async createKnowledgeBase(knowledgeData) {
    return request('/knowledge', {
      method: 'POST',
      body: JSON.stringify(knowledgeData),
    });
  }

  static async updateKnowledgeBase(id, knowledgeData) {
    return request(`/knowledge/${id}`, {
      method: 'PUT',
      body: JSON.stringify(knowledgeData),
    });
  }

  static async deleteKnowledgeBase(id) {
    return request(`/knowledge/${id}`, {
      method: 'DELETE',
    });
  }

  // 插件管理
  static async getPlugins(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return request(`/plugins?${queryString}`);
  }

  static async createPlugin(pluginData) {
    return request('/plugins', {
      method: 'POST',
      body: JSON.stringify(pluginData),
    });
  }

  static async updatePlugin(id, pluginData) {
    return request(`/plugins/${id}`, {
      method: 'PUT',
      body: JSON.stringify(pluginData),
    });
  }

  static async deletePlugin(id) {
    return request(`/plugins/${id}`, {
      method: 'DELETE',
    });
  }

  // 用户管理（管理员）
  static async getUsers(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return request(`/users?${queryString}`);
  }

  static async updateUserStatus(id, status) {
    return request(`/users/${id}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
    });
  }

  static async deleteUser(id) {
    return request(`/users/${id}`, {
      method: 'DELETE',
    });
  }

  // 统计信息
  static async getDashboardStats() {
    return request('/dashboard/stats');
  }

  static async getApiUsageStats(params = {}) {
    const queryString = new URLSearchParams(params).toString();
    return request(`/stats/api-usage?${queryString}`);
  }
}

// 错误处理工具
export const handleApiError = (error) => {
  if (error.message.includes('401')) {
    // 清除本地存储的认证信息
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    // 重定向到登录页
    window.location.href = '/login';
    return '登录已过期，请重新登录';
  }
  
  if (error.message.includes('403')) {
    return '权限不足';
  }
  
  if (error.message.includes('404')) {
    return '请求的资源不存在';
  }
  
  if (error.message.includes('500')) {
    return '服务器内部错误，请稍后重试';
  }
  
  return error.message || '请求失败，请稍后重试';
};

export default ApiService;
