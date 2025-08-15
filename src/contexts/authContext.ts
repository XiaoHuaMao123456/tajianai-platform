import { createContext } from "react";

// 定义用户类型接口
export interface User {
  id?: number;
  username: string;
  email: string;
  role: 'user' | 'admin';
  [key: string]: any; // 允许其他属性
}

  // 定义AuthContext接口
  interface AuthContextType {
    isAuthenticated: boolean;
    user: User | null;
    login: (userData: User) => void;
    logout: () => void;
    setUser: (user: User | null) => void;
}

// 创建AuthContext并设置默认值
  export const AuthContext = createContext<AuthContextType>({
    isAuthenticated: false,
    user: null,
    login: () => {},
    logout: () => {},
  setUser: (user: User | null) => {}
  });