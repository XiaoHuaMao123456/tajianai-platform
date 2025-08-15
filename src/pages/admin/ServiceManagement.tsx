import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { z } from 'zod';

// 定义API服务验证schema
const serviceSchema = z.object({
  name: z.string().min(2, '服务名称至少2个字符').max(50, '服务名称最多50个字符'),
  description: z.string().max(200, '描述最多200个字符').optional(),
  baseUrl: z.string().url('请输入有效的URL'),
  platform: z.enum(['miniProgram', 'coze', 'web', 'other']),
  status: z.enum(['active', 'inactive']),
  rateLimit: z.number().int().min(10, '限流至少10次/分钟').max(1000, '限流最多1000次/分钟'),
  timeout: z.number().int().min(1000, '超时至少1000毫秒').max(30000, '超时最多30000毫秒'),
  apiKeyRequired: z.boolean()
});

type ServiceFormData = z.infer<typeof serviceSchema>;

// 模拟API服务数据
const mockServices = [
  {
    id: 1,
    name: '用户认证服务',
    description: '提供用户登录和认证功能',
    baseUrl: 'https://api.tajianai.com/auth',
    platform: 'miniProgram',
    platformName: '小程序',
    status: 'active',
    rateLimit: 100,
    timeout: 5000,
    apiKeyRequired: true,
    createdAt: '2025-03-15T08:30:00Z',
    updatedAt: '2025-07-20T14:20:00Z',
    requestCount: 12500
  },
  {
    id: 2,
    name: '智能问答服务',
    description: '提供AI智能问答功能',
    baseUrl: 'https://api.tajianai.com/qa',
    platform: 'coze',
    platformName: '扣子',
    status: 'active',
    rateLimit: 50,
    timeout: 10000,
    apiKeyRequired: true,
    createdAt: '2025-04-22T14:15:00Z',
    updatedAt: '2025-08-10T09:15:00Z',
    requestCount: 8200
  },
  {
    id: 3,
    name: '数据分析服务',
    description: '提供数据统计和分析功能',
    baseUrl: 'https://api.tajianai.com/analytics',
    platform: 'web',
    platformName: '网站',
    status: 'inactive',
    rateLimit: 200,
    timeout: 8000,
    apiKeyRequired: false,
    createdAt: '2025-05-10T09:25:00Z',
    updatedAt: '2025-05-10T09:25:00Z',
    requestCount: 0
  }
];

