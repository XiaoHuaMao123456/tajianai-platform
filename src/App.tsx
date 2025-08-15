import { Routes, Route, Navigate } from "react-router-dom";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Products from "@/pages/Products";
import Cases from "@/pages/Cases";
import Contact from "@/pages/Contact";
import Register from "@/pages/Register";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import UserProfile from "@/pages/UserProfile";
import ApiKeyManagement from "@/pages/ApiKeyManagement";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminUserManagement from "@/pages/admin/UserManagement";
import AdminWorksManagement from "@/pages/admin/WorksManagement";
import AdminApiKeyManagement from "@/pages/admin/ApiKeyManagement";
import AdminSettings from "@/pages/admin/Settings";
import AdminServiceManagement from "@/pages/admin/ServiceManagement";
import AdminKnowledgeBaseManagement from "@/pages/admin/KnowledgeBaseManagement";
import AdminPluginTemplateManagement from "@/pages/admin/PluginTemplateManagement";
import NotFound from "@/pages/NotFound";
import { useState, useEffect, useContext } from "react";
import { AuthContext } from '@/contexts/authContext';

  // 保护路由组件 - 要求用户已登录
  const ProtectedRoute = ({ children, requiredRole = null }) => {
    const { user, isAuthenticated } = useContext(AuthContext);
    
    // 如果用户未登录，重定向到登录页
    if (!isAuthenticated || !user) {
      return <Navigate to="/login" replace />;
    }
    
    // 如果需要特定角色，检查用户角色
    if (requiredRole && user.role !== requiredRole) {
      return <Navigate to="/dashboard" replace />;
    }
    
    return children;
  };

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // 检查本地存储中是否有用户信息
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setIsAuthenticated(true);
      setUser(parsedUser);
    }
  }, []);

  const login = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const updateUser = (userData) => {
    setUser(userData);
    if (userData) {
      setIsAuthenticated(true);
      localStorage.setItem('user', JSON.stringify(userData));
    } else {
      setIsAuthenticated(false);
      localStorage.removeItem('user');
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem('user');
    // 清除记住我的cookie
    document.cookie = "rememberedUser=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  };

  return (
  <AuthContext.Provider
  value={{ isAuthenticated, user, login, logout, updateUser, setUser }}
  >
      <Routes>
         {/* 公开路由 */}
         <Route path="/" element={<Home />} />
         <Route path="/about" element={<About />} />
         <Route path="/products" element={<Products />} />
         <Route path="/cases" element={<Cases />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/register" element={<Register />} />
         <Route path="/login" element={<Login />} />
        
        {/* 用户路由 - 需要登录 */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <UserProfile />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/api-keys" element={
            <ProtectedRoute>
              <ApiKeyManagement />
            </ProtectedRoute>
          } 
        />
        
        {/* 管理员路由 - 需要管理员权限 */}
        <Route 
          path="/admin/dashboard" 
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/users" 
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminUserManagement />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/admin/works" 
          element={
            <ProtectedRoute requiredRole="admin">
              <AdminWorksManagement />
            </ProtectedRoute>
          } 
        />
   <Route 
           path="/admin/api-keys" 
           element={
             <ProtectedRoute requiredRole="admin">
               <AdminApiKeyManagement />
             </ProtectedRoute>
           } 
         />
          <Route 
           path="/admin/service-management" 
           element={
             <ProtectedRoute requiredRole="admin">
                <AdminServiceManagement />
             </ProtectedRoute>
           } 
         />
          <Route 
            path="/admin/knowledge" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminKnowledgeBaseManagement />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/admin/plugins" 
            element={
              <ProtectedRoute requiredRole="admin">
                <AdminPluginTemplateManagement />
              </ProtectedRoute>
            } 
          />
          <Route 
           path="/admin/settings" 
           element={
             <ProtectedRoute requiredRole="admin">
               <AdminSettings />
             </ProtectedRoute>
           } 
         />
        
        {/* 404页面 */}
        <Route path="/404" element={<NotFound />} />
        <Route path="*" element={<Navigate to="/404" replace />} />
      </Routes>
    </AuthContext.Provider>
  );
}