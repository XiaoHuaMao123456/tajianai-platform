import { useContext, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

// 模拟插件模板数据
const mockPlugins = [
  {
    id: 1,
    name: "数据分析插件",
    description: "用于数据可视化和分析的插件模板",
    category: "数据工具",
    version: "1.2.0",
    status: "active",
    downloads: 1250,
    lastUpdated: "2025-07-20T14:20:00Z",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=data%20analysis%20plugin%20interface&sign=489160a4da528dbc72406ff470ec3e19"
  },
  {
    id: 2,
    name: "文本处理插件",
    description: "提供文本分析和处理功能的插件模板",
    category: "文本工具",
    version: "1.0.5",
    status: "active",
    downloads: 980,
    lastUpdated: "2025-08-10T09:15:00Z",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=text%20processing%20plugin%20interface&sign=7a44794f8e998cad1ff5dd87be21c2a4"
  },
  {
    id: 3,
    name: "图像识别插件",
    description: "用于图像识别和处理的插件模板",
    category: "图像工具",
    version: "2.1.0",
    status: "active",
    downloads: 1560,
    lastUpdated: "2025-08-05T16:40:00Z",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=image%20recognition%20plugin%20interface&sign=924a64ba588daf76511aa067779f2d96"
  },
  {
    id: 4,
    name: "语音合成插件",
    description: "提供语音合成功能的插件模板",
    category: "音频工具",
    version: "0.9.2",
    status: "beta",
    downloads: 320,
    lastUpdated: "2025-08-12T15:30:00Z",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=speech%20synthesis%20plugin%20interface&sign=11abc93966c3401f852ea7ac28d40088"
  },
  {
    id: 5,
    name: "自动化工作流插件",
    description: "用于创建自动化工作流程的插件模板",
    category: "工作流",
    version: "0.5.0",
    status: "development",
    downloads: 120,
    lastUpdated: "2025-08-14T10:10:00Z",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=automation%20workflow%20plugin%20interface&sign=5942d02c2b359e91abcef95a49f42270"
  }
];

export default function PluginTemplateManagement() {
  const { user, logout } = useContext(AuthContext);
  const [plugins, setPlugins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pluginsPerPage] = useState(6);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    // 模拟获取插件模板数据
    setTimeout(() => {
      setPlugins(mockPlugins);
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

  // 处理插件状态变更
  const handleStatusChange = (id) => {
    setLoading(true);
    // 找到要更新的插件
    const pluginToUpdate = plugins.find(plugin => plugin.id === id);
    
    // 模拟更新插件状态
    setTimeout(() => {
      const updatedPlugins = plugins.map(plugin => 
        plugin.id === id 
          ? { ...plugin, status: plugin.status === 'active' ? 'inactive' : 'active' }
          : plugin
      );
      setPlugins(updatedPlugins);
      toast.success(`插件 "${pluginToUpdate.name}" 状态已更新`);
      setLoading(false);
    }, 800);
  };

  // 处理插件删除
  const handleDeletePlugin = (id, name) => {
    if (window.confirm(`确定要删除插件 "${name}" 吗？此操作不可恢复。`)) {
      setLoading(true);
      // 模拟删除插件
      setTimeout(() => {
        const updatedPlugins = plugins.filter(plugin => plugin.id !== id);
        setPlugins(updatedPlugins);
        toast.success(`插件 "${name}" 已删除`);
        setLoading(false);
      }, 800);
    }
  };

  // 处理图片上传
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // 这里应该处理图片上传逻辑
      toast.info(`已选择文件: ${file.name}`);
    }
  };

  // 处理表单提交
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // 模拟创建新插件
    setTimeout(() => {
      const newPlugin = {
        id: plugins.length + 1,
        name: e.target.name.value,
        description: e.target.description.value,
        category: e.target.category.value,
        version: e.target.version.value,
        status: e.target.status.value,
        downloads: 0,
        lastUpdated: new Date().toISOString(),
        imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=new%20plugin%20interface%20design&sign=e457f286ef3af67e5a2ce82d49546066'
      };
      
      setPlugins([newPlugin, ...plugins]);
      setShowUploadModal(false);
      toast.success(`插件 "${newPlugin.name}" 创建成功`);
      setLoading(false);
    }, 1500);
  };

  // 过滤插件
  const filteredPlugins = plugins.filter(plugin => 
    plugin.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    plugin.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    plugin.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 分页逻辑
  const indexOfLastPlugin = currentPage * pluginsPerPage;
  const indexOfFirstPlugin = indexOfLastPlugin - pluginsPerPage;
  const currentPlugins = filteredPlugins.slice(indexOfFirstPlugin, indexOfLastPlugin);
  const totalPages = Math.ceil(filteredPlugins.length / pluginsPerPage);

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
                
                <Link to="/admin/services">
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
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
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
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">插件模板管理</h1>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">
                    管理和维护插件模板库
                  </p>
                </div>
                
                <div className="mt-4 md:mt-0 flex space-x-3">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <i className="fa-solid fa-search text-slate-400"></i>
                    </div>
                    <input
                      type="text"
                      placeholder="搜索插件..."
                      value={searchTerm}
                      onChange={handleSearch}
                      className="pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>
                  
                  <button 
                    onClick={() => setShowUploadModal(true)}
                    className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium flex items-center"
                  >
                    <i className="fa-solid fa-plus mr-2"></i> 添加插件
                  </button>
                </div>
              </div>
            </div>
            
            {/* 插件列表 */}
            {loading ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((item) => (
                  <div key={item} className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden animate-pulse">
                    <div className="h-48 bg-slate-200 dark:bg-slate-800"></div>
                    <div className="p-6">
                      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded w-3/4 mb-3"></div>
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded mb-2"></div>
                      <div className="h-3 bg-slate-200 dark:bg-slate-700 rounded w-5/6 mb-4"></div>
                      <div className="flex justify-between items-center">
                        <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded w-20"></div>
                        <div className="h-8 bg-slate-200 dark:bg-slate-700 rounded w-24"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredPlugins.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentPlugins.map((plugin) => (
                  <motion.div
                    key={plugin.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-md transition-all group"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={plugin.imageUrl} 
                        alt={plugin.name} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          plugin.status === 'active' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                            : plugin.status === 'beta'
                              ? 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400'
                              : 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400'
                        }`}>
                          {plugin.status === 'active' ? '活跃' : plugin.status === 'beta' ? '测试版' : '开发中'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {plugin.name}
                      </h3>
                      
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                        {plugin.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">
                          {plugin.category}
                        </span>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">
                          v{plugin.version}
                        </span>
                        <span className="text-xs bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">
                          <i className="fa-solid fa-download mr-1"></i> {plugin.downloads}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          最后更新: {new Date(plugin.lastUpdated).toLocaleDateString()}
                        </span>
                        
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => handleStatusChange(plugin.id)}
                            className={`px-2 py-1 text-xs rounded ${
                              plugin.status === 'active' 
                                ? 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600' 
                                : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800/30'
                            } transition-colors`}
                          >
                            {plugin.status === 'active' ? '停用' : '启用'}
                          </button>
                          
                          <button className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors">
                            <i className="fa-solid fa-edit text-xs"></i>
                          </button>
                          
                          <button 
                            onClick={() => handleDeletePlugin(plugin.id, plugin.name)}
                            className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors"
                          >
                            <i className="fa-solid fa-trash text-xs"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden py-20 text-center">
                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-4">
                  <i className="fa-solid fa-search text-2xl"></i>
                </div>
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">未找到插件</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                  没有找到与"${searchTerm}"匹配的插件。请尝试其他搜索词或添加新插件。
                </p>
                <button 
                  onClick={() => setShowUploadModal(true)}
                  className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
                >
                  <i className="fa-solid fa-plus mr-2"></i> 添加插件
                </button>
              </div>
            )}
            
            {/* 分页 */}
            {filteredPlugins.length > pluginsPerPage && (
              <div className="mt-8 flex items-center justify-center">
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
          </div>
          
          {/* 添加插件模态框 */}
          {showUploadModal && (
            <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.2 }}
                className="bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
              >
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-900 z-10">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">添加新插件</h3>
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
                  >
                    <i className="fa-solid fa-times"></i>
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="p-6">
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      插件图片
                    </label>
                    <div 
                      className="border-2 border-dashed border-slate-300 dark:border-slate-600 rounded-lg p-8 text-center hover:border-blue-500 dark:hover:border-blue-400 transition-colors cursor-pointer bg-slate-50 dark:bg-slate-800"
                      onClick={() => fileInputRef.current.click()}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageUpload}
                        accept="image/*"
                        className="hidden"
                      />
                      <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-4">
                        <i className="fa-solid fa-cloud-upload-alt text-2xl"></i>
                      </div>
                      <h4 className="text-sm font-medium text-slate-900 dark:text-white mb-1">点击上传图片或拖放文件</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">支持 JPG, PNG, GIF (最大 10MB)</p>
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="version" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      插件版本 <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="version"
                      name="version"
                      type="text"
                      required
                      className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      placeholder="1.0.0"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        插件名称 <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                        placeholder="输入插件名称"
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="version" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        版本号 <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="version"
                        name="version"
                        type="text"
                        required
                        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                        placeholder="例如：1.0.0"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <label htmlFor="category" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        分类 <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="category"
                        name="category"
                        required
                        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      >
                        <option value="">选择分类</option>
                        <option value="数据工具">数据工具</option>
                        <option value="文本工具">文本工具</option>
                        <option value="图像工具">图像工具</option>
                        <option value="音频工具">音频工具</option>
                        <option value="工作流">工作流</option>
                        <option value="其他">其他</option>
                      </select>
                    </div>
                    
                    <div>
                      <label htmlFor="status" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        状态 <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="status"
                        name="status"
                        required
                        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      >
                        <option value="development">开发中</option>
                        <option value="beta">测试版</option>
                        <option value="active">活跃</option>
                      </select>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      插件描述 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      required
                      className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                      placeholder="详细描述插件功能和特点"
                    ></textarea>
                  </div>
                  
                  <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <button
                      type="button"
                      onClick={() => setShowUploadModal(false)}
                      className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-medium"
                    >
                      取消
                    </button>
                    <button
                      type="submit"
                      disabled={loading}
                      className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
                    >
                      {loading ? (
                        <>
                          <i className="fa-solid fa-spinner fa-spin mr-2"></i> 处理中...
                        </>
                      ) : (
                        '创建插件'
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}