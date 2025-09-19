import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { BookOpen, Zap, Users, TrendingUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { loginSchema } from '../../validation/schemas';

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError
  } = useForm({
    resolver: zodResolver(loginSchema)
  });

  const onSubmit = async (data) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock authentication - check against stored users or use default
      const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const user = storedUsers.find(u => u.email === data.email && u.password === data.password);
      
      if (user) {
        // Login successful
        login({
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName
        });
        navigate('/decks');
      } else {
        // Check for demo user
        if (data.email === 'demo@example.com' && data.password === 'password123') {
          login({
            id: 'demo-user',
            email: 'demo@example.com',
            firstName: 'Demo',
            lastName: 'User'
          });
          navigate('/decks');
        } else {
          setError('root', {
            message: 'Invalid email or password'
          });
        }
      }
    } catch (error) {
      setError('root', {
        message: 'Login failed. Please try again.'
      });
    }
  };

  return (
    <div className="auth-container split-layout">
      {/* Left side - Login Form */}
      <div className="auth-form-panel">
        <div className="auth-card">
          <h2 className="auth-title">Welcome Back</h2>
          <p className="auth-subtitle">Sign in to your account</p>
          
          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email</label>
              <input
                type="email"
                id="email"
                {...register('email')}
                className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                placeholder="Enter your email"
              />
              {errors.email && (
                <span className="form-error">{errors.email.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                {...register('password')}
                className={`form-input ${errors.password ? 'form-input-error' : ''}`}
                placeholder="Enter your password"
              />
              {errors.password && (
                <span className="form-error">{errors.password.message}</span>
              )}
            </div>

            {errors.root && (
              <div className="form-error form-error-general">
                {errors.root.message}
              </div>
            )}

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="auth-button"
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Don't have an account?{' '}
              <Link to="/register" className="auth-link">
                Sign up here
              </Link>
            </p>
            <div className="demo-info">
              <p className="demo-text">Demo credentials:</p>
              <p className="demo-credentials">Email: demo@example.com</p>
              <p className="demo-credentials">Password: password123</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Animated Text Panel */}
      <div className="auth-text-panel login-panel">
        <div className="text-content">
          <h1 className="hero-title">
            Master Any Subject with 
            <span className="gradient-text"> Smart Flashcards</span>
          </h1>
          
          <div className="features-list">
            <div className="feature-item">
              <BookOpen className="feature-icon" />
              <div>
                <h3>Organized Learning</h3>
                <p>Create and organize your flashcard decks by subject</p>
              </div>
            </div>
            
            <div className="feature-item">
              <Zap className="feature-icon" />
              <div>
                <h3>Quick Study Sessions</h3>
                <p>Flip through cards with intuitive controls</p>
              </div>
            </div>
            
            <div className="feature-item">
              <TrendingUp className="feature-icon" />
              <div>
                <h3>Track Progress</h3>
                <p>Monitor your learning journey and improvement</p>
              </div>
            </div>
            
            <div className="feature-item">
              <Users className="feature-icon" />
              <div>
                <h3>Share Knowledge</h3>
                <p>Collaborate and share decks with others</p>
              </div>
            </div>
          </div>
          
          <div className="floating-cards">
            <div className="floating-card card-1">
              <div className="card-front">What is React?</div>
            </div>
            <div className="floating-card card-2">
              <div className="card-front">Python</div>
            </div>
            <div className="floating-card card-3">
              <div className="card-front">AI & ML</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;