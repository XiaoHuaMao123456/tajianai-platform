import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { z } from 'zod';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// 定义API密钥表单验证schema
const apiKeySchema = z.object({
  name: z.string().min(3, '名称至少3个字符').max(30, '名称最多30个字符')
});

// 模拟API密钥数据
const mockApiKeys = [
  {
    id: 'key_1234567890abcdef',
    name: '默认密钥',
    createdAt: '2025-07-15T10:30:00Z',
    expiresAt: '2026-07-15T10:30:00Z',
    status: 'active',
    usage: {
      today: 128,
      month: 3542,
      total: 12540
    }
  }
];

// 模拟使用统计数据
const usageData = [
  { name: '1日', usage: 85 },
  { name: '5日', usage: 120 },
  { name: '10日', usage: 95 },
  { name: '15日', usage: 150 },
  { name: '20日', usage: 110 },
  { name: '25日', usage: 135 },
  { name: '今天', usage: 128 },
];

export default function ApiKeyManagement() {
  const { user, logout } = useContext(AuthContext);
  const [apiKeys, setApiKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [formData, setFormData] = useState({ name: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // 模拟获取API密钥数据
    setTimeout(() => {
      setApiKeys(mockApiKeys);
      setLoading(false);
    }, 800);
  }, []);

  const handleCopyKey = (keyId) => {
    navigator.clipboard.writeText(keyId).then(() => {
      setCopied(keyId);
      setTimeout(() => setCopied(null), 2000);
      toast.success('API密钥已复制到剪贴板');
    }).catch(err => {
      console.error('无法复制文本: ', err);
      toast.error('复制失败，请手动复制');
    });
  };

  const handleRegenerateKey = (id) => {
    if (window.confirm('确定要重新生成此API密钥吗？旧密钥将立即失效。')) {
      setLoading(true);
      // 模拟重新生成API密钥
      setTimeout(() => {
        const updatedKeys = apiKeys.map(key => 
          key.id === id 
            ? { ...key, id: `key_${Math.random().toString(36).substring(2, 18)}`, createdAt: new Date().toISOString() }
            : key
        );
        setApiKeys(updatedKeys);
        toast.success('API密钥已重新生成');
        setLoading(false);
      }, 1000);
    }
  };

  const handleDeleteKey = (id) => {
    if (window.confirm('确定要删除此API密钥吗？此操作不可恢复。')) {
      setLoading(true);
      // 模拟删除API密钥
      setTimeout(() => {
        const updatedKeys = apiKeys.filter(key => key.id !== id);
        setApiKeys(updatedKeys);
        toast.success('API密钥已删除');
        setLoading(false);
      }, 1000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // 清除对应字段的错误信息
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // 表单验证
    const result = apiKeySchema.safeParse(formData);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const errorMessages = {};
      
      for (const [field, messages] of Object.entries(fieldErrors)) {
        if (messages && messages.length > 0) {
          errorMessages[field] = messages[0];
        }
      }
      
      setErrors(errorMessages);
      return;
    }
    
    setIsSubmitting(true);
    
    // 模拟创建API密钥
    setTimeout(() => {
      const newKey = {
        id: `key_${Math.random().toString(36).substring(2, 18)}`,
        name: formData.name,
        createdAt: new Date().toISOString(),
        expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
        status: 'active',
        usage: {
          today: 0,
          month: 0,
          total: 0
        }
      };
      
      setApiKeys([...apiKeys, newKey]);
      setShowCreateModal(false);
      setFormData({ name: '' });
      toast.success('API密钥创建成功');
      setIsSubmitting(false);
    }, 1500);
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl mb-4"></i>
          <p className="text-slate-600 dark:text-slate-400">加载中...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* 顶部导航栏 */}
      <header className="sticky top-0 z-40 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center mr-8">
                <i className="fa-solid fa-brain text-blue-600 dark:text-blue-400 text-xl mr-2"></i>
                <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">塔尖AI</span>
              </Link>
              
              <nav className="hidden md:flex space-x-6">
                <Link to="/dashboard" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">控制台</Link>
                <Link to="/profile" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">个人资料</Link>
                <Link to="/api-keys" className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 px-1 py-4 text-sm font-medium">API密钥</Link>
                <Link to="/docs" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">文档中心</Link>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => toast.info('通知功能即将上线')}
                className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <i className="fa-regular fa-bell"></i>
              </button>
              
              <div className="relative group">
                <button className="flex items-center space-x-2 focus:outline-none">
                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-medium">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:inline-block text-sm font-medium text-slate-700 dark:text-slate-300">
                    {user.username}
                  </span>
                  <i className="fa-solid fa-chevron-down text-xs text-slate-500 dark:text-slate-400"></i>
                </button>
                
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-lg shadow-lg py-1 z-50 border border-slate-200 dark:border-slate-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform origin-top-right group-hover:scale-100 scale-95">
                  <Link 
                    to="/profile" 
                    className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    <i className="fa-regular fa-user mr-2"></i>个人资料
                  </Link>
                  <Link 
                    to="/settings" 
                    className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    <i className="fa-solid fa-cog mr-2"></i>设置
                  </Link>
                  <div className="border-t border-slate-200 dark:border-slate-700 my-1"></div>
                  <button
                    onClick={logout}
                    className="block w-full text-left px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-700"
                  >
                    <i className="fa-solid fa-sign-out-alt mr-2"></i>退出登录
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 页面标题和操作按钮 */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">API密钥管理</h1>
            <p className="mt-1 text-slate-600 dark:text-slate-400">
              创建和管理用于访问塔尖AI API的密钥
            </p>
          </div>
          
          <button
            onClick={() => setShowCreateModal(true)}
            className="mt-4 md:mt-0 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium flex items-center"
          >
            <i className="fa-solid fa-plus mr-2"></i> 创建新密钥
          </button>
        </div>
        
        {/* API密钥统计 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">活跃密钥</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">{loading ? <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400"></i> : apiKeys.length}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">可用于API访问的密钥</p>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">本月调用</p>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
              {loading ? <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400"></i> : apiKeys.reduce((sum, key) => sum + key.usage.month, 0)}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">API调用总次数</p>
          </div>
          
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">使用趋势</p>
            <h3 className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">
              <i className="fa-solid fa-arrow-up mr-1"></i> 12.5%
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">较上月增长</p>
          </div>
        </div>
        
        {/* API密钥列表 */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden mb-8">
          <div className="p-6 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">API密钥列表</h2>
          </div>
          
          {loading ? (
            <div className="py-20 text-center">
              <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl mb-4"></i>
              <p className="text-slate-600 dark:text-slate-400">加载API密钥中...</p>
            </div>
          ) : apiKeys.length === 0 ? (
            <div className="py-20 text-center">
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-4">
                <i className="fa-solid fa-key text-2xl"></i>
              </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">暂无API密钥</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                您还没有创建任何API密钥。创建一个密钥以开始使用塔尖AI API。
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
              >
                创建第一个密钥
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                <thead className="bg-slate-50 dark:bg-slate-800">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">名称</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">API密钥</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">创建日期</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">状态</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">本月调用</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">操作</th>
                  </tr>
                </thead>
                <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-700">
                  {apiKeys.map((key) => (
                    <tr key={key.id} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-slate-900 dark:text-white">{key.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-700 dark:text-slate-300 font-mono">
                          {key.id.substring(0, 8)}...{key.id.substring(key.id.length - 4)}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {new Date(key.createdAt).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                          key.status === 'active' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                          {key.status === 'active' ? '活跃' : '已过期'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-slate-600 dark:text-slate-400">{key.usage.month}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <button
                          onClick={() => handleCopyKey(key.id)}
                          className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mr-3"
                          title="复制密钥"
                        >
                          {copied === key.id ? (
                            <i className="fa-solid fa-check"></i>
                          ) : (
                            <i className="fa-regular fa-copy"></i>
                          )}
                        </button>
                        <button
                          onClick={() => handleRegenerateKey(key.id)}
                          className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 mr-3"
                          title="重新生成"
                        >
                          <i className="fa-solid fa-sync-alt"></i>
                        </button>
                        <button
                          onClick={() => handleDeleteKey(key.id)}
                          className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                          title="删除"
                        >
                          <i className="fa-solid fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
        
        {/* 使用统计图表 */}
        {apiKeys.length > 0 && !loading && (
          <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">API使用统计</h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">过去30天的API调用趋势</p>
            </div>
            <div className="p-6">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={usageData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(255, 255, 255, 0.95)', 
                        border: '1px solid #e2e8f0',
                        borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }} 
                    />
                    <Line 
                      type="monotone" 
                      dataKey="usage" 
                      stroke="#3b82f6" 
                      strokeWidth={2}
                      dot={{ r: 4 }}
                      activeDot={{ r: 6 }}
                      name="调用次数"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </main>
      
      {/* 创建API密钥模态框 */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 w-full max-w-md"
          >
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">创建新API密钥</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6">
              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  密钥名称
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 rounded-lg border ${
                    errors.name 
                      ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                      : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                  } bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none transition-colors`}
                  placeholder="输入密钥名称（例如：我的应用密钥）"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
                )}
              </div>
              
              <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-3 mb-6">
                <div className="flex">
                  <i className="fa-solid fa-info-circle text-amber-500 dark:text-amber-400 mt-0.5 mr-3"></i>
                  <p className="text-sm text-amber-800 dark:text-amber-300">
                    API密钥是访问塔尖AI API的重要凭证，请妥善保管。不要与他人共享您的密钥。
                  </p>
                </div>
              </div>
              
              <div className="flex space-x-3">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-medium"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
                >
                  {isSubmitting ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin mr-2"></i> 创建中...
                    </>
                  ) : (
                    '创建密钥'
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}