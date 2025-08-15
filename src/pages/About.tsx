import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function About() {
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
                <Link to="/" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">首页</Link>
                <Link to="/about" className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 px-1 py-4 text-sm font-medium">关于我们</Link>
                <Link to="/products" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">产品服务</Link>
                <Link to="/cases" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">案例展示</Link>
                <Link to="/contact" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">联系我们</Link>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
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
              <button className="md:hidden text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200">
                <i className="fa-solid fa-bars"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* 页面标题 */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">关于塔尖AI</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              引领人工智能未来，赋能企业创新发展
            </p>
          </motion.div>
        </div>

        {/* 公司简介 */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">公司简介</h2>
              <div className="space-y-4 text-slate-700 dark:text-slate-300">
                <p>
                  塔尖AI成立于2023年，是一家专注于人工智能技术研发与应用的创新型科技企业。我们致力于通过前沿的AI技术，为企业提供全方位的智能化解决方案。
                </p>
                <p>
                  公司核心团队由来自国内外顶尖高校和科技企业的AI专家组成，拥有丰富的研发经验和行业洞察。我们坚持技术创新，不断突破AI技术边界，为客户创造更大价值。
                </p>
                <p>
                  塔尖AI以"用人工智能赋能产业升级"为使命，秉承"创新、诚信、合作、卓越"的价值观，已为金融、医疗、制造、零售等多个行业的客户提供了优质的AI解决方案。
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="rounded-xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700"
            >
              <img 
                src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20company%20team%20working%20in%20modern%20office&sign=dcd2d51d5fb6d90c120cab322a999113" 
                alt="塔尖AI团队" 
                className="w-full h-auto"
              />
            </motion.div>
          </div>
        </section>

        {/* 发展历程 */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">发展历程</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              塔尖AI自成立以来，始终保持稳健发展，不断推动人工智能技术的创新与应用
            </p>
          </motion.div>

          <div className="relative">
            {/* 时间线 */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-blue-200 dark:bg-blue-800 transform md:translate-x-px"></div>
            
            {/* 时间线内容 */}
            <div className="space-y-12">
              {/* 2023年 */}
              <div className="relative flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right order-2 md:order-1 mt-6 md:mt-0">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">公司成立</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    塔尖AI正式成立，获得天使轮融资1000万元，核心团队组建完成
                  </p>
                </div>
                <div className="z-10 flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 dark:bg-blue-500 text-white font-bold order-1 md:order-2">
                  2023
                </div>
                <div className="md:w-1/2 md:pl-12 order-3"></div>
              </div>
              
              {/* 2024年 */}
              <div className="relative flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 order-2 mt-6 md:mt-0"></div>
                <div className="z-10 flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 dark:bg-blue-500 text-white font-bold order-1">
                  2024
                </div>
                <div className="md:w-1/2 md:pl-12 order-3">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">产品发布</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    发布智能数据分析平台和自然语言处理API，获得50家企业客户
                  </p>
                </div>
              </div>
              
              {/* 2025年 */}
              <div className="relative flex flex-col md:flex-row items-center">
                <div className="md:w-1/2 md:pr-12 md:text-right order-2 md:order-1 mt-6 md:mt-0">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">快速发展</h3>
                  <p className="text-slate-600 dark:text-slate-400">
                    完成A轮融资5000万元，推出计算机视觉解决方案，服务客户超过200家
                  </p>
                </div>
                <div className="z-10 flex items-center justify-center w-12 h-12 rounded-full bg-blue-600 dark:bg-blue-500 text-white font-bold order-1 md:order-2">
                  2025
                </div>
                <div className="md:w-1/2 md:pl-12 order-3"></div>
              </div>
            </div>
          </div>
        </section>

        {/* 核心团队 */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">核心团队</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              我们拥有一支由AI领域专家组成的核心团队，致力于推动人工智能技术的创新与应用
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* 团队成员1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-md transition-all group"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=AI%20company%20CEO%20professional%20portrait&sign=4203ff9e9fc4ba8a90106d2d01c33039" 
                  alt="张明 - CEO" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">张明</h3>
                <p className="text-blue-600 dark:text-blue-400 mb-3">首席执行官 (CEO)</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  前谷歌AI研究员，斯坦福大学计算机科学博士，拥有10年AI领域研究经验。
                </p>
                <div className="flex space-x-3">
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-github"></i>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* 团队成员2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-md transition-all group"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=AI%20company%20CTO%20professional%20portrait&sign=09e08683690ad9d6a5f294c71fcb9b07" 
                  alt="李华 - CTO" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">李华</h3>
                <p className="text-blue-600 dark:text-blue-400 mb-3">首席技术官 (CTO)</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  前微软亚洲研究院高级研究员，拥有多项AI领域专利，15年技术研发经验。
                </p>
                <div className="flex space-x-3">
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-github"></i>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* 团队成员3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-md transition-all group"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=AI%20company%20CPO%20professional%20portrait&sign=fa0dc8d25d6658856f41b3e6450772a9" 
                  alt="王芳 - CPO" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">王芳</h3>
                <p className="text-blue-600 dark:text-blue-400 mb-3">首席产品官 (CPO)</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  前阿里巴巴产品总监，拥有丰富的AI产品设计经验，曾主导多个亿级用户产品设计。
                </p>
                <div className="flex space-x-3">
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-github"></i>
                  </a>
                </div>
              </div>
            </motion.div>

            {/* 团队成员4 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-md transition-all group"
            >
              <div className="h-64 overflow-hidden">
                <img 
                  src="https://space.coze.cn/api/coze_space/gen_image?image_size=portrait_4_3&prompt=AI%20company%20CFO%20professional%20portrait&sign=012790e696dd0f39c075974f04fc5294" 
                  alt="赵强 - CFO" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">赵强</h3>
                <p className="text-blue-600 dark:text-blue-400 mb-3">首席财务官 (CFO)</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                  前高盛投资银行副总裁，拥有丰富的融资和财务管理经验，成功主导多个科技公司融资。
                </p>
                <div className="flex space-x-3">
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-linkedin"></i>
                  </a>
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-twitter"></i>
                  </a>
                  <a href="#" className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                    <i className="fa-brands fa-github"></i>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 企业文化 */}
        <section>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">企业文化</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              我们的企业文化是公司发展的灵魂，指引着我们不断前进
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* 使命 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                <i className="fa-solid fa-compass text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">我们的使命</h3>
              <p className="text-slate-600 dark:text-slate-400">
                通过人工智能技术赋能企业创新，推动产业升级，创造智能化未来。
              </p>
            </motion.div>

            {/* 愿景 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
                <i className="fa-solid fa-eye text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">我们的愿景</h3>
              <p className="text-slate-600 dark:text-slate-400">
                成为全球领先的AI解决方案提供商，引领人工智能技术发展方向。
              </p>
            </motion.div>

            {/* 价值观 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400 mb-6">
                <i className="fa-solid fa-heart text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">我们的价值观</h3>
              <p className="text-slate-600 dark:text-slate-400">
                创新、诚信、合作、卓越，以客户为中心，创造可持续价值。
              </p>
            </motion.div>

            {/* 团队精神 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400 mb-6">
                <i className="fa-solid fa-users text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">团队精神</h3>
              <p className="text-slate-600 dark:text-slate-400">
                开放包容，协作共赢，尊重个性，发挥潜能，共同成长。
              </p>
            </motion.div>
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