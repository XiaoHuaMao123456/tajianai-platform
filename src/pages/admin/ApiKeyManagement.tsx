import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// 模拟API密钥数据
const mockApiKeys = [
  {
    id: 'key_1234567890abcdef',
    userId: 2,
    username: '张三',
    email: 'zhang@example.com',
    name: '默认密钥',
    createdAt: '2025-05-15T08:30:00Z',
    expiresAt: '2026-05-15T08:30:00Z',
    status: 'active',
    usage: {
      today: 128,
      month: 3542,
      total: 12540
    }
  },
  {
    id: 'key_abcdef1234567890',
    userId: 3,
    username: '李四',
    email: 'li@example.com',
    name: '项目A密钥',
    createdAt: '2025-06-22T14:15:00Z',
    expiresAt: '2026-06-22T14:15:00Z',
    status: 'active',
    usage: {
      today: 85,
      month: 2100,
      total: 7850
    }
  },
  {
    id: 'key_9876543210fedcba',
    userId: 5,
    username: '王五',
    email: 'wang@example.com',
    name: '企业API密钥',
    createdAt: '2025-04-10T09:25:00Z',
    expiresAt: '2026-04-10T09:25:00Z',
    status: 'active',
    usage: {
      today: 256,
      month: 8750,
      total: 32450
    }
  },
  {
    id: 'key_fedcba0987654321',
    userId: 6,
    username: '赵六',
    email: 'zhao@example.com',
    name: '测试密钥',
    createdAt: '2025-07-05T11:50:00Z',
    expiresAt: '2026-07-05T11:50:00Z',
    status: 'revoked',
    usage: {
      today: 0,
      month: 150,
      total: 850
    }
  },
  {
    id: 'key_1122334455aabbcc',
    userId: 5,
    username: '王五',
    email: 'wang@example.com',
    name: '数据分析密钥',
    createdAt: '2025-06-18T16:20:00Z',
    expiresAt: '2026-06-18T16:20:00Z',
    status: 'active',
    usage: {
      today: 156,
      month: 4200,
      total: 15600
    }
  },
  {
    id: 'key_aabbccddeeff1122',
    userId: 8,
    username: '钱七',
    email: 'qian@example.com',
    name: '移动应用密钥',
    createdAt: '2025-07-22T10:10:00Z',
    expiresAt: '2026-07-22T10:10:00Z',
    status: 'active',
    usage: {
      today: 42,
      month: 850,
      total: 850
    }
  },
  {
    id: 'key_dddeeefff112233',
    userId: 7,
    username: '孙八',
    email: 'sun@example.com',
    name: '开发密钥',
    createdAt: '2025-05-03T13:40:00Z',
    expiresAt: '2026-05-03T13:40:00Z',
    status: 'revoked',
    usage: {
      today: 0,
      month: 0,
      total: 3200
    }
  },
  {
    id: 'key_778899aabbccddee',
    userId: 2,
    username: '张三',
    email: 'zhang@example.com',
    name: '备用密钥',
    createdAt: '2025-07-12T15:15:00Z',
    expiresAt: '2026-07-12T15:15:00Z',
    status: 'active',
    usage: {
      today: 12,
      month: 320,
      total: 320
    }
  }
];

// 模拟API使用统计数据
const apiUsageData = [
  { name: '张三', usage: 12540 },
  { name: '李四', usage: 7850 },
  { name: '王五', usage: 48050 },
  { name: '赵六', usage: 850 },
  { name: '钱七', usage: 850 },
  { name: '孙八', usage: 3200 },
];

