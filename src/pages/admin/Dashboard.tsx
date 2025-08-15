import { useContext, useState, useEffect } from 'react';
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';

import { toast } from 'sonner';

// 模拟访问量数据
const visitorData = [
  { name: '1月', visitors: 1200, pageViews: 3500 },
  { name: '2月', visitors: 1900, pageViews: 5200 },
  { name: '3月', visitors: 1500, pageViews: 4800 },
  { name: '4月', visitors: 2800, pageViews: 7500 },
  { name: '5月', visitors: 2200, pageViews: 6300 },
  { name: '6月', visitors: 3500, pageViews: 9200 },
];

// 模拟用户类型分布数据
const userTypeData = [
  { name: '普通用户', value: 85 },
  { name: '企业用户', value: 10 },
  { name: '管理员', value: 5 },
];

// 模拟API使用数据
const apiUsageData = [
  { name: '智能分析', usage: 45 },
  { name: '自然语言', usage: 30 },
  { name: '计算机视觉', usage: 25 },
];

// 模拟服务使用数据
const serviceUsageData = [
  { name: 'API调用', usage: 12500 },
  { name: '知识库访问', usage: 8200 },
  { name: '插件下载', usage: 3800 },
  { name: '服务订阅', usage: 1500 },
];

// 模拟收入数据
const revenueData = [
  { name: '1月', revenue: 15000 },
  { name: '2月', revenue: 22000 },
  { name: '3月', revenue: 18000 },
  { name: '4月', revenue: 32000 },
  { name: '5月', revenue: 28000 },
  { name: '6月', revenue: 45000 },
];

// 颜色配置
const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];

