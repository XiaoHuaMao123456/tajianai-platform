import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

// 模拟API密钥数据
const mockApiKeys = [
  {
    id: 'key_123456',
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
  { name: '1月', usage: 1200 },
  { name: '2月', usage: 1900 },
  { name: '3月', usage: 1500 },
  { name: '4月', usage: 2800 },
  { name: '5月', usage: 2200 },
  { name: '6月', usage: 3500 },
];

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [apiKey, setApiKey] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    // 检查用户是否已有API密钥（模拟API调用）
    setTimeout(() => {
      // 这里模拟从API获取数据
      if (mockApiKeys.length > 0) {
        setHasApiKey(true);
        setApiKey(mockApiKeys[0]);
      }
    }, 800);
  }, []);

  const handleCopyKey = () => {
    if (!apiKey) return;
    
    // 复制API密钥到剪贴板
    navigator.clipboard.writeText(apiKey.id).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('API密钥已复制到剪贴板');
    }).catch(err => {
      console.error('无法复制文本: ', err);
      toast.error('复制失败，请手动复制');
    });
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
                <Link to="/dashboard" className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 px-1 py-4 text-sm font-medium">控制台</Link>
                <Link to="/profile" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">个人资料</Link>
                <Link to="/api-keys" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">API密钥</Link>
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
        {/* 页面标题 */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">欢迎回来，{user.username}！</h1>
          <p className="mt-1 text-slate-600 dark:text-slate-400">
            这里是您的账户控制台，您可以管理您的个人信息和API密钥。
          </p>
        </div>
        
        {/* 状态卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">账户状态</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">活跃</h3>
                <p className="text-sm text-green-600 dark:text-green-400 mt-2 flex items-center">
                  <i className="fa-solid fa-check-circle mr-1"></i>
                  所有服务正常
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                <i className="fa-solid fa-user-check text-xl"></i>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">API密钥</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  {hasApiKey ? '已创建' : '未创建'}
                </h3>
                <Link to="/api-keys">
                  <p className="text-sm text-blue-600 dark:text-blue-400 mt-2 flex items-center hover:underline">
                    {hasApiKey ? '查看详情' : '立即创建'}
                    <i className="fa-solid fa-arrow-right ml-1 text-xs"></i>
                  </p>
                </Link>
              </div>
              <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                <i className="fa-solid fa-key text-xl"></i>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">本月使用量</p>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">
                  {hasApiKey ? '1.25k' : '0'}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2">
                  {hasApiKey ? '调用次数' : '创建密钥后开始统计'}
                </p>
              </div>
              <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                <i className="fa-solid fa-chart-line text-xl"></i>
              </div>
            </div>
          </motion.div>
        </div>
        
        {/* 主要内容区 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 左侧内容 - API密钥卡片 */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <div className="flex justify-between items-center">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">API密钥管理</h2>
                  <Link to="/api-keys">
                    <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
                      管理密钥 <i className="fa-solid fa-chevron-right ml-1 text-xs"></i>
                    </button>
                  </Link>
                </div>
              </div>
              
              {hasApiKey ? (
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-medium text-slate-900 dark:text-white">{apiKey.name}</h3>
                      <p className="text-sm text-slate-500 dark:text-slate-400">创建于 {new Date(apiKey.createdAt).toLocaleDateString()}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      apiKey.status === 'active' 
                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                        : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                      {apiKey.status === 'active' ? '活跃' : '已过期'}
                    </span>
                  </div>
                  
                  <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4 flex items-center justify-between mb-4">
                    <code className="text-sm font-mono text-slate-700 dark:text-slate-300 truncate">
                      {apiKey.id.substring(0, 8)}...{apiKey.id.substring(apiKey.id.length - 4)}
                    </code>
                    <button 
                      onClick={handleCopyKey}
                      className="px-3 py-1 bg-blue-600 dark:bg-blue-500 text-white text-xs rounded hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors flex items-center"
                    >
                      {copied ? (
                        <>
                          <i className="fa-solid fa-check mr-1"></i> 已复制
                        </>
                      ) : (
                        <>
                          <i className="fa-regular fa-copy mr-1"></i> 复制密钥
                        </>
                      )}
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-center text-sm">
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">今日调用</p>
                      <p className="font-medium text-slate-900 dark:text-white">{apiKey.usage.today}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">本月调用</p>
                      <p className="font-medium text-slate-900 dark:text-white">{apiKey.usage.month}</p>
                    </div>
                    <div>
                      <p className="text-slate-500 dark:text-slate-400">总调用</p>
                      <p className="font-medium text-slate-900 dark:text-white">{apiKey.usage.total}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center">
                  <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-4">
                    <i className="fa-solid fa-key text-2xl"></i>
                  </div>
                  <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">您还没有API密钥</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                    创建API密钥以开始使用塔尖AI的API服务，享受强大的人工智能能力。
                  </p>
                  <Link to="/api-keys">
                    <button className="px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium">
                      创建API密钥
                    </button>
                  </Link>
                </div>
              )}
            </div>
          </div>
          
          {/* 右侧内容 - 快速访问和提示 */}
          <div className="space-y-6">
            {/* 快速访问 */}
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700">
              <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">快速访问</h2>
              </div>
              <div className="p-2">
                <Link to="/profile">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mr-3">
                      <i className="fa-regular fa-user"></i>
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">个人资料</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">查看和编辑您的个人信息</p>
                    </div>
                  </div>
                </Link>
                
                <Link to="/api-keys">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400 mr-3">
                      <i className="fa-solid fa-key"></i>
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">API密钥</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">管理您的API访问密钥</p>
                    </div>
                  </div>
                </Link>
                
                <Link to="/billing">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 mr-3">
                      <i className="fa-solid fa-credit-card"></i>
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white"> billing</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">查看和管理您的订阅</p>
                    </div>
                  </div>
                </Link>
                
                <Link to="/docs">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400 mr-3">
                      <i className="fa-solid fa-book"></i>
                    </div>
                    <div>
                      <p className="font-medium text-slate-900 dark:text-white">文档中心</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">API文档和使用指南</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
            
            {/* 使用提示 */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl border border-blue-100 dark:border-blue-800 p-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mr-4">
                  <i className="fa-solid fa-lightbulb"></i>
                </div>
                <div>
                  <h3 className="font-medium text-slate-900 dark:text-white mb-2">使用提示</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                    塔尖AI API v2.0已发布，带来更快的响应速度和更丰富的功能。立即升级体验！
                  </p>
                  <Link to="/docs/v2">
                    <button className="text-sm text-blue-600 dark:text-blue-400 font-medium hover:underline">
                      了解更多 <i className="fa-solid fa-arrow-right ml-1 text-xs"></i>
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}