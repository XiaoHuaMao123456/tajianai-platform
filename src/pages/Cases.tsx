import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

// 案例数据
const cases = [
  {
    id: 1,
    title: "金融行业智能风控系统",
    description: "为某大型商业银行开发的智能风控系统，利用AI技术分析客户信用数据，实时识别欺诈交易，降低坏账率30%，提升风控效率50%。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20financial%20risk%20control%20system&sign=3208abc8848b6cb13a0a300eed755605",
    category: "金融",
    client: "某大型商业银行",
    results: [
      "坏账率降低30%",
      "风控效率提升50%",
      "欺诈识别准确率98.5%",
      "年节省风控成本2000万元"
    ]
  },
  {
    id: 2,
    title: "零售行业智能推荐平台",
    description: "为连锁零售企业打造的智能推荐平台，基于用户行为和偏好提供个性化商品推荐，提升转化率25%，客单价提升15%，用户满意度提升40%。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20retail%20recommendation%20platform&sign=81d37568899c27129a951c78c7daba96",
    category: "零售",
    client: "某连锁零售企业",
    results: [
      "转化率提升25%",
      "客单价提升15%",
      "用户满意度提升40%",
      "销售额增长1.2亿元"
    ]
  },
  {
    id: 3,
    title: "制造业质量检测系统",
    description: "为汽车制造企业开发的AI质量检测系统，利用计算机视觉技术实时检测产品缺陷，检测准确率达99.2%，检测效率提升80%，降低人工成本60%。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20manufacturing%20quality%20inspection&sign=cf25cf180f38aca0c8f561ef33cb22f4",
    category: "制造",
    client: "某汽车制造企业",
    results: [
      "检测准确率99.2%",
      "检测效率提升80%",
      "人工成本降低60%",
      "产品合格率提升2.5%"
    ]
  },
  {
    id: 4,
    title: "医疗影像智能诊断系统",
    description: "为三甲医院开发的医疗影像智能诊断系统，辅助医生进行疾病诊断，支持CT、MRI等多种影像分析，诊断准确率达96.8%，诊断时间缩短70%。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20medical%20imaging%20diagnosis&sign=52c9c52eedaa002ab229b4d5f94d335e",
    category: "医疗",
    client: "某三甲医院",
    results: [
      "诊断准确率96.8%",
      "诊断时间缩短70%",
      "医生工作效率提升60%",
      "早期诊断率提升35%"
    ]
  },
  {
    id: 5,
    title: "物流行业智能调度平台",
    description: "为物流企业开发的智能调度平台，基于AI算法优化运输路线和资源分配，降低运输成本18%，提高配送准时率98%，车辆利用率提升40%。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20logistics%20dispatch%20platform&sign=c3ca647f814d8d743ba3130a21415019",
    category: "物流",
    client: "某大型物流企业",
    results: [
      "运输成本降低18%",
      "配送准时率98%",
      "车辆利用率提升40%",
      "年节省成本5000万元"
    ]
  },
  {
    id: 6,
    title: "教育行业个性化学习系统",
    description: "为在线教育平台开发的个性化学习系统，根据学生学习情况智能推荐学习内容和路径，学习效率提升40%，知识掌握率提升35%，用户留存率提升25%。",
    imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=AI%20education%20personalized%20learning&sign=010fef81b036f05c2e104cc79c896688",
    category: "教育",
    client: "某在线教育平台",
    results: [
      "学习效率提升40%",
      "知识掌握率提升35%",
      "用户留存率提升25%",
      "学习时间减少30%"
    ]
  }
];

// 案例分类
const categories = [
  { id: "all", name: "全部案例" },
  { id: "金融", name: "金融行业" },
  { id: "零售", name: "零售行业" },
  { id: "制造", name: "制造业" },
  { id: "医疗", name: "医疗健康" },
  { id: "物流", name: "物流运输" },
  { id: "教育", name: "教育培训" }
];

