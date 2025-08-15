import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

// 产品数据
const products = [
  {
    id: 1,
    title: "智能数据分析平台",
    description: "利用AI技术深度分析企业数据，提供精准决策支持，帮助企业发现数据价值，优化业务流程，提升运营效率。",
    features: [
      "自动化数据清洗与预处理",
      "多维度数据可视化分析",
      "预测性分析与趋势预测",
      "异常检测与智能预警",
      "自定义报表生成"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20data%20analysis%20platform%20dashboard&sign=5bc9c514e54332db6e646159c1e912fe",
    category: "企业应用",
    price: "定制化报价"
  },
  {
    id: 2,
    title: "自然语言处理API",
    description: "强大的NLP API服务，支持文本分类、情感分析、实体识别、关键词提取、文本摘要等功能，帮助企业快速构建智能文本处理应用。",
    features: [
      "文本分类与情感分析",
      "命名实体识别与关系抽取",
      "关键词与关键短语提取",
      "自动文本摘要生成",
      "多语言支持"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Natural%20language%20processing%20API%20interface&sign=2aeb573f774065c74bffc6e0e9252a89",
    category: "API服务",
    price: "按量计费，最低¥0.01/次调用"
  },
  {
    id: 3,
    title: "计算机视觉解决方案",
    description: "高精度图像识别与分析系统，适用于工业质检、安防监控、人脸识别、物体检测等场景，帮助企业实现智能化视觉应用。",
    features: [
      "物体检测与识别",
      "图像分类与标注",
      "人脸识别与比对",
      "图像分割与分析",
      "实时视频流处理"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Computer%20vision%20recognition%20system&sign=e207974854a9d20cc5a9a6ae819e7126",
    category: "企业应用",
    price: "定制化报价"
  },
  {
    id: 4,
    title: "智能客服机器人",
    description: "基于大语言模型的智能客服解决方案，提供7x24小时不间断服务，自动解答常见问题，转接复杂问题给人工客服，提升客户满意度。",
    features: [
      "多轮对话与上下文理解",
      "智能问题分类与路由",
      "知识库自动构建与更新",
      "客户意图识别",
      "多渠道集成（网站、APP、微信等）"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20customer%20service%20robot%20interface&sign=30471855dd8010b6b5d36064ec30d230",
    category: "企业应用",
    price: "¥19,800/年起"
  },
  {
    id: 5,
    title: "AI内容生成平台",
    description: "多模态内容生成平台，支持文本、图像、音频等多种内容创作，帮助企业快速生成营销文案、产品描述、广告素材等内容。",
    features: [
      "文本内容自动生成",
      "图像与设计素材创作",
      "音频与语音合成",
      "内容风格定制",
      "批量内容生成"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20content%20creation%20platform&sign=19c7387c924ad24c9e3585ac65be95a2",
    category: "创意工具",
    price: "¥9,800/年起"
  },
  {
    id: 6,
    title: "智能推荐引擎",
    description: "个性化推荐系统，基于用户行为和偏好提供精准推荐服务，支持商品推荐、内容推荐、服务推荐等场景，提升用户体验和转化率。",
    features: [
      "个性化推荐算法",
      "实时推荐与A/B测试",
      "用户兴趣建模与预测",
      "冷启动问题解决方案",
      "推荐效果分析与优化"
    ],
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=Intelligent%20recommendation%20engine%20interface&sign=f202f6c93efda42618b26854f2372ec6",
    category: "API服务",
    price: "¥0.001/次推荐"
  }
];

// 行业解决方案数据
const industrySolutions = [
  {
    id: 1,
    title: "金融行业解决方案",
    description: "为银行、证券、保险等金融机构提供智能风控、欺诈检测、客户画像、智能投顾等AI解决方案。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20financial%20industry%20solution&sign=eb38584ed0b2a7d34440c54090ef5ed1"
  },
  {
    id: 2,
    title: "零售行业解决方案",
    description: "为零售企业提供智能推荐、需求预测、库存优化、智能客服等AI解决方案，提升销售转化率和客户满意度。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20retail%20industry%20solution&sign=0feb96ab46e75fb61ddb962a997a8ecd"
  },
  {
    id: 3,
    title: "制造行业解决方案",
    description: "为制造企业提供预测性维护、质量检测、生产优化、供应链优化等AI解决方案，提升生产效率和产品质量。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20manufacturing%20industry%20solution&sign=528fb2012d36c6fe22415e2d3965ca66"
  }
];

export default function Products() {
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
                <Link to="/about" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">关于我们</Link>
                <Link to="/products" className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 px-1 py-4 text-sm font-medium">产品服务</Link>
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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">产品服务</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              我们提供全方位的人工智能解决方案，助力企业数字化转型，创造智能化未来
            </p>
          </motion.div>
        </div>

        {/* 产品分类 */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">产品分类</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              我们的产品涵盖多个领域，满足不同行业、不同规模企业的AI需求
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* 企业应用 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all group"
            >
              <div className="h-48 overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 flex items-center justify-center">
                <i className="fa-solid fa-building text-6xl text-blue-600 dark:text-blue-400 group-hover:scale-110 transition-transform duration-500"></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">企业应用</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  为企业提供完整的AI解决方案，帮助企业实现数字化转型，提升核心竞争力。
                </p>
                <Link to="/products/category/enterprise">
                  <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm flex items-center">
                    查看产品 <i className="fa-solid fa-arrow-right ml-2 text-xs"></i>
                  </button>
                </Link>
              </div>
            </motion.div>

            {/* API服务 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all group"
            >
              <div className="h-48 overflow-hidden bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 flex items-center justify-center">
                <i className="fa-solid fa-code text-6xl text-purple-600 dark:text-purple-400 group-hover:scale-110 transition-transform duration-500"></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">API服务</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  提供灵活易用的AI API接口，帮助开发者快速集成AI能力到现有应用系统中。
                </p>
                <Link to="/products/category/api">
                  <button className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium text-sm flex items-center">
                    查看API <i className="fa-solid fa-arrow-right ml-2 text-xs"></i>
                  </button>
                </Link>
              </div>
            </motion.div>

            {/* 创意工具 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all group"
            >
              <div className="h-48 overflow-hidden bg-gradient-to-br from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20 flex items-center justify-center">
                <i className="fa-solid fa-magic text-6xl text-green-600 dark:text-green-400 group-hover:scale-110 transition-transform duration-500"></i>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">创意工具</h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  AI驱动的创意工具，帮助内容创作者快速生成高质量文本、图像、音频等内容。
                </p>
                <Link to="/products/category/creative">
                  <button className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 font-medium text-sm flex items-center">
                    探索工具 <i className="fa-solid fa-arrow-right ml-2 text-xs"></i>
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </section>

        {/* 热门产品 */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
          >
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">热门产品</h2>
              <p className="text-slate-600 dark:text-slate-400 max-w-2xl">
                我们的核心产品，为企业提供全方位的AI能力支持，助力业务创新与增长
              </p>
            </div>
            <Link to="/products/all">
              <button className="mt-4 md:mt-0 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm flex items-center">
                查看全部产品 <i className="fa-solid fa-arrow-right ml-2 text-xs"></i>
              </button>
            </Link>
          </motion.div>

          <div className="space-y-16">
            {/* 产品1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="order-2 lg:order-1"
              >
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-sm font-medium mb-4">
                  {products[0].category}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{products[0].title}</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
                  {products[0].description}
                </p>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">核心功能</h4>
                  <ul className="space-y-2">
                    {products[0].features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <i className="fa-solid fa-check-circle text-green-600 dark:text-green-400 mt-1 mr-3"></i>
                        <span className="text-slate-600 dark:text-slate-400">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-500 mb-1">价格</p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{products[0].price}</p>
                  </div>
                  <div className="flex space-x-3">
                    <Link to="/contact">
                      <button className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-base font-medium">
                        咨询详情
                      </button>
                    </Link>
                    <Link to="/docs">
                      <button className="px-6 py-3 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-base font-medium">
                        查看文档
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="order-1 lg:order-2 rounded-xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700"
              >
                <img 
                  src={products[0].imageUrl} 
                  alt={products[0].title} 
                  className="w-full h-auto"
                />
              </motion.div>
            </div>

            {/* 产品2 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="rounded-xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700"
              >
                <img 
                  src={products[1].imageUrl} 
                  alt={products[1].title} 
                  className="w-full h-auto"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <span className="inline-block px-3 py-1 bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400 rounded-full text-sm font-medium mb-4">
                  {products[1].category}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{products[1].title}</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
                  {products[1].description}
                </p>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">核心功能</h4>
                  <ul className="space-y-2">
                    {products[1].features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <i className="fa-solid fa-check-circle text-green-600 dark:text-green-400 mt-1 mr-3"></i>
                        <span className="text-slate-600 dark:text-slate-400">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-500 mb-1">价格</p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{products[1].price}</p>
                  </div>
                  <div className="flex space-x-3">
                    <Link to="/contact">
                      <button className="px-6 py-3 bg-purple-600 dark:bg-purple-500 text-white rounded-lg hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors text-base font-medium">
                        咨询详情
                      </button>
                    </Link>
                    <Link to="/docs">
                      <button className="px-6 py-3 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-base font-medium">
                        查看文档
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* 产品3 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="order-2 lg:order-1"
              >
                <span className="inline-block px-3 py-1 bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 rounded-full text-sm font-medium mb-4">
                  {products[2].category}
                </span>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{products[2].title}</h3>
                <p className="text-lg text-slate-600 dark:text-slate-400 mb-6">
                  {products[2].description}
                </p>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-3">核心功能</h4>
                  <ul className="space-y-2">
                    {products[2].features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <i className="fa-solid fa-check-circle text-green-600 dark:text-green-400 mt-1 mr-3"></i>
                        <span className="text-slate-600 dark:text-slate-400">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-500 mb-1">价格</p>
                    <p className="text-2xl font-bold text-slate-900 dark:text-white">{products[2].price}</p>
                  </div>
                  <div className="flex space-x-3">
                    <Link to="/contact">
                      <button className="px-6 py-3 bg-green-600 dark:bg-green-500 text-white rounded-lg hover:bg-green-700 dark:hover:bg-green-600 transition-colors text-base font-medium">
                        咨询详情
                      </button>
                    </Link>
                    <Link to="/docs">
                      <button className="px-6 py-3 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-base font-medium">
                        查看文档
                      </button>
                    </Link>
                  </div>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="order-1 lg:order-2 rounded-xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-700"
              >
                <img 
                  src={products[2].imageUrl} 
                  alt={products[2].title} 
                  className="w-full h-auto"
                />
              </motion.div>
            </div>
          </div>
        </section>

        {/* 行业解决方案 */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">行业解决方案</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              针对不同行业的特点和需求，提供定制化的AI解决方案，助力行业数字化转型
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {industrySolutions.map((solution, index) => (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white dark:bg-slate-900 rounded-xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all group"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={solution.imageUrl} 
                    alt={solution.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">{solution.title}</h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
                    {solution.description}
                  </p>
                  <Link to="/contact">
                    <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm flex items-center">
                      了解更多 <i className="fa-solid fa-arrow-right ml-2 text-xs"></i>
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/contact">
              <button className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-base font-medium shadow-lg shadow-blue-500/20">
                获取定制化解决方案
              </button>
            </Link>
          </div>
        </section>

        {/* 产品优势 */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">我们的产品优势</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              塔尖AI产品具有多项核心优势，为客户提供卓越的AI体验和价值
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* 技术领先 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 mb-6">
                <i className="fa-solid fa-microchip text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">技术领先</h3>
              <p className="text-slate-600 dark:text-slate-400">
                自主研发核心算法，性能超越行业平均水平30%以上，持续技术创新，保持领先优势。
              </p>
            </motion.div>

            {/* 易于集成 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400 mb-6">
                <i className="fa-solid fa-puzzle-piece text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">易于集成</h3>
              <p className="text-slate-600 dark:text-slate-400">提供丰富的API和SDK，简单易用的集成方式，支持多种开发语言和平台，快速接入现有系统。
              </p>
            </motion.div>

            {/* 安全可靠 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center text-purple-600 dark:text-purple-400 mb-6">
                <i className="fa-solid fa-shield-alt text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">安全可靠</h3>
              <p className="text-slate-600 dark:text-slate-400">
                严格的数据安全与隐私保护措施，符合行业合规标准，多重加密技术，确保数据安全与系统稳定。
              </p>
            </motion.div>

            {/* 专业服务 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm p-6 border border-slate-200 dark:border-slate-700 hover:shadow-md transition-shadow"
            >
              <div className="w-14 h-14 bg-amber-100 dark:bg-amber-900/30 rounded-lg flex items-center justify-center text-amber-600 dark:text-amber-400 mb-6">
                <i className="fa-solid fa-headset text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">专业服务</h3>
              <p className="text-slate-600 dark:text-slate-400">
                专业的技术支持团队，7x24小时响应服务，提供定制化解决方案，全程陪伴客户AI转型之旅。
              </p>
            </motion.div>
          </div>
        </section>

        {/* CTA区域 */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-900 dark:to-indigo-900 text-white rounded-2xl overflow-hidden shadow-xl">
          <div className="container mx-auto px-8 py-16">
            <div className="max-w-3xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl font-bold mb-6">准备好开启AI之旅了吗？</h2>
                <p className="text-xl text-blue-100 mb-8">
                  联系我们，获取专属AI解决方案，赋能企业创新发展，共创智能未来
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-4">
                  <Link to="/contact">
                    <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 text-base font-medium shadow-lg">
                      立即咨询
                    </button>
                  </Link>
                  <Link to="/products/all">
                    <button className="px-8 py-3 border border-white/30 rounded-lg hover:bg-white/10 transition-all transform hover:scale-105 text-base font-medium">
                      了解更多产品
                    </button>
                  </Link>
                </div>
              </motion.div>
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