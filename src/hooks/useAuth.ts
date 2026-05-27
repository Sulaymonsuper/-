import { useState, useEffect } from 'react';

interface User {
  id: number;
  name: string;
  email: string;
  company?: string;
}

// Mock auth для демонстрации (backend не запущен)
export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is logged in
    const savedUser = localStorage.getItem('mockUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      setError(null);
      setLoading(true);

      // Mock login
      const mockUser = {
        id: 1,
        name: 'Демо Пользователь',
        email: email,
        company: 'ООО Вентиляция'
      };

      localStorage.setItem('mockUser', JSON.stringify(mockUser));
      setUser(mockUser);

      return { success: true, user: mockUser };
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    company?: string
  ) => {
    try {
      setError(null);
      setLoading(true);

      // Mock register
      const mockUser = {
        id: 1,
        name,
        email,
        company
      };

      localStorage.setItem('mockUser', JSON.stringify(mockUser));
      setUser(mockUser);

      return { success: true, user: mockUser };
    } catch (err: any) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('mockUser');
    setUser(null);
  };

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
    isAuthenticated: !!user,
  };
}