export default function AdminDashboard() {
  const { user, logout } = useContext(AuthContext);
  const [loading, setLoading] = useState(true);
  
  // 模拟数据加载
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);
  
  // 检查用户是否为管理员
  useEffect(() => {
    if (user && user.role !== 'admin') {
      toast.error('您没有管理员权限');
      logout();
    }
  }, [user, logout]);
  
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
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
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
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <i className="fa-solid fa-key w-5 text-center mr-3"></i>
                    <span>密钥管理</span>
                  </div>
                </Link>
                
                <Link to="/admin/service-management">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <i className="fa-solid fa-server w-5 text-center mr-3"></i>
                    <span>服务管理</span>
                  </div>
                </Link>
                
                <Link to="/admin/knowledge">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <i className="fa-solid fa-book w-5 text-center mr-3"></i>
                    <span>知识库管理</span>
                  </div>
                </Link>
                
                <Link to="/admin/plugins">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <i className="fa-solid fa-puzzle-piece w-5 text-center mr-3"></i>
                    <span>插件模板管理</span>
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
            {/* 页面标题 */}
            <div className="mb-8">
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">管理控制台</h1>
              <p className="mt-1 text-slate-600 dark:text-slate-400">
                网站数据概览和管理功能
              </p>
            </div>
            
            {/* 统计卡片 */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">总访问量</p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">31,400</h3>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-2 flex items-center"><i className="fa-solid fa-arrow-up mr-1"></i> 12.5% 较上月
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                    <i className="fa-solid fa-eye text-xl"></i>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">注册用户</p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">1,250</h3>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-2 flex items-center">
                      <i className="fa-solid fa-arrow-up mr-1"></i> 8.3% 较上月
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center text-purple-600 dark:text-purple-400">
                    <i className="fa-solid fa-user-plus text-xl"></i>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">API密钥</p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">842</h3>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-2 flex items-center">
                      <i className="fa-solid fa-arrow-up mr-1"></i> 15.2% 较上月
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center text-amber-600 dark:text-amber-400">
                    <i className="fa-solid fa-key text-xl"></i>
                  </div>
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">作品数量</p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mt-1">48</h3>
                    <p className="text-sm text-green-600 dark:text-green-400 mt-2 flex items-center">
                      <i className="fa-solid fa-arrow-up mr-1"></i> 5.3% 较上月
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                    <i className="fa-solid fa-image text-xl"></i>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 图表区域 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
               {/* 访问量趋势图表 */}
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">网站访问趋势</h2>
                </div>
                <div className="p-6">
                  {loading ? (
                    <div className="h-64 flex items-center justify-center">
                      <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl"></i>
                    </div>
                  ) : (
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={visitorData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="name" stroke="#94a3b8" />
                          <YAxis stroke="#94a3b8" />
                          <Tooltip />
                          <Legend />
                          <Line 
                            type="monotone" 
                            dataKey="visitors" 
                            name="独立访客" 
                            stroke="#3b82f6" 
                            strokeWidth={2}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                          />
                          <Line 
                            type="monotone" 
                            dataKey="pageViews" 
                            name="页面浏览量" 
                            stroke="#8b5cf6" 
                            strokeWidth={2}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                          />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </div>
              
              {/* 收入趋势图表 */}
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">收入趋势</h2>
                </div>
                <div className="p-6">
                  {loading ? (
                    <div className="h-64 flex items-center justify-center">
                      <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl"></i>
                    </div>
                  ) : (
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={revenueData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="name" stroke="#94a3b8" />
                          <YAxis stroke="#94a3b8" />
                          <Tooltip formatter={(value) => [`¥${value}`, '收入']} />
                          <Bar dataKey="revenue" name="月收入" fill="#10b981" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
             {/* 服务使用分布图表 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">API服务使用情况</h2>
                </div>
                <div className="p-6">
                  {loading ? (
                    <div className="h-64 flex items-center justify-center">
                      <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl"></i>
                    </div>
                  ) : (
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={apiUsageData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                          <XAxis dataKey="name" stroke="#94a3b8" />
                          <YAxis stroke="#94a3b8" />
                          <Tooltip formatter={(value) => [`${value}%`, '使用率']} />
                          <Bar dataKey="usage" name="服务使用率" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                            {apiUsageData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                  <h2 className="text-lg font-bold text-slate-900 dark:text-white">服务使用分布</h2>
                </div>
                <div className="p-6">
                  {loading ? (
                    <div className="h-64 flex items-center justify-center">
                      <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl"></i>
                    </div>
                  ) : (
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={serviceUsageData}
                            cx="50%"
                            cy="50%"
                            labelLine={false}
                            outerRadius={100}
                            fill="#8884d8"
                            dataKey="usage"
                            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          >
                            {serviceUsageData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip formatter={(value) => [`${value}`, '使用量']} />
                        </PieChart>
                      </ResponsiveContainer>
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* 最近活动 */}
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">最近活动</h2>
                <button className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium">
                  查看全部 <i className="fa-solid fa-chevron-right ml-1 text-xs"></i>
                </button>
              </div>
              
              <div className="divide-y divide-slate-200 dark:divide-slate-700">
                {[
                  { action: '注册了新账户', user: '张三', time: '刚刚', type: 'user' },
                  { action: '申请了API密钥', user: '李四', time: '10分钟前', type: 'key' },
                  { action: '上传了新作品', user: '王五', time: '30分钟前', type: 'work' },
                  { action: '创建了新服务', user: '管理员', time: '1小时前', type: 'service' },
                  { action: '添加了知识库内容', user: '管理员', time: '2小时前', type: 'knowledge' },
                  { action: '上传了插件模板', user: '管理员', time: '3小时前', type: 'plugin' },
                  { action: '登录了系统', user: '赵六', time: '4小时前', type: 'user' },
                  { action: '重新生成了API密钥', user: '钱七', time: '5小时前', type: 'key' },
                ].map((activity, index) => (
                  <div key={index} className="p-4 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <div className="flex items-start">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${
                        activity.type === 'user' 
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' 
                          : activity.type === 'key'
                            ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400'
                            : activity.type === 'work'
                              ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                              : activity.type === 'service'
                                ? 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'
                                : activity.type === 'knowledge'
                                  ? 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'
                                  : 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400'
                      }`}>
                        {activity.type === 'user' ? (
                          <i className="fa-solid fa-user"></i>
                        ) : activity.type === 'key' ? (
                          <i className="fa-solid fa-key"></i>
                        ) : activity.type === 'work' ? (
                          <i className="fa-solid fa-image"></i>
                        ) : activity.type === 'service' ? (
                          <i className="fa-solid fa-server"></i>
                        ) : activity.type === 'knowledge' ? (
                          <i className="fa-solid fa-book"></i>
                        ) : (
                          <i className="fa-solid fa-puzzle-piece"></i>
                        )}
                      </div>
                      <div>
                        <p className="text-sm text-slate-700 dark:text-slate-300">
                          <span className="font-medium">{activity.user}</span> {activity.action}
                        </p><p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{activity.time}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}