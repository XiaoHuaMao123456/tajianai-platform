import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useContext } from 'react';
import { AuthContext } from '@/contexts/authContext';

// 定义业务生态数据
const businessEcosystem = [
  {
    id: 1,
    title: "智能数据分析",
    description: "利用AI技术深度分析企业数据，提供精准决策支持",
    icon: "fa-chart-line",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20data%20analysis%20dashboard%20interface%20modern%20design&sign=e73bbad052ee6537e9b890ddaed86e7b"
  },
  {
    id: 2,
    title: "自然语言处理",
    description: "先进的NLP技术，实现智能客服、文本分析和语言翻译",
    icon: "fa-comments",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Natural%20language%20processing%20AI%20interface&sign=20202f911ed2ae93a3213291be29f08e"
  },
  {
    id: 3,
    title: "计算机视觉",
    description: "图像识别与处理技术，赋能工业检测、安防监控等领域",
    icon: "fa-eye",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Computer%20vision%20AI%20technology%20application&sign=bb22e1c060a2a45754af1faa42f68af0"
  }
];

// 定义技术优势数据
const technicalAdvantages = [
  {
    title: "算法领先",
    description: "自主研发核心算法，性能超越行业平均水平30%以上"
  },
  {
    title: "数据安全",
    description: "采用端到端加密技术，确保客户数据安全与隐私保护"
  },
  {
    title: "灵活部署",
    description: "支持云端、边缘端多种部署方式，满足不同场景需求"
  },
  {
    title: "持续迭代",
    description: "每周更新模型，每月推出新功能，保持技术领先性"
  }
];

