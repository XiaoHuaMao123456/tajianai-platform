import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <div className="w-32 h-32 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 mx-auto mb-8">
          <i className="fa-solid fa-exclamation-triangle text-5xl"></i>
        </div>
        
        <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-4">页面未找到</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">
          抱歉，您访问的页面不存在或已被移除。请检查您输入的URL是否正确。
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/">
            <button className="px-6 py-3 bg-blue-600 dark:bg-blue-500 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-600 transition-colors text-base font-medium shadow-lg shadow-blue-500/20">
              返回首页
            </button>
          </Link>
          
          <Link to="/contact">
            <button className="px-6 py-3 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors text-base font-medium">
              联系我们
            </button>
          </Link>
        </div>
      </motion.div>
      
      <div className="mt-12 text-center text-sm text-slate-500 dark:text-slate-500">
        <p>您可能是通过无效链接或书签访问此页面</p>
      </div>
    </div>
  );
}