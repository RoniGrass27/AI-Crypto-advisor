import { createContext, useContext, useState, useEffect } from 'react';
import { authAPI, onboardingAPI } from '../services/api';

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [completedOnboarding, setCompletedOnboarding] = useState(false);
  const [loading, setLoading] = useState(true);

  // Initialize auth state from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (storedToken && storedUser) {
      setToken(storedToken);
      setUser(JSON.parse(storedUser));
      setIsAuthenticated(true);
      checkOnboardingStatus();
    } else {
      setLoading(false);
    }
  }, []);

  const checkOnboardingStatus = async () => {
    try {
      const data = await onboardingAPI.getPreferences();
      setCompletedOnboarding(data.completedOnboarding || false);
    } catch (error) {
      console.error('Error checking onboarding status:', error);
      setCompletedOnboarding(false);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const data = await authAPI.login(email, password);
      const { token: newToken, user: userData } = data;

      setToken(newToken);
      setUser(userData);
      setIsAuthenticated(true);

      // Store in localStorage
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(userData));

      // Check onboarding status
      await checkOnboardingStatus();

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Login failed. Please try again.',
      };
    }
  };

  const signup = async (email, name, password) => {
    try {
      const data = await authAPI.signup(email, name, password);
      const { token: newToken, user: userData } = data;

      setToken(newToken);
      setUser(userData);
      setIsAuthenticated(true);

      // Store in localStorage
      localStorage.setItem('token', newToken);
      localStorage.setItem('user', JSON.stringify(userData));

      // New users haven't completed onboarding
      setCompletedOnboarding(false);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.error || 'Signup failed. Please try again.',
      };
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setIsAuthenticated(false);
    setCompletedOnboarding(false);

    // Clear localStorage
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const updateOnboardingStatus = (status) => {
    setCompletedOnboarding(status);
  };

  const value = {
    user,
    token,
    isAuthenticated,
    completedOnboarding,
    loading,
    login,
    signup,
    logout,
    updateOnboardingStatus,
    checkOnboardingStatus,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