export default function Home() {
  const { user } = useContext(AuthContext);
  const { isAuthenticated } = useContext(AuthContext);
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 text-slate-900 dark:text-slate-100">
      {/* 导航栏 */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200 dark:border-slate-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center">
                <i className="fa-solid fa-brain text-blue-600 dark:text-blue-400 text-2xl mr-2"></i>
                <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">塔尖AI</span>
              </Link>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              <Link to="/" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">首页</Link>
              <Link to="/about" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">关于我们</Link>
              <Link to="/products" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">产品服务</Link>
              <Link to="/cases" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">案例展示</Link>
              <Link to="/contact" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">联系我们</Link>
            </nav>
            
               <div className="flex items-center space-x-4">
                 {isAuthenticated ? (
                   <>
                     <Link to="/dashboard">
                       <button className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium">
                         控制台
                       </button>
                     </Link>
                     {user?.role === 'admin' && (
                       <Link to="/admin/dashboard">
                         <button className="px-4 py-2 bg-red-600 dark:bg-red-500 text-white rounded-lg hover:bg-red-700 dark:hover:bg-red-600 transition-colors text-sm font-medium">
                           管理后台
                         </button>
                       </Link>
                     )}
                   </>
                 ) : (
                   <>
                     <Link to="/login">
                       <button className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-medium">
                         登录
                       </button>
                     </Link>
                     <Link to="/register">
                       <button className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium">
                         注册
                       </button>
                     </Link>
                   </>
                 )}
                 <button className="md:hidden text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                   <i className="fa-solid fa-bars"></i>
                 </button>
               </div>
          </div>
        </div>
      </header>

      <main>
        {/* 英雄区域 */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-900 dark:to-indigo-950 z-0"></div>
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.1),transparent_40%)] dark:bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.05),transparent_40%)] z-0"></div>
          
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                  <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400 bg-clip-text text-transparent">塔尖AI</span>
                  <br />
                  <span>引领人工智能未来</span>
                </h1>
                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 mb-8 leading-relaxed">
                  我们提供领先的人工智能解决方案，赋能企业数字化转型，
                  创造智能化未来。
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link to="/register">
                    <button className="px-8 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-all transform hover:scale-105 text-base font-medium shadow-lg shadow-blue-500/20">
                      立即开始
                    </button>
                  </Link>
                  <Link to="/products">
                    <button className="px-8 py-3 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-all transform hover:scale-105 text-base font-medium">
                      了解产品
                    </button>
                  </Link>
                </div>
              </motion.div>
            </div>
            
            <div className="mt-16 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="rounded-xl overflow-hidden shadow-2xl shadow-blue-500/5 dark:shadow-blue-900/10 border border-slate-200 dark:border-slate-700"
              >
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=AI%20technology%20concept%20illustration%20modern%20digital%20gradient%20colors&sign=1242eae37b7f05d244f8f3a9f0a4133d" 
                  alt="AI技术概念图" 
                  className="w-full h-auto"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 关于我们 */}
        <section className="py-20 bg-white dark:bg-slate-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">关于塔尖AI</h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg">
                我们致力于通过人工智能技术推动企业数字化转型，
                为各行业提供创新的AI解决方案
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6">
                  <i className="fa-solid fa-lightbulb text-blue-600 dark:text-blue-400 text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">我们的使命</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  通过人工智能技术赋能企业创新，推动产业升级，创造更大价值
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6">
                  <i className="fa-solid fa-eye text-blue-600 dark:text-blue-400 text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">我们的愿景</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  成为全球领先的AI解决方案提供商，引领人工智能技术发展方向
                </p>
              </div>
              
              <div className="bg-slate-50 dark:bg-slate-800 rounded-xl p-8 border border-slate-200 dark:border-slate-700 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-6">
                  <i className="fa-solid fa-heart text-blue-600 dark:text-blue-400 text-2xl"></i>
                </div>
                <h3 className="text-xl font-semibold mb-3">我们的价值观</h3>
                <p className="text-slate-600 dark:text-slate-300">
                  创新、诚信、合作、卓越，以客户为中心，创造可持续价值
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 业务生态 */}
        <section className="py-20 bg-slate-50 dark:bg-slate-800">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">业务生态</h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg">
                我们构建了全面的AI业务生态系统，为不同行业提供专业解决方案
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {businessEcosystem.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white dark:bg-slate-900 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-slate-200 dark:border-slate-700 group"
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4">
                      <i className={`fa-solid ${item.icon} text-blue-600 dark:text-blue-400 text-xl`}></i>
                    </div>
                    <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300 mb-4">
                      {item.description}
                    </p>
                    <Link to={`/products/${item.id}`}>
                      <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm flex items-center">
                        了解更多 <i className="fa-solid fa-arrow-right ml-2 text-xs"></i>
                      </button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 技术优势 */}
        <section className="py-20 bg-white dark:bg-slate-900">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="text-3xl md:text-4xl font-bold mb-6">领先的AI技术优势</h2>
                  <p className="text-slate-600 dark:text-slate-300 mb-8 text-lg">
                    塔尖AI拥有一支由AI领域专家组成的研发团队，专注于前沿技术的研究与应用，
                    为客户提供最先进的人工智能解决方案。
                  </p>
                  
                  <div className="space-y-6">
                    {technicalAdvantages.map((advantage, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex items-start"
                      >
                        <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mt-1">
                          <i className="fa-solid fa-check text-blue-600 dark:text-blue-400"></i>
                        </div>
                        <div className="ml-4">
                          <h3 className="text-xl font-semibold mb-1">{advantage.title}</h3>
                          <p className="text-slate-600 dark:text-slate-300">{advantage.description}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="relative">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="rounded-xl overflow-hidden shadow-2xl shadow-blue-500/10 dark:shadow-blue-900/20 border border-slate-200 dark:border-slate-700"
                  >
                    <img 
                      src="https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=AI%20technology%20development%20concept%20modern%20design&sign=3cd05dac4a2e14ff6df00da3e463703c" 
                      alt="AI技术优势" 
                      className="w-full h-auto"
                    />
                  </motion.div>
                  
                  <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                        <i className="fa-solid fa-users text-green-600 dark:text-green-400"></i>
                      </div>
                      <div className="ml-3">
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">500+</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">企业客户</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="absolute -top-6 -right-6 bg-white dark:bg-slate-800 p-4 rounded-lg shadow-lg border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                        <i className="fa-solid fa-rocket text-purple-600 dark:text-purple-400"></i>
                      </div>
                      <div className="ml-3">
                        <p className="text-2xl font-bold text-slate-900 dark:text-white">98%</p>
                        <p className="text-sm text-slate-500 dark:text-slate-400">客户满意度</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 联系我们 */}
        <section className="py-20 bg-slate-50 dark:bg-slate-800">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">联系我们</h2>
              <p className="text-slate-600 dark:text-slate-300 text-lg">
                无论您有任何问题或需求，我们都将竭诚为您提供帮助
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-xl shadow-lg overflow-hidden border border-slate-200 dark:border-slate-700">
              <div className="grid md:grid-cols-2">
                <div className="p-8 md:p-10 bg-blue-600 dark:bg-blue-900 text-white">
                  <h3 className="text-2xl font-bold mb-6">联系方式</h3>
                  
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mt-1">
                        <i className="fa-solid fa-map-marker-alt"></i>
                      </div>
                      <div className="ml-4">
                        <h4 className="text-lg font-medium mb-1">公司地址</h4>
                        <p className="text-blue-100">北京市海淀区中关村科技园区8号楼</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mt-1">
                        <i className="fa-solid fa-phone"></i>
                      </div>
                      <div className="ml-4">
                        <h4 className="text-lg font-medium mb-1">联系电话</h4>
                        <p className="text-blue-100">400-123-4567</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="flex-shrink-0 w-10 h-10 rounded-full bg-white/20 flex items-center justify-center mt-1">
                        <i className="fa-solid fa-envelope"></i>
                      </div>
                      <div className="ml-4">
                        <h4 className="text-lg font-medium mb-1">电子邮箱</h4>
                        <p className="text-blue-100">contact@tajianai.com</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-10">
                    <h4 className="text-lg font-medium mb-4">关注我们</h4>
                    <div className="flex space-x-4">
                      <a href="#" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                        <i className="fa-brands fa-weixin"></i>
                      </a>
                      <a href="#" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                        <i className="fa-brands fa-weibo"></i>
                      </a>
                      <a href="#" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                        <i className="fa-brands fa-github"></i>
                      </a>
                      <a href="#" className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors">
                        <i className="fa-brands fa-linkedin"></i>
                      </a>
                    </div>
                  </div>
                </div>
                
                <div className="p-8 md:p-10">
                  <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">发送消息</h3>
                  
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">姓名</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-800 dark:text-white"
                        placeholder="请输入您的姓名"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">邮箱</label>
                      <input 
                        type="email" 
                        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-800 dark:text-white"
                        placeholder="请输入您的邮箱"
                      />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">主题</label>
                      <select className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-800 dark:text-white">
                        <option>产品咨询</option>
                        <option>技术支持</option>
                        <option>商务合作</option>
                        <option>其他问题</option>
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">消息内容</label>
                      <textarea 
                        rows={4} 
                        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-slate-800 dark:text-white"
                        placeholder="请输入您的消息内容"
                      ></textarea>
                    </div>
                    
                    <button 
                      type="submit" 
                      className="w-full py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-base font-medium"
                    >
                      发送消息
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA区域 */}
        <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-900 dark:to-indigo-900 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">准备好开启AI之旅了吗？</h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              加入塔尖AI，体验领先的人工智能技术，为您的企业注入新的活力
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register">
                <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 text-base font-medium shadow-lg">
                  立即注册
                </button>
              </Link>
              <Link to="/contact">
                <button className="px-8 py-3 border border-white/30 rounded-lg hover:bg-white/10 transition-all transform hover:scale-105 text-base font-medium">
                  联系我们
                </button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* 页脚 */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <i className="fa-solid fa-brain text-blue-400 text-2xl mr-2"></i>
                <span className="text-xl font-bold text-white">塔尖AI</span>
              </div>
              <p className="text-slate-400 mb-4">
                引领人工智能未来，赋能企业创新发展
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <i className="fa-brands fa-weixin"></i>
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <i className="fa-brands fa-weibo"></i>
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <i className="fa-brands fa-github"></i>
                </a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors">
                  <i className="fa-brands fa-linkedin"></i>
                </a>
              </div>
            </div>
            
            <div>
              <h4 className="text-white text-lg font-medium mb-4">产品服务</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">智能数据分析</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">自然语言处理</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">计算机视觉</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">AI模型训练</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">API服务</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white text-lg font-medium mb-4">关于我们</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">公司简介</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">团队介绍</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">新闻动态</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">招贤纳士</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">联系我们</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-white text-lg font-medium mb-4">帮助中心</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">常见问题</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">使用文档</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">API文档</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">隐私政策</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">服务条款</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center">
            <p className="text-slate-500 text-sm">© 2025 塔尖AI科技有限公司. 保留所有权利.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-slate-500 hover:text-slate-300 text-sm">隐私政策</a>
              <a href="#" className="text-slate-500 hover:text-slate-300 text-sm">服务条款</a>
              <a href="#" className="text-slate-500 hover:text-slate-300 text-sm">Cookie政策</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}