export default function Cases() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [filteredCases, setFilteredCases] = useState(cases);
  const [selectedCase, setSelectedCase] = useState(null);
  const [showCaseModal, setShowCaseModal] = useState(false);

  useEffect(() => {
    if (activeCategory === "all") {
      setFilteredCases(cases);
    } else {
      setFilteredCases(cases.filter(item => item.category === activeCategory));
    }
  }, [activeCategory]);

  const handleCaseClick = (caseItem) => {
    setSelectedCase(caseItem);
    setShowCaseModal(true);
  };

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
                <Link to="/products" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">产品服务</Link>
                <Link to="/cases" className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 px-1 py-4 text-sm font-medium">案例展示</Link>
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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">案例展示</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              我们为各行业客户提供创新的AI解决方案，助力企业数字化转型，创造商业价值
            </p>
          </motion.div>
        </div>

        {/* 案例分类 */}
        <section className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === category.id
                      ? 'bg-blue-600 text-white dark:bg-blue-500'
                      : 'bg-white text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 案例列表 */}
        <section className="mb-20">
          {filteredCases.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredCases.map((caseItem, index) => (
                <motion.div
                  key={caseItem.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white dark:bg-slate-900 rounded-xl shadow-sm overflow-hidden border border-slate-200 dark:border-slate-700 hover:shadow-md transition-all group cursor-pointer"
                  onClick={() => handleCaseClick(caseItem)}
                >
                  <div className="h-48 overflow-hidden">
                    <img 
                      src={caseItem.imageUrl} 
                      alt={caseItem.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-xs font-medium mb-3">
                      {caseItem.category}
                    </span>
                    <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {caseItem.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                      {caseItem.description}
                    </p>
                    <div className="flex justify-between items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                      <div className="text-xs text-slate-500 dark:text-slate-500">
                        客户: {caseItem.client}
                      </div>
                      <button className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 text-sm font-medium flex items-center">
                        查看详情 <i className="fa-solid fa-arrow-right ml-1 text-xs"></i>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden py-20 text-center"
            >
              <div className="w-16 h-16 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mx-auto mb-4">
                <i className="fa-solid fa-search text-2xl"></i>
              </div>
              <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">未找到案例</h3>
              <p className="text-slate-600 dark:text-slate-400 max-w-md mx-auto mb-6">
                当前分类下暂无案例数据，请选择其他分类或联系我们获取更多信息。
              </p>
              <button 
                onClick={() => setActiveCategory("all")}
                className="px-4 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-sm font-medium"
              >
                查看全部案例
              </button>
            </motion.div>
          )}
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
                <h2 className="text-3xl font-bold mb-6">准备好开启AI转型之旅了吗？</h2>
                <p className="text-xl text-blue-100 mb-8">
                  联系我们，获取专属AI解决方案，赋能企业创新发展，共创智能未来
                </p>
                <Link to="/contact">
                  <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 text-base font-medium shadow-lg">
                    联系我们
                  </button>
                </Link>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* 案例详情模态框 */}
      {showCaseModal && selectedCase && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
            className="bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 w-full max-w-4xl max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center sticky top-0 bg-white dark:bg-slate-900 z-10">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{selectedCase.title}</h3>
              <button
                onClick={() => setShowCaseModal(false)}
                className="text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <i className="fa-solid fa-times"></i>
              </button>
            </div>
            
            <div className="p-6">
              <div className="rounded-xl overflow-hidden mb-8">
                <img 
                  src={selectedCase.imageUrl} 
                  alt={selectedCase.title} 
                  className="w-full h-auto"
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                  <h4 className="text-sm text-slate-500 dark:text-slate-400 mb-1">行业</h4>
                  <p className="font-medium text-slate-900 dark:text-white">{selectedCase.category}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                  <h4 className="text-sm text-slate-500 dark:text-slate-400 mb-1">客户</h4>
                  <p className="font-medium text-slate-900 dark:text-white">{selectedCase.client}</p>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4">
                  <h4 className="text-sm text-slate-500 dark:text-slate-400 mb-1">合作时间</h4>
                  <p className="font-medium text-slate-900 dark:text-white">2024年</p>
                </div>
              </div>
              
              <div className="mb-8">
                <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">项目背景与挑战</h4>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  {selectedCase.description}
                </p>
                <p className="text-slate-600 dark:text-slate-400">
                  客户面临的主要挑战包括：传统人工处理效率低下、数据量大难以全面分析、风险识别滞后、客户体验不佳等问题。通过引入AI技术，我们帮助客户实现了业务流程的智能化升级。
                </p>
              </div>
              
              <div className="mb-8">
                <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">解决方案</h4>
                <p className="text-slate-600 dark:text-slate-400 mb-4">
                  我们为客户提供了定制化的AI解决方案，包括数据采集与预处理、模型训练与优化、系统集成与部署等全流程服务。主要技术包括机器学习、深度学习、自然语言处理、计算机视觉等AI技术。
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="flex items-start">
                    <i className="fa-solid fa-check-circle text-green-600 dark:text-green-400 mt-1 mr-3"></i>
                    <span className="text-slate-600 dark:text-slate-400">数据采集与整合平台</span>
                  </div>
                  <div className="flex items-start">
                    <i className="fa-solid fa-check-circle text-green-600 dark:text-green-400 mt-1 mr-3"></i>
                    <span className="text-slate-600 dark:text-slate-400">AI模型训练与优化</span>
                  </div>
                  <div className="flex items-start">
                    <i className="fa-solid fa-check-circle text-green-600 dark:text-green-400 mt-1 mr-3"></i>
                    <span className="text-slate-600 dark:text-slate-400">实时分析引擎</span>
                  </div>
                  <div className="flex items-start">
                    <i className="fa-solid fa-check-circle text-green-600 dark:text-green-400 mt-1 mr-3"></i>
                    <span className="text-slate-600 dark:text-slate-400">可视化决策支持系统</span>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">项目成果</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedCase.results.map((result, index) => (
                    <div key={index} className="bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 rounded-lg p-4">
                      <div className="flex items-start">
                        <i className="fa-solid fa-trophy text-green-600 dark:text-green-400 mt-1 mr-3"></i>
                        <span className="text-slate-700 dark:text-slate-300">{result}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="p-6 pt-0 flex justify-center">
              <Link to="/contact">
                <button className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-base font-medium">
                  获取类似解决方案
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      )}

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