import { useContext, useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

// 模拟作品数据
const mockWorks = [
  {
    id: 1,
    title: '智能数据分析平台',
    description: '基于AI的企业数据分析解决方案，帮助企业快速挖掘数据价值',
    category: '企业应用',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20data%20analysis%20platform%20dashboard&sign=5bc9c514e54332db6e646159c1e912fe',
    status: 'published',
    createdAt: '2025-03-15T08:30:00Z',
    views: 1250,
    likes: 86
  },
  {
    id: 2,
    title: '自然语言处理API',
    description: '强大的NLP API服务，支持文本分类、情感分析、实体识别等功能',
    category: 'API服务',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Natural%20language%20processing%20API%20interface&sign=2aeb573f774065c74bffc6e0e9252a89',
    status: 'published',
    createdAt: '2025-04-22T14:15:00Z',
    views: 980,
    likes: 64
  },
  {
    id: 3,
    title: '计算机视觉识别系统',
    description: '高精度图像识别与分析系统，适用于工业质检、安防监控等场景',
    category: '企业应用',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Computer%20vision%20recognition%20system&sign=e207974854a9d20cc5a9a6ae819e7126',
    status: 'published',
    createdAt: '2025-05-10T09:25:00Z',
    views: 1560,
    likes: 102
  },
  {
    id: 4,
    title: '智能客服机器人',
    description: '基于大语言模型的智能客服解决方案，提供7x24小时不间断服务',
    category: '企业应用',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20customer%20service%20robot&sign=601eaba2b01a7e83ab894c3374dc69de',
    status: 'draft',
    createdAt: '2025-06-05T11:50:00Z',
    views: 320,
    likes: 18
  },
  {
    id: 5,
    title: 'AI内容生成平台',
    description: '多模态内容生成平台，支持文本、图像、音频等多种内容创作',
    category: '创意工具',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20content%20creation%20platform&sign=19c7387c924ad24c9e3585ac65be95a2',
    status: 'published',
    createdAt: '2025-07-18T16:20:00Z',
    views: 2100,
    likes: 156
  },
  {
    id: 6,
    title: '智能推荐引擎',
    description: '个性化推荐系统，基于用户行为和偏好提供精准推荐服务',
    category: 'API服务',
    imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Intelligent%20recommendation%20engine&sign=f71fa4a94bf6ebf24e1e5c6107644f75',
    status: 'draft',
    createdAt: '2025-08-02T10:10:00Z',
    views: 180,
    likes: 12
  }
];

export default function WorksManagement() {
  const { user, logout } = useContext(AuthContext);
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [worksPerPage] = useState(6);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const fileInputRef = useRef(null);

  useEffect(() => {
    // 模拟获取作品数据
    setTimeout(() => {
      setWorks(mockWorks);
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

  // 处理作品状态变更
  const handleStatusChange = (id) => {
    setLoading(true);
    // 找到要更新的作品
    const workToUpdate = works.find(work => work.id === id);
    
    // 模拟更新作品状态
    setTimeout(() => {
      const updatedWorks = works.map(work => 
        work.id === id 
          ? { ...work, status: work.status === 'published' ? 'draft' : 'published' }
          : work
      );
      setWorks(updatedWorks);
      toast.success(`作品 "${workToUpdate.title}" 状态已更新`);
      setLoading(false);
    }, 800);
  };

  // 处理作品删除
  const handleDeleteWork = (id, title) => {
    if (window.confirm(`确定要删除作品 "${title}" 吗？此操作不可恢复。`)) {
      setLoading(true);
      // 模拟删除作品
      setTimeout(() => {
        const updatedWorks = works.filter(work => work.id !== id);
        setWorks(updatedWorks);
        toast.success(`作品 "${title}" 已删除`);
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
      // 模拟上传成功
      setTimeout(() => {
        toast.success('图片上传成功');
        // 可以在这里更新表单中的图片预览
      }, 1500);
    }
  };

  // 处理表单提交
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // 模拟创建新作品
    setTimeout(() => {
      const newWork = {
        id: works.length + 1,
        title: e.target.title.value,
        description: e.target.description.value,
        category: e.target.category.value,
        imageUrl: 'https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=New%20AI%20project%20showcase&sign=656b5768f2412395522d77b66fb91c0c',
        status: e.target.status.value,
        createdAt: new Date().toISOString(),
        views: 0,
        likes: 0
      };
      
      setWorks([newWork, ...works]);
      setShowUploadModal(false);
      toast.success(`作品 "${newWork.title}" 创建成功`);
      setLoading(false);
    }, 1500);
  };

  // 过滤作品
  const filteredWorks = works.filter(work => 
    work.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    work.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    work.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // 分页逻辑
  const indexOfLastWork = currentPage * worksPerPage;
  const indexOfFirstWork = indexOfLastWork - worksPerPage;
  const currentWorks = filteredWorks.slice(indexOfFirstWork, indexOfLastWork);
  const totalPages = Math.ceil(filteredWorks.length / worksPerPage);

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
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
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
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">作品管理</h1>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">
                    查看和管理公司展示的作品和案例
                  </p>
                </div>
                
                <div className="mt-4 md:mt-0 flex space-x-3">
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <i className="fa-solid fa-search text-slate-400"></i>
                    </div>
                    <input
                      type="text"
                      placeholder="搜索作品..."
                      value={searchTerm}
                      onChange={handleSearch}
                      className="pl-10 pr-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>
                  
                  <button 
                    onClick={() => setShowUploadModal(true)}
                    className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium flex items-center"
                  >
                    <i className="fa-solid fa-plus mr-2"></i> 上传作品
                  </button>
                </div>
              </div>
            </div>
            
            {/* 作品列表 */}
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
            ) : filteredWorks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentWorks.map((work) => (
                  <motion.div
                    key={work.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-md transition-all group"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={work.imageUrl} 
                        alt={work.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          work.status === 'published' 
                            ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' 
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400'
                        }`}>
                          {work.status === 'published' ? '已发布' : '草稿'}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                        {work.title}
                      </h3>
                      
                      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                        {work.description}
                      </p>
                      
                      <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-500 mb-4">
                        <span className="bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-full">
                          {work.category}
                        </span>
                        <span>
                          <i className="fa-solid fa-eye mr-1"></i> {work.views}
                        </span>
                        <span>
                          <i className="fa-solid fa-heart mr-1"></i> {work.likes}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {new Date(work.createdAt).toLocaleDateString()}
                        </span>
                        
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => handleStatusChange(work.id)}
                            className={`px-2 py-1 text-xs rounded ${
                              work.status === 'published' 
                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400 hover:bg-amber-200 dark:hover:bg-amber-800/30' 
                                : 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-800/30'
                            } transition-colors`}
                          >
                            {work.status === 'published' ? '转为草稿' : '发布'}
                          </button>
                          
                          <button className="p-1.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded transition-colors">
                            <i className="fa-solid fa-edit text-xs"></i>
                          </button>
                          
                          <button 
                            onClick={() => handleDeleteWork(work.id, work.title)}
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
              <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden py-20 text-center"><div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-4">
                  <i className="fa-solid fa-search text-2xl"></i>
                </div>
                <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">未找到作品</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-6 max-w-md mx-auto">
                  没有找到与"${searchTerm}"匹配的作品。请尝试其他搜索词或上传新作品。
                </p>
                <button 
                  onClick={() => setShowUploadModal(true)}
                  className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
                >
                  <i className="fa-solid fa-plus mr-2"></i> 上传新作品
                </button>
              </div>
            )}
            
            {/* 分页 */}
            {filteredWorks.length > worksPerPage && (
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
        </div>
      </div>
      
      {/* 上传作品模态框 */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 w-full max-w-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-900 z-10">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">上传新作品</h3>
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
                  作品图片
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
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    作品标题 <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="title"
                    name="title"
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    placeholder="输入作品标题"
                  />
                </div>
                
                <div>
                  <label htmlFor="category" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    作品分类 <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="">选择分类</option>
                    <option value="企业应用">企业应用</option>
                    <option value="API服务">API服务</option>
                    <option value="创意工具">创意工具</option>
                    <option value="行业解决方案">行业解决方案</option>
                    <option value="其他">其他</option>
                  </select>
                </div>
              </div>
              
              <div className="mb-6">
                <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  作品描述 <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                  placeholder="详细描述作品的功能、特点和应用场景"
                ></textarea>
              </div>
              
              <div className="mb-6">
                <label htmlFor="status" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                  发布状态 <span className="text-red-500">*</span>
                </label>
                <select
                  id="status"
                  name="status"
                  required
                  className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="draft">草稿</option>
                  <option value="published">发布</option>
                </select>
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
                    '保存作品'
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