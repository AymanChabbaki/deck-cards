import React, { createContext, useContext, useReducer, useEffect } from 'react';

// Authentication action types
export const AUTH_ACTIONS = {
  LOGIN: 'LOGIN',
  LOGOUT: 'LOGOUT',
  REGISTER: 'REGISTER',
  RESTORE_SESSION: 'RESTORE_SESSION'
};

// Initial authentication state
const initialState = {
  user: null,
  isAuthenticated: false,
  loading: true
};

// Authentication reducer
const authReducer = (state, action) => {
  switch (action.type) {
    case AUTH_ACTIONS.LOGIN:
    case AUTH_ACTIONS.REGISTER:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        loading: false
      };
    case AUTH_ACTIONS.LOGOUT:
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        loading: false
      };
    case AUTH_ACTIONS.RESTORE_SESSION:
      return {
        ...state,
        user: action.payload,
        isAuthenticated: !!action.payload,
        loading: false
      };
    default:
      return state;
  }
};

// Create context
const AuthContext = createContext();

// AuthProvider component
export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        dispatch({ type: AUTH_ACTIONS.RESTORE_SESSION, payload: user });
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('user');
        dispatch({ type: AUTH_ACTIONS.RESTORE_SESSION, payload: null });
      }
    } else {
      dispatch({ type: AUTH_ACTIONS.RESTORE_SESSION, payload: null });
    }
  }, []);

  // Auth action functions
  const login = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    dispatch({ type: AUTH_ACTIONS.LOGIN, payload: userData });
  };

  const register = (userData) => {
    localStorage.setItem('user', JSON.stringify(userData));
    dispatch({ type: AUTH_ACTIONS.REGISTER, payload: userData });
  };

  const logout = () => {
    localStorage.removeItem('user');
    dispatch({ type: AUTH_ACTIONS.LOGOUT });
  };

  const value = {
    user: state.user,
    isAuthenticated: state.isAuthenticated,
    loading: state.loading,
    login,
    register,
    logout
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};