import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { toast } from 'sonner';
import { z } from 'zod';

// 联系表单验证schema
const contactSchema = z.object({
  name: z.string().min(2, '姓名至少2个字符').max(50, '姓名最多50个字符'),
  email: z.string().email('请输入有效的邮箱地址'),
  company: z.string().max(100, '公司名称最多100个字符').optional(),
  phone: z.string().max(20, '电话号码最多20个字符').optional(),
  subject: z.string().min(5, '主题至少5个字符').max(100, '主题最多100个字符'),
  message: z.string().min(10, '留言内容至少10个字符').max(1000, '留言内容最多1000个字符')
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // 清除对应字段的错误信息
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // 表单验证
    const result = contactSchema.safeParse(formData);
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
      // 模拟表单提交API调用
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      toast.success('留言发送成功，我们将尽快与您联系！');
      setFormData({
        name: '',
        email: '',
        company: '',
        phone: '',
        subject: '',
        message: ''
      });
      
      // 3秒后重定向到首页
      setTimeout(() => {
        navigate('/');
      }, 3000);
    } catch (error) {
      toast.error('提交失败，请稍后重试');
      console.error('Contact form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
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
                <Link to="/cases" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 px-1 py-4 text-sm font-medium transition-colors">案例展示</Link>
                <Link to="/contact" className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 dark:border-blue-400 px-1 py-4 text-sm font-medium">联系我们</Link>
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
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white mb-4">联系我们</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              无论您有任何问题或需求，我们都将竭诚为您提供帮助。填写下方表单，我们的团队将尽快与您联系
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* 联系表单 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">发送留言</h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      姓名 <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.name 
                          ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                          : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                      } bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors`}
                      placeholder="请输入您的姓名"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      邮箱地址 <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.email 
                          ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                          : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                      } bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors`}
                      placeholder="your.email@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email}</p>
                    )}
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="company" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      公司名称
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors"
                      placeholder="请输入您的公司名称"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      电话号码
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors"
                      placeholder="请输入您的电话号码"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    主题 <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.subject 
                        ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                        : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                    } bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors`}
                    placeholder="请输入留言主题"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.subject}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    留言内容 <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${
                      errors.message 
                        ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                        : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                    } bg-white dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none transition-colors resize-none`}
                    placeholder="请详细描述您的需求或问题..."
                  ></textarea>
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message}</p>
                  )}
                </div>
                
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 dark:bg-blue-500 hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-80 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fa-solid fa-spinner fa-spin mr-2"></i>
                        发送中...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-paper-plane mr-2"></i>
                        发送留言
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
          
          {/* 联系信息 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden mb-8">
              <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 flex items-center justify-center">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3053.917477222253!2d116.39712831542236!3d39.90872039156345!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x35f1ac0e0daee18f%3A0x4205e341d351b55c!2z5Lqe5pys5Lq65Yqo5LqL5Lq65Yqo5a6Y5pa55pyN5Lq6!5e0!3m2!1szh-CN!2sus!4v1652522869622!5m2!1szh-CN!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen 
                  loading="lazy" 
                  title="公司位置地图"
                ></iframe>
              </div>
              <div className="p-8">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">联系方式</h2>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-1">
                      <i className="fa-solid fa-map-marker-alt"></i>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">公司地址</h3>
                      <p className="text-slate-600 dark:text-slate-400">北京市海淀区中关村科技园区8号楼</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-1">
                      <i className="fa-solid fa-phone"></i>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">联系电话</h3>
                      <p className="text-slate-600 dark:text-slate-400">400-123-4567</p>
                      <p className="text-slate-600 dark:text-slate-400">010-12345678</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-1">
                      <i className="fa-regular fa-envelope"></i>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">电子邮箱</h3>
                      <p className="text-slate-600 dark:text-slate-400">contact@tajianai.com</p>
                      <p className="text-slate-600 dark:text-slate-400">support@tajianai.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 mt-1">
                      <i className="fa-solid fa-clock"></i>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-1">工作时间</h3>
                      <p className="text-slate-600 dark:text-slate-400">周一至周五: 9:00 - 18:00</p>
                      <p className="text-slate-600 dark:text-slate-400">周六至周日: 休息</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-8 border border-blue-100 dark:border-blue-800">
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">关注我们</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                关注塔尖AI官方账号，获取最新产品动态和AI行业资讯
              </p>
              
              <div className="flex space-x-4">
                <a href="#" className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors shadow-sm">
                  <i className="fa-brands fa-weixin text-xl"></i>
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition-colors shadow-sm">
                  <i className="fa-brands fa-weibo text-xl"></i>
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-slate-900 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
                  <i className="fa-brands fa-github text-xl"></i>
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-white dark:bg-slate-800 flex items-center justify-center text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-colors shadow-sm">
                  <i className="fa-brands fa-linkedin text-xl"></i>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
        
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
                  <Link to="/register">
                    <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 text-base font-medium shadow-lg">
                      立即注册
                    </button>
                  </Link>
                  <Link to="/products">
                    <button className="px-8 py-3 border border-white/30 rounded-lg hover:bg-white/10 transition-all transform hover:scale-105 text-base font-medium">
                      了解产品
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
            </div></div>
          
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