export default function AdminApiKeyManagement() {
  const { user, logout } = useContext(AuthContext);
  const [apiKeys, setApiKeys] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [keysPerPage] = useState(5);
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');

  useEffect(() => {
    // 模拟获取API密钥数据
    setTimeout(() => {
      setApiKeys(mockApiKeys);
      setLoading(false);
    }, 800);
  }, []);

  // 检查用户是否为管理员
  useEffect(() => {
    if (user && user.role !== 'admin') {
      toast.error('您没有管理员权限');
      logout();
    }
  }, [user, logout]);

  // 处理搜索
  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // 重置到第一页
  };

  // 处理排序
  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  // 处理密钥状态变更
  const handleStatusChange = (id) => {
    setLoading(true);
    // 模拟更新密钥状态
    setTimeout(() => {
      const updatedKeys = apiKeys.map(key => 
        key.id === id 
          ? { ...key, status: key.status === 'active' ? 'revoked' : 'active' }
          : key
      );
      setApiKeys(updatedKeys);
      toast.success(`API密钥状态已更新`);
      setLoading(false);
    }, 800);
  };

  // 处理密钥删除
  const handleDeleteKey = (id, name) => {
    if (window.confirm(`确定要删除API密钥 "${name}" 吗？此操作不可恢复。`)) {
      setLoading(true);
      // 模拟删除密钥
      setTimeout(() => {
        const updatedKeys = apiKeys.filter(key => key.id !== id);
        setApiKeys(updatedKeys);
        toast.success(`API密钥 "${name}" 已删除`);
        setLoading(false);
      }, 800);
    }
  };

  // 过滤和排序密钥
  const filteredKeys = apiKeys
    .filter(key => 
      key.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      key.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      key.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      key.id.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (a[sortField] < b[sortField]) {
        return sortDirection === 'asc' ? -1 : 1;
      }
      if (a[sortField] > b[sortField]) {
        return sortDirection === 'asc' ? 1 : -1;
      }
      return 0;
    });

  // 分页逻辑
  const indexOfLastKey = currentPage * keysPerPage;
  const indexOfFirstKey = indexOfLastKey - keysPerPage;
  const currentKeys = filteredKeys.slice(indexOfFirstKey, indexOfLastKey);
  const totalPages = Math.ceil(filteredKeys.length / keysPerPage);

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl mb-4"></i>
          <p className="text-slate-600 dark:text-slate-400">验证管理员权限中...</p>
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
              
              <span className="text-sm font-medium text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2 py-1 rounded">管理员模式</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative group">
                <button className="flex items-center space-x-2 focus:outline-none">
                  <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400 font-medium">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                  <span className="hidden md:inline-block text-sm font-medium text-slate-700 dark:text-slate-300">
                    {user.username} (管理员)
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

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* 侧边导航 */}
          <div className="lg:w-1/5">
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden sticky top-24">
              <div className="p-4 bg-slate-50 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700">
                <h3 className="font-medium text-slate-900 dark:text-white">管理菜单</h3>
              </div>
              
              <nav className="p-2">
                <Link to="/admin/dashboard">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <i className="fa-solid fa-tachometer-alt w-5 text-center mr-3"></i>
                    <span>控制台</span>
                  </div>
                </Link>
                
                <Link to="/admin/users">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <i className="fa-solid fa-users w-5 text-center mr-3"></i>
                    <span>用户管理</span>
                  </div>
                </Link>
                
                <Link to="/admin/works">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <i className="fa-solid fa-image w-5 text-center mr-3"></i>
                    <span>作品管理</span>
                  </div>
                </Link>
                
                <Link to="/admin/api-keys">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                    <i className="fa-solid fa-key w-5 text-center mr-3"></i>
                    <span>密钥管理</span>
                  </div>
                </Link>
                
                <Link to="/admin/settings">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <i className="fa-solid fa-cog w-5 text-center mr-3"></i>
                    <span>系统设置</span>
                  </div>
                </Link>
              </nav>
            </div>
          </div>
          
          {/* 主内容区 */}
          <div className="lg:w-4/5">
            {/* 页面标题和操作 */}
            <div className="mb-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">API密钥管理</h1>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">
                    查看和管理所有用户的API密钥
                  </p>
                </div>
                
                <div className="mt-4 md:mt-0">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <i className="fa-solid fa-search text-slate-400"></i>
                    </div>
                    <input
                      type="text"
                      placeholder="搜索密钥、用户或邮箱..."
                      value={searchTerm}
                      onChange={handleSearch}
                      className="pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>
                </div>
              </div>
            </div>
            
            {/* API使用统计图表 */}
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden mb-8">
              <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">用户API使用统计</h2>
              </div>
              <div className="p-6">
                {loading ? (
                  <div className="h-64 flex items-center justify-center">
                    <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl"></i>
                  </div>
                ) : (
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={apiUsageData} margin={{ top: 5, right: 30, left: 20, bottom: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                        <XAxis dataKey="name" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip formatter={(value) => [`${value} 次`, '调用次数']} />
                        <Bar dataKey="usage" name="总调用次数" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </div>
            </div>
            
            {/* API密钥列表 */}
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              {loading ? (
                <div className="py-20 text-center">
                  <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl mb-4"></i>
                  <p className="text-slate-600 dark:text-slate-400">加载API密钥数据中...</p>
                </div>
              ) : (
                <>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-700">
                      <thead className="bg-slate-50 dark:bg-slate-800">
                        <tr>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider w-12">
                            <input type="checkbox" className="rounded text-blue-600 dark:text-blue-400 focus:ring-blue-500 border-slate-300 dark:border-slate-600" />
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            API密钥
                          </th>
                          <th 
                            scope="col" 
                            className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                            onClick={() => handleSort('username')}
                          >
                            <div className="flex items-center">
                              <span>用户</span>
                              {sortField === 'username' && (
                                <i className={`fa-solid fa-chevron-${sortDirection === 'asc' ? 'up' : 'down'} ml-1 text-xs`}></i>
                              )}
                            </div>
                          </th>
                          <th 
                            scope="col" 
                            className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                            onClick={() => handleSort('createdAt')}
                          >
                            <div className="flex items-center">
                              <span>创建日期</span>
                              {sortField === 'createdAt' && (
                                <i className={`fa-solid fa-chevron-${sortDirection === 'asc' ? 'up' : 'down'} ml-1 text-xs`}></i>
                              )}
                            </div>
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            状态
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            本月调用
                          </th>
                          <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            操作
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-700">
                        {filteredKeys.length > 0 ? (
                          currentKeys.map((key) => (
                            <tr key={key.id} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <input type="checkbox" className="rounded text-blue-600 dark:text-blue-400 focus:ring-blue-500 border-slate-300 dark:border-slate-600" />
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded font-mono text-sm text-slate-700 dark:text-slate-300 mr-2">
                                    {key.id.substring(0, 8)}...{key.id.substring(key.id.length - 4)}
                                  </div>
                                  <span className="text-xs text-slate-500 dark:text-slate-400">
                                    {key.name}
                                  </span>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 font-medium mr-3">
                                    {key.username.charAt(0).toUpperCase()}
                                  </div>
                                  <div>
                                    <div className="text-sm font-medium text-slate-900 dark:text-white">{key.username}</div>
                                    <div className="text-xs text-slate-500 dark:text-slate-400">{key.email}</div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                  {new Date(key.createdAt).toLocaleString()}
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-500">
                                  有效期至 {new Date(key.expiresAt).toLocaleDateString()}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <button 
                                  onClick={() => handleStatusChange(key.id)}
                                  className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    key.status === 'active' 
                                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800/30' 
                                      : 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-800/30'
                                  } transition-colors`}
                                >
                                  {key.status === 'active' ? '活跃' : '已吊销'}
                                </button>{" "}
                                {new Date(key.expiresAt) < new Date() && (
                                  <span className="px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400">
                                    已过期
                                  </span>
                                )}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-slate-600 dark:text-slate-400">{key.usage.month}</div>
                                <div className="text-xs text-slate-500 dark:text-slate-500">
                                  总计: {key.usage.total}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mr-3">
                                  <i className="fa-solid fa-eye"></i>
                                </button>
                                <button 
                                  onClick={() => handleStatusChange(key.id)}
                                  className={`mr-3 ${
                                    key.status === 'active' 
                                      ? 'text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300' 
                                      : 'text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300'
                                  }`}
                                >
                                  {key.status === 'active' ? (
                                    <i className="fa-solid fa-ban"></i>
                                  ) : (
                                    <i className="fa-solid fa-check"></i>
                                  )}
                                </button>
                                <button
                                  onClick={() => handleDeleteKey(key.id, key.name)}
                                  className="text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400"
                                >
                                  <i className="fa-solid fa-trash"></i>
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="7" className="px-6 py-12 text-center">
                              <div className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mb-4">
                                  <i className="fa-solid fa-key text-2xl"></i>
                                </div>
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">未找到API密钥</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md mx-auto">
                                  没有找到与搜索条件匹配的API密钥。请尝试其他搜索词或查看所有密钥。
                                </p>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                  
                  {/* 分页 */}
                  {filteredKeys.length > keysPerPage && (
                    <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        显示 {indexOfFirstKey + 1} 到 {Math.min(indexOfLastKey, filteredKeys.length)} 条，共 {filteredKeys.length} 条
                      </div>
                      
                      <div className="flex space-x-1">
                        <button
                          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                          disabled={currentPage === 1}
                          className={`px-3 py-1 rounded text-sm ${
                            currentPage === 1
                              ? 'text-slate-400 bg-slate-100 dark:bg-slate-800 cursor-not-allowed'
                              : 'text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors'
                          }`}
                        >
                          <i className="fa-solid fa-chevron-left text-xs"></i>
                        </button>
                        
                        {[...Array(totalPages)].map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentPage(index + 1)}
                            className={`px-3 py-1 rounded text-sm ${
                              currentPage === index + 1
                                ? 'text-white bg-blue-600 dark:bg-blue-500'
                                : 'text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors'
                            }`}
                          >
                            {index + 1}
                          </button>
                        ))}
                        
                        <button
                          onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                          disabled={currentPage === totalPages}
                          className={`px-3 py-1 rounded text-sm ${
                            currentPage === totalPages
                              ? 'text-slate-400 bg-slate-100 dark:bg-slate-800 cursor-not-allowed'
                              : 'text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 transition-colors'
                          }`}
                        >
                          <i className="fa-solid fa-chevron-right text-xs"></i>
                        </button>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}