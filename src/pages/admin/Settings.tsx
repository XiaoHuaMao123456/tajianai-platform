import { useContext, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';
import { toast } from 'sonner';
import { z } from 'zod';
import { motion } from 'framer-motion';

// 定义系统设置验证schema
const settingsSchema = z.object({
  siteName: z.string().min(2, '网站名称至少2个字符').max(50, '网站名称最多50个字符'),
  contactEmail: z.string().email('请输入有效的邮箱地址'),
  contactPhone: z.string().max(20, '电话号码最多20个字符').optional(),
  enableRegistration: z.boolean(),
  defaultTheme: z.enum(['light', 'dark', 'auto']),
  apiRateLimit: z.number().int().min(10, 'API限流至少10次/分钟').max(1000, 'API限流最多1000次/分钟'),
  analyticsEnabled: z.boolean(),
  footerText: z.string().max(200, '页脚文本最多200个字符').optional()
});

type SettingsFormData = z.infer<typeof settingsSchema>;

export default function Settings() {
  const { user, logout } = useContext(AuthContext);
  const [settings, setSettings] = useState<SettingsFormData>({
    siteName: '塔尖AI',
    contactEmail: 'contact@tajianai.com',
    contactPhone: '400-123-4567',
    enableRegistration: true,
    defaultTheme: 'auto',
    apiRateLimit: 100,
    analyticsEnabled: true,
    footerText: '© 2025 塔尖AI科技有限公司. 保留所有权利.'
  });
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    // 检查用户是否为管理员
    if (user && user.role !== 'admin') {
      toast.error('您没有管理员权限');
      logout();
    }
    
    // 从本地存储加载设置（模拟API调用）
    setTimeout(() => {
      const savedSettings = localStorage.getItem('systemSettings');
      if (savedSettings) {
        try {
          const parsedSettings = JSON.parse(savedSettings);
          setSettings({ ...settings, ...parsedSettings });
        } catch (error) {
          console.error('Failed to parse saved settings', error);
          toast.error('加载设置失败，使用默认设置');
        }
      }
      setLoading(false);
    }, 800);
  }, [user, logout]);

  // 处理表单字段变化
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    
    setSettings(prev => ({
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

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 表单验证
    const result = settingsSchema.safeParse(settings);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      const errorMessages: Record<string, string> = {};
      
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
      // 模拟保存设置API调用
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 保存设置到本地存储
      localStorage.setItem('systemSettings', JSON.stringify(settings));
      
      toast.success('系统设置保存成功');
    } catch (error) {
      toast.error('保存设置失败，请稍后重试');
      console.error('Settings save error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!user || user.role !== 'admin' || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
        <div className="text-center">
          <i className="fa-solid fa-spinner fa-spin text-blue-600 dark:text-blue-400 text-3xl mb-4"></i>
          <p className="text-slate-600 dark:text-slate-400">加载中...</p>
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
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                    <i className="fa-solid fa-puzzle-piece w-5 text-center mr-3"></i>
                    <span>插件模板管理</span>
                  </div>
                </Link>
                
                <Link to="/admin/settings">
                  <div className="flex items-center px-4 py-3 text-sm rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400">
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
                  <h1 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">系统设置</h1>
                  <p className="mt-1 text-slate-600 dark:text-slate-400">
                    配置网站基本信息和系统功能选项
                  </p>
                </div>
              </div>
            </div>
            
            {/* 设置表单 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-slate-200 dark:border-slate-700 overflow-hidden"
            >
              <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">基本设置</h2>
              </div>
              
              <form onSubmit={handleSubmit} className="p-6 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="siteName" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      网站名称 <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="siteName"
                      name="siteName"
                      type="text"
                      value={settings.siteName}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border ${
                        errors.siteName 
                          ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                          : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                      } rounded-lg focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white`}
                    />
                    {errors.siteName && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.siteName}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="contactEmail" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      联系邮箱 <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="contactEmail"
                      name="contactEmail"
                      type="email"
                      value={settings.contactEmail}
                      onChange={handleChange}
                      className={`w-full px-4 py-2 border ${
                        errors.contactEmail 
                          ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                          : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                      } rounded-lg focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white`}
                    />
                    {errors.contactEmail && (
                      <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.contactEmail}</p>
                    )}
                  </div>
                  
                  <div>
                    <label htmlFor="contactPhone" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      联系电话
                    </label>
                    <input
                      id="contactPhone"
                      name="contactPhone"
                      type="tel"
                      value={settings.contactPhone || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="defaultTheme" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      默认主题 <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="defaultTheme"
                      name="defaultTheme"
                      value={settings.defaultTheme}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    >
                      <option value="light">浅色模式</option>
                      <option value="dark">深色模式</option>
                      <option value="auto">自动切换</option>
                    </select>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">功能设置</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <label htmlFor="enableRegistration" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                          允许用户注册
                        </label>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          开启后新用户可以注册账号
                        </p>
                      </div>
                      <div className="relative inline-block w-12 h-6">
                        <input
                          id="enableRegistration"
                          name="enableRegistration"
                          type="checkbox"
                          checked={settings.enableRegistration}
                          onChange={handleChange}
                          className="opacity-0 w-0 h-0"
                        />
                        <span className={`slider absolute cursor-pointer top-0 left-0 right-0 bottom-0 rounded-full transition-colors ${
                          settings.enableRegistration ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'
                        }`}></span>
                        <span className={`dot absolute left-1 bottom-1 w-4 h-4 rounded-full bg-white transition-transform ${
                          settings.enableRegistration ? 'transform translate-x-6' : ''
                        }`}></span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <label htmlFor="analyticsEnabled" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                          启用数据分析
                        </label>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          收集用户行为数据以优化服务
                        </p>
                      </div>
                      <div className="relative inline-block w-12 h-6">
                        <input
                          id="analyticsEnabled"
                          name="analyticsEnabled"
                          type="checkbox"
                          checked={settings.analyticsEnabled}
                          onChange={handleChange}
                          className="opacity-0 w-0 h-0"
                        />
                        <span className={`slider absolute cursor-pointer top-0 left-0 right-0 bottom-0 rounded-full transition-colors ${
                          settings.analyticsEnabled ? 'bg-blue-600' : 'bg-slate-300 dark:bg-slate-600'
                        }`}></span>
                        <span className={`dot absolute left-1 bottom-1 w-4 h-4 rounded-full bg-white transition-transform ${
                          settings.analyticsEnabled ? 'transform translate-x-6' : ''
                        }`}></span>
                      </div>
                    </div>
                    
                    <div>
                      <label htmlFor="apiRateLimit" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                        API调用限流 (次/分钟) <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="apiRateLimit"
                        name="apiRateLimit"
                        type="number"
                        value={settings.apiRateLimit}
                        onChange={handleChange}
                        className={`w-full px-4 py-2 border ${
                          errors.apiRateLimit 
                            ? 'border-red-300 dark:border-red-700 focus:ring-red-500 focus:border-red-500' 
                            : 'border-slate-300 dark:border-slate-600 focus:ring-blue-500 focus:border-blue-500'
                        } rounded-lg focus:outline-none bg-white dark:bg-slate-800 text-slate-900 dark:text-white`}
                      />
                      {errors.apiRateLimit && (
                        <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.apiRateLimit}</p>
                      )}
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700">
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">自定义设置</h3>
                  
                  <div>
                    <label htmlFor="footerText" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                      页脚文本
                    </label>
                    <textarea
                      id="footerText"
                      name="footerText"
                      rows={2}
                      value={settings.footerText || ''}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-slate-800 text-slate-900 dark:text-white"
                    ></textarea>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      显示在网站底部的版权或其他信息
                    </p>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200 dark:border-slate-700">
                  <button
                    type="button"
                    onClick={() => {
                      // 重置表单为默认值
                      setSettings({
                        siteName: '塔尖AI',
                        contactEmail: 'contact@tajianai.com',
                        contactPhone: '400-123-4567',
                        enableRegistration: true,
                        defaultTheme: 'auto',
                        apiRateLimit: 100,
                        analyticsEnabled: true,
                        footerText: '© 2025 塔尖AI科技有限公司. 保留所有权利.'
                      });
                      setErrors({});
                    }}
                    className="px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-sm font-medium"
                  >
                    重置默认值
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-80 disabled:cursor-not-allowed text-sm font-medium"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fa-solid fa-spinner fa-spin mr-2"></i> 保存中...
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-save mr-2"></i> 保存设置
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}