import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

// 模拟知识库数据
const mockKnowledgeItems = [
  {
    id: 1,
    title: "API调用指南",
    category: "文档",
    status: "published",
    author: "管理员",
    createdAt: "2025-03-15T08:30:00Z",
    views: 1250,
    lastUpdated: "2025-07-20T14:20:00Z"
  },
  {
    id: 2,
    title: "常见问题解答",
    category: "FAQ",
    status: "published",
    author: "管理员",
    createdAt: "2025-04-22T14:15:00Z",
    views: 980,
    lastUpdated: "2025-08-10T09:15:00Z"
  },
  {
    id: 3,
    title: "数据安全与隐私政策",
    category: "政策",
    status: "published",
    author: "管理员",
    createdAt: "2025-05-10T09:25:00Z",
    views: 850,
    lastUpdated: "2025-05-10T09:25:00Z"
  },
  {
    id: 4,
    title: "API错误码说明",
    category: "文档",
    status: "published",
    author: "管理员",
    createdAt: "2025-06-05T11:50:00Z",
    views: 1560,
    lastUpdated: "2025-08-05T16:40:00Z"
  },
  {
    id: 5,
    title: "企业版功能介绍",
    category: "产品",
    status: "draft",
    author: "管理员",
    createdAt: "2025-07-18T16:20:00Z",
    views: 120,
    lastUpdated: "2025-07-25T10:10:00Z"
  },
  {
    id: 6,
    title: "SDK使用教程",
    category: "教程",
    status: "published",
    author: "管理员",
    createdAt: "2025-08-02T10:10:00Z",
    views: 320,
    lastUpdated: "2025-08-12T15:30:00Z"
  },
  {
    id: 7,
    title: "服务等级协议(SLA)",
    category: "政策",
    status: "review",
    author: "管理员",
    createdAt: "2025-08-10T13:40:00Z",
    views: 45,
    lastUpdated: "2025-08-10T13:40:00Z"
  }
];