export default function ServiceManagement() {
  const { user, logout } = useContext(AuthContext);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [servicesPerPage] = useState(5);
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const [showFormModal, setShowFormModal] = useState(false);
  const [currentService, setCurrentService] = useState(null);
  const [formData, setFormData] = useState<ServiceFormData>({
    name: '',
    description: '',
    baseUrl: '',
    platform: 'miniProgram',
    status: 'active',
    rateLimit: 100,
    timeout: 5000,
    apiKeyRequired: true
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    // 模拟获取服务数据
    setTimeout(() => {
      setServices(mockServices);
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

  // 处理表单字段变化
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // 清除对应字段的错误信息
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // 打开添加服务模态框
  const handleAddService = () => {
    setCurrentService(null);
    setFormData({
      name: '',
      description: '',
      baseUrl: '',
      platform: 'miniProgram',
      status: 'active',
      rateLimit: 100,
      timeout: 5000,
      apiKeyRequired: true
    });
    setErrors({});
    setShowFormModal(true);
  };

  // 打开编辑服务模态框
  const handleEditService = (service) => {
    setCurrentService(service);
    setFormData({
      name: service.name,
      description: service.description || '',
      baseUrl: service.baseUrl,
      platform: service.platform,
      status: service.status,
      rateLimit: service.rateLimit,
      timeout: service.timeout,
      apiKeyRequired: service.apiKeyRequired
    });
    setErrors({});
    setShowFormModal(true);
  };

  // 处理服务状态变更
  const handleStatusChange = (id) => {
    setLoading(true);
    // 找到要更新的服务
    const serviceToUpdate = services.find(service => service.id === id);
    
    // 模拟更新服务状态
    setTimeout(() => {
      const updatedServices = services.map(service => 
        service.id === id 
          ? { ...service, status: service.status === 'active' ? 'inactive' : 'active' }
          : service
      );
      setServices(updatedServices);
      toast.success(`服务 "${serviceToUpdate.name}" 状态已更新`);
      setLoading(false);
    }, 800);
  };

  // 处理服务删除
  const handleDeleteService = (id, name) => {
    if (window.confirm(`确定要删除服务 "${name}" 吗？此操作不可恢复。`)) {
      setLoading(true);
      // 模拟删除服务
      setTimeout(() => {
        const updatedServices = services.filter(service => service.id !== id);
        setServices(updatedServices);
        toast.success(`服务 "${name}" 已删除`);
        setLoading(false);
      }, 800);
    }
  };

  // 处理表单提交
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 表单验证
    const result = serviceSchema.safeParse(formData);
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
    
    try {
      // 模拟保存服务
      setTimeout(() => {
        if (currentService) {
          // 更新现有服务
          const updatedServices = services.map(service => 
            service.id === currentService.id 
              ? { 
                  ...service, 
                  ...formData,
                  platformName: getPlatformName(formData.platform),
                  updatedAt: new Date().toISOString()
                }
              : service
          );
          setServices(updatedServices);
          toast.success(`服务 "${formData.name}" 已更新`);
        } else {
          // 创建新服务
          const newService = {
            id: services.length + 1,
            ...formData,
            platformName: getPlatformName(formData.platform),
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            requestCount: 0
          };
          
          setServices([newService, ...services]);
          toast.success(`服务 "${formData.name}" 创建成功`);
        }
        
        setShowFormModal(false);
        setIsSubmitting(false);
      }, 1200);
    } catch (error) {
      toast.error('保存失败，请稍后重试');
      setIsSubmitting(false);
    }
  };

  // 获取平台名称
  const getPlatformName = (platform) => {
    const platformMap = {
      'miniProgram': '小程序',
      'coze': '扣子',
      'web': '网站',
      'other': '其他'
    };
    return platformMap[platform] || '其他';
  };

  // 获取平台样式类
  const getPlatformClass = (platform) => {
    const classMap = {
      'miniProgram': 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      'coze': 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
      'web': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
      'other': 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300'
    };
    return classMap[platform] || 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
  };

  // 过滤和排序服务
  const filteredServices = services
    .filter(service => 
      service.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      service.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.platformName.toLowerCase().includes(searchTerm.toLowerCase())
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
  const indexOfLastService = currentPage * servicesPerPage;
  const indexOfFirstService = indexOfLastService - servicesPerPage;
  const currentServices = filteredServices.slice(indexOfFirstService, indexOfLastService);
  const totalPages = Math.ceil(filteredServices.length / servicesPerPage);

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
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <i className="fa-solid fa-key w-5 text-center mr-3"></i>
                    <span>密钥管理</span>
                  </div>
                </Link>
                
                <Link to="/admin/service-management">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
                    <i className="fa-solid fa-server w-5 text-center mr-3"></i>
                    <span>API服务管理</span>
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
            {/* 页面标题和操作 */}
            <div className="mb-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div>
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">API服务管理</h1>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">
                    配置和管理面向不同平台的API服务
                  </p>
                </div>
                
                <div className="mt-4 md:mt-0 flex space-x-3">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <i className="fa-solid fa-search text-slate-400"></i>
                    </div>
                    <input
                      type="text"
                      placeholder="搜索服务..."
                      value={searchTerm}
                      onChange={handleSearch}
                      className="pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>
                  
                  <button 
                    onClick={handleAddService}
                    className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium flex items-center"
                  >
                    <i className="fa-solid fa-plus mr-2"></i> 添加服务
                  </button>
                </div>
              </div>
            </div>
            
            {/* 服务列表 */}
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              {loading ? (
                <div className="py-20 text-center">
                  <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl mb-4"></i>
                  <p className="text-slate-600 dark:text-slate-400">加载服务数据中...</p>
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
                          <th 
                            scope="col" 
                            className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                            onClick={() => handleSort('name')}
                          >
                            <div className="flex items-center">
                              <span>服务名称</span>
                              {sortField === 'name' && (
                                <i className={`fa-solid fa-chevron-${sortDirection === 'asc' ? 'up' : 'down'} ml-1 text-xs`}></i>
                              )}
                            </div>
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            平台
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            基础URL
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            状态
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            请求次数
                          </th>
                          <th 
                            scope="col" 
                            className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                            onClick={() => handleSort('createdAt')}
                          >
                            <div className="flex items-center">
                              <span>创建时间</span>
                              {sortField === 'createdAt' && (
                                <i className={`fa-solid fa-chevron-${sortDirection === 'asc' ? 'up' : 'down'} ml-1 text-xs`}></i>
                              )}
                            </div>
                          </th>
                          <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            操作
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white dark:bg-slate-900 divide-y divide-slate-200 dark:divide-slate-700">
                        {filteredServices.length > 0 ? (
                          currentServices.map((service) => (
                            <tr key={service.id} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <input type="checkbox" className="rounded text-blue-600 dark:text-blue-400 focus:ring-blue-500 border-slate-300 dark:border-slate-600" />
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-slate-900 dark:text-white">{service.name}</div>
                                <div className="text-xs text-slate-500 dark:text-slate-400">{service.description || '-'}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getPlatformClass(service.platform)}`}>
                                  {service.platformName}
                                </span>
                              </td>
                              <td className="px-6 py-4">
                                <div className="text-sm text-slate-600 dark:text-slate-400 truncate max-w-xs">{service.baseUrl}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <button 
                                  onClick={() => handleStatusChange(service.id)}
                                  className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    service.status === 'active' 
                                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800/30' 
                                      : 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                                  } transition-colors`}
                                >
                                  {service.status === 'active' ? '活跃' : '已停用'}
                                </button>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-slate-600 dark:text-slate-400">{service.requestCount.toLocaleString()}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                  {new Date(service.createdAt).toLocaleString()}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button 
                                  onClick={() => handleEditService(service)}
                                  className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mr-3"
                                >
                                  <i className="fa-solid fa-edit"></i>
                                </button>
                                <button 
                                  onClick={() => handleDeleteService(service.id, service.name)}
                                  className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                                >
                                  <i className="fa-solid fa-trash"></i>
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="8" className="px-6 py-12 text-center">
                              <div className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mb-4">
                                  <i className="fa-solid fa-server text-2xl"></i>
                                </div>
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">未找到服务</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
                                  没有找到与"${searchTerm}"匹配的服务。请尝试其他搜索词或添加新服务。
                                </p>
                                <button 
                                  onClick={handleAddService}
                                  className="mt-4 px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
                                >
                                  <i className="fa-solid fa-plus mr-2"></i> 添加服务
                                </button>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                  
                  {/* 分页 */}
                  {filteredServices.length > servicesPerPage && (
                    <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        显示 {indexOfFirstService + 1} 到 {Math.min(indexOfLastService, filteredServices.length)} 条，共 {filteredServices.length} 条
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
      
      {/* 添加/编辑服务模态框 */}
      {showFormModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-900 z-10">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {currentService ? '编辑API服务' : '添加API服务'}
              </h3>
              <button
                onClick={() => setShowFormModal(false)}
                className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    服务名称 <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border ${
                      errors.name 
                        ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                        : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                    } rounded-lg focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white`}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="platform" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    目标平台 <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="platform"
                    name="platform"
                    value={formData.platform}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="miniProgram">小程序</option>
                    <option value="coze">扣子</option>
                    <option value="web">网站</option>
                    <option value="other">其他</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label htmlFor="baseUrl" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  基础URL <span className="text-red-500">*</span>
                </label>
                <input
                  id="baseUrl"
                  name="baseUrl"
                  type="url"
                  value={formData.baseUrl}
                  onChange={handleChange}
                  className={`w-full px-4 py-2 border ${
                    errors.baseUrl 
                      ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                      : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                  } rounded-lg focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white`}
                  placeholder="https://api.example.com"
                />
                {errors.baseUrl && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.baseUrl}</p>
                )}
              </div>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  服务描述
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={3}
                  value={formData.description}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  placeholder="简要描述服务功能和用途"
                ></textarea>
                {errors.description && (
                  <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.description}</p>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="rateLimit" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    限流 (次/分钟) <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="rateLimit"
                    name="rateLimit"
                    type="number"
                    value={formData.rateLimit}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border ${
                      errors.rateLimit 
                        ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                      : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                    } rounded-lg focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white`}
                  />
                  {errors.rateLimit && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.rateLimit}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="timeout" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    超时时间 (毫秒) <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="timeout"
                    name="timeout"
                    type="number"
                    value={formData.timeout}
                    onChange={handleChange}
                    className={`w-full px-4 py-2 border ${
                      errors.timeout 
                        ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                      : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                    } rounded-lg focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white`}
                  />
                  {errors.timeout && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.timeout}</p>
                  )}
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="status" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    服务状态 <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="active">活跃</option>
                    <option value="inactive">已停用</option>
                  </select>
                </div>
                
                <div className="flex items-end">
                  <div className="flex items-center">
                    <input
                      id="apiKeyRequired"
                      name="apiKeyRequired"
                      type="checkbox"
                      checked={formData.apiKeyRequired}
                      onChange={handleChange}
                      className="h-4 w-4 text-blue-600 dark:text-blue-400 focus:ring-blue-500 border-slate-300 dark:border-slate-600 rounded"
                    />
                    <label htmlFor="apiKeyRequired" className="ml-2 block text-sm text-slate-700 dark:text-slate-300">
                      需要API密钥
                    </label>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowFormModal(false)}
                  className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-medium"
                >
                  取消
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-80 disabled:cursor-not-allowed text-sm font-medium"
                >
                  {isSubmitting ? (
                    <>
                      <i className="fa-solid fa-spinner fa-spin mr-2"></i> 保存中...
                    </>
                  ) : (
                    <>
                      <i className="fa-solid fa-save mr-2"></i> 保存服务
                    </>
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