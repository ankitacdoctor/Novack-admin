// import React, { createContext, useState, useContext, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';

// const AuthContext = createContext({});

// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     // Check if user is logged in
//     const token = localStorage.getItem('novac_token');
//     const userData = localStorage.getItem('novac_user');
    
//     if (token && userData) {
//       setUser(JSON.parse(userData));
//     }
//     setLoading(false);
//   }, []);

//   const login = (email, password) => {
//     // Demo authentication
//     if (email === 'admin@novac.com' && password === 'admin123') {
//       const userData = {
//         id: '1',
//         email,
//         name: 'Admin User',
//         role: 'admin',
//       };
      
//       const token = 'mock-jwt-token-' + Date.now();
      
//       localStorage.setItem('novac_token', token);
//       localStorage.setItem('novac_user', JSON.stringify(userData));
      
//       setUser(userData);
//       return { success: true, user: userData };
//     }
    
//     return { success: false, message: 'Invalid credentials' };
//   };

//   const logout = () => {
//     localStorage.removeItem('novac_token');
//     localStorage.removeItem('novac_user');
//     setUser(null);
//     navigate('/login');
//   };

//   const value = {
//     user,
//     login,
//     logout,
//     loading,
//     isAuthenticated: !!user,
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };


// context/AuthContext.jsx



// import React, { createContext, useState, useContext, useEffect } from 'react';
// import { api } from '../services/api';

// const AuthContext = createContext({});

// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [isAuthenticated, setIsAuthenticated] = useState(false);

//   useEffect(() => {
//     checkAuthStatus();
//   }, []);

//   const checkAuthStatus = async () => {
//     try {
//       const token = localStorage.getItem('authToken');
//       if (token) {
//         // Verify token with backend
//         const response = await api.verifyToken();
//         if (response.success) {
//           setUser(response.data.user);
//           setIsAuthenticated(true);
//         }
//       }
//     } catch (error) {
//       console.error('Auth check failed:', error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ✅ Updated login function for mobile number
//   const login = async (mobile, password) => {
//     try {
//       setLoading(true);
      
//       const response = await api.login({ 
//         mobile, 
//         password 
//       });
      
//       if (response.success && response.data.token) {
//         // Save token
//         localStorage.setItem('authToken', response.data.token);
//         localStorage.setItem('userData', JSON.stringify(response.data.user));
        
//         setUser(response.data.user);
//         setIsAuthenticated(true);
        
//         return { success: true };
//       } else {
//         return { 
//           success: false, 
//           message: response.message || 'Login failed' 
//         };
//       }
//     } catch (error) {
//       console.error('Login error:', error);
//       return { 
//         success: false, 
//         message: error.response?.data?.message || 'Network error' 
//       };
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logout = () => {
//     localStorage.removeItem('authToken');
//     localStorage.removeItem('userData');
//     setUser(null);
//     setIsAuthenticated(false);
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         loading,
//         isAuthenticated,
//         login,
//         logout,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };


import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { api } from '../services/api';

const AuthContext = createContext({});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // ✅ Check authentication status on mount
  const checkAuthStatus = useCallback(async () => {
    try {
      setLoading(true);
      const result = await api.verifyToken();
      
      if (result.success) {
        setUser(result.data.user);
        setIsAuthenticated(true);
      } else {
        // Clear invalid tokens
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
        setUser(null);
        setIsAuthenticated(false);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      // Clear on error
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      setUser(null);
      setIsAuthenticated(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  // ✅ Login function with mobile number
  const login = async (mobile, password) => {
    try {
      setLoading(true);
      
      // Call API login
      const result = await api.login({ mobile, password });
      
      if (result.success) {
        // Store tokens and user data
        localStorage.setItem('authToken', result.data.token);
        localStorage.setItem('userData', JSON.stringify(result.data.user));
        
        // Update state
        setUser(result.data.user);
        setIsAuthenticated(true);
        
        return { success: true, user: result.data.user };
      } else {
        return { 
          success: false, 
          message: result.message || 'Login failed. Please check your credentials.' 
        };
      }
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        message: 'Network error. Please check your internet connection.' 
      };
    } finally {
      setLoading(false);
    }
  };

  // ✅ Logout function
  const logout = async () => {
    try {
      // Optional: Call logout API if you have one
      await api.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Always clear local storage
      localStorage.removeItem('authToken');
      localStorage.removeItem('userData');
      
      // Reset state
      setUser(null);
      setIsAuthenticated(false);
    }
  };

  // ✅ Update user profile (optional)
  const updateUser = (updatedData) => {
    setUser(prev => ({ ...prev, ...updatedData }));
    
    // Also update in localStorage
    const userData = localStorage.getItem('userData');
    if (userData) {
      const parsedData = JSON.parse(userData);
      localStorage.setItem('userData', JSON.stringify({ ...parsedData, ...updatedData }));
    }
  };

  // ✅ Refresh user data from API (optional)
  const refreshUser = async () => {
    try {
      const result = await api.verifyToken();
      if (result.success) {
        setUser(result.data.user);
        localStorage.setItem('userData', JSON.stringify(result.data.user));
      }
    } catch (error) {
      console.error('Refresh user error:', error);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated,
        login,
        logout,
        updateUser,
        refreshUser,
        checkAuthStatus,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};