export default function KnowledgeBaseManagement() {
  const { user, logout } = useContext(AuthContext);
  const [knowledgeItems, setKnowledgeItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [sortField, setSortField] = useState('createdAt');
  const [sortDirection, setSortDirection] = useState('desc');
  const [showAddModal, setShowAddModal] = useState(false);

  useEffect(() => {
    // 模拟获取知识库数据
    setTimeout(() => {
      setKnowledgeItems(mockKnowledgeItems);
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

  // 处理状态变更
  const handleStatusChange = (id) => {
    setLoading(true);
    // 找到要更新的项目
    const itemToUpdate = knowledgeItems.find(item => item.id === id);
    
    // 模拟更新状态
    setTimeout(() => {
      const updatedItems = knowledgeItems.map(item => {
        if (item.id === id) {
          // 循环切换状态：草稿 -> 审核中 -> 已发布 -> 草稿
          let newStatus;
          switch(item.status) {
            case 'draft':
              newStatus = 'review';
              break;
            case 'review':
              newStatus = 'published';
              break;
            case 'published':
              newStatus = 'draft';
              break;
            default:
              newStatus = item.status;
          }
          return { ...item, status: newStatus };
        }
        return item;
      });
      setKnowledgeItems(updatedItems);
      toast.success(`知识库 "${itemToUpdate.title}" 状态已更新`);
      setLoading(false);
    }, 800);
  };

  // 处理删除
  const handleDeleteItem = (id, title) => {
    if (window.confirm(`确定要删除知识库 "${title}" 吗？此操作不可恢复。`)) {
      setLoading(true);
      // 模拟删除项目
      setTimeout(() => {
        const updatedItems = knowledgeItems.filter(item => item.id !== id);
        setKnowledgeItems(updatedItems);
        toast.success(`知识库 "${title}" 已删除`);
        setLoading(false);
      }, 800);
    }
  };

  // 过滤和排序知识库项目
  const filteredItems = knowledgeItems
    .filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.status.toLowerCase().includes(searchTerm.toLowerCase())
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
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredItems.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);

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
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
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
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">知识库管理</h1>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">
                    管理帮助文档、API文档和其他知识库内容
                  </p>
                </div>
                
                <div className="mt-4 md:mt-0 flex space-x-3">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <i className="fa-solid fa-search text-slate-400"></i>
                    </div>
                    <input
                      type="text"
                      placeholder="搜索知识库..."
                      value={searchTerm}
                      onChange={handleSearch}
                      className="pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>
                  
                  <button 
                    onClick={() => setShowAddModal(true)}
                    className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium flex items-center"
                  >
                    <i className="fa-solid fa-plus mr-2"></i> 添加内容
                  </button>
                </div>
              </div>
            </div>
            
            {/* 知识库列表 */}
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden">
              {loading ? (
                <div className="py-20 text-center">
                  <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl mb-4"></i>
                  <p className="text-slate-600 dark:text-slate-400">加载知识库数据中...</p>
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
                            onClick={() => handleSort('title')}
                          >
                            <div className="flex items-center">
                              <span>标题</span>
                              {sortField === 'title' && (
                                <i className={`fa-solid fa-chevron-${sortDirection === 'asc' ? 'up' : 'down'} ml-1 text-xs`}></i>
                              )}
                            </div>
                          </th>
                          <th 
                            scope="col" 
                            className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                            onClick={() => handleSort('category')}
                          >
                            <div className="flex items-center">
                              <span>分类</span>
                              {sortField === 'category' && (
                                <i className={`fa-solid fa-chevron-${sortDirection === 'asc' ? 'up' : 'down'} ml-1 text-xs`}></i>
                              )}
                            </div>
                          </th>
                          <th 
                            scope="col" 
                            className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                            onClick={() => handleSort('status')}
                          >
                            <div className="flex items-center">
                              <span>状态</span>
                              {sortField === 'status' && (
                                <i className={`fa-solid fa-chevron-${sortDirection === 'asc' ? 'up' : 'down'} ml-1 text-xs`}></i>
                              )}
                            </div>
                          </th>
                          <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            作者
                          </th>
                          <th 
                            scope="col" 
                            className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                            onClick={() => handleSort('views')}
                          >
                            <div className="flex items-center">
                              <span>浏览量</span>
                              {sortField === 'views' && (
                                <i className={`fa-solid fa-chevron-${sortDirection === 'asc' ? 'up' : 'down'} ml-1 text-xs`}></i>
                              )}
                            </div>
                          </th>
                          <th 
                            scope="col" 
                            className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer hover:text-blue-600 dark:hover:text-blue-400"
                            onClick={() => handleSort('lastUpdated')}
                          >
                            <div className="flex items-center">
                              <span>最后更新</span>
                              {sortField === 'lastUpdated' && (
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
                        {filteredItems.length > 0 ? (
                          currentItems.map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                              <td className="px-6 py-4 whitespace-nowrap">
                                <input type="checkbox" className="rounded text-blue-600 dark:text-blue-400 focus:ring-blue-500 border-slate-300 dark:border-slate-600" />
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm font-medium text-slate-900 dark:text-white">{item.title}</div>
                                <div className="text-xs text-slate-500 dark:text-slate-400">ID: {item.id}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-slate-600 dark:text-slate-400">{item.category}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <button 
                                  onClick={() => handleStatusChange(item.id)}
                                  className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                    item.status === 'published' 
                                      ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800/30' 
                                      : item.status === 'review'
                                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 hover:bg-amber-200 dark:hover:bg-amber-800/30'
                                        : 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-600'
                                  } transition-colors`}
                                >
                                  {item.status === 'published' ? '已发布' : item.status === 'review' ? '审核中' : '草稿'}
                                </button>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-slate-600 dark:text-slate-400">{item.author}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-slate-600 dark:text-slate-400">{item.views}</div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-slate-600 dark:text-slate-400">
                                  {new Date(item.lastUpdated).toLocaleString()}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 mr-3">
                                  <i className="fa-solid fa-eye"></i>
                                </button>
                                <button className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 mr-3">
                                  <i className="fa-solid fa-edit"></i>
                                </button>
                                <button 
                                  onClick={() => handleDeleteItem(item.id, item.title)}
                                  className="text-red-600 dark:text-red-400 hover:text-red-700 dark:hover:text-red-300"
                                >
                                  <i className="fa-solid fa-trash"></i>
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan="9" className="px-6 py-12 text-center">
                              <div className="flex flex-col items-center">
                                <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mb-4">
                                  <i className="fa-solid fa-search text-2xl"></i>
                                </div>
                                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">未找到知识库内容</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 max-w-md">
                                  没有找到与"${searchTerm}"匹配的知识库内容。请尝试其他搜索词或添加新内容。
                                </p>
                              </div>
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                  
                  {/* 分页 */}
                  {filteredItems.length > itemsPerPage && (
                    <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
                      <div className="text-sm text-slate-600 dark:text-slate-400">
                        显示 {indexOfFirstItem + 1} 到 {Math.min(indexOfLastItem, filteredItems.length)} 条，共 {filteredItems.length} 条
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
      
      {/* 添加知识库内容模态框 */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}className="bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 w-full max-w-2xl"
          >
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">添加知识库内容</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            
            <form className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="knowledgeTitle" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    标题 <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="knowledgeTitle"
                    name="knowledgeTitle"
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    placeholder="输入标题"
                  />
                </div>
                
                <div>
                  <label htmlFor="knowledgeCategory" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    分类 <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="knowledgeCategory"
                    name="knowledgeCategory"
                    required
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="">选择分类</option>
                    <option value="文档">文档</option>
                    <option value="FAQ">FAQ</option>
                    <option value="政策">政策</option>
                    <option value="产品">产品</option>
                    <option value="教程">教程</option>
                  </select>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="version" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    版本
                  </label>
                  <input
                    id="version"
                    name="version"
                    type="text"
                    defaultValue="1.0.0"
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="knowledgeStatus" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  状态 <span className="text-red-500">*</span>
                </label>
                <select
                  id="knowledgeStatus"
                  name="knowledgeStatus"
                  required
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="draft">草稿</option>
                  <option value="review">审核中</option>
                  <option value="published">已发布</option>
                </select>
              </div>
              
              <div className="mb-6">
                <label htmlFor="knowledgeContent" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  内容 <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="knowledgeContent"
                  name="knowledgeContent"
                  rows={8}
                  required
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  placeholder="输入内容..."
                ></textarea>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-medium"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
                >
                  保存内容
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}