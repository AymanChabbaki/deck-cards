import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link, useNavigate } from 'react-router-dom';
import { Rocket, Shield, Globe, Star } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { registerSchema } from '../../validation/schemas';

const Register = () => {
  const navigate = useNavigate();
  const { register: authRegister } = useAuth();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError
  } = useForm({
    resolver: zodResolver(registerSchema)
  });

  const onSubmit = async (data) => {
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if user already exists
      const storedUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
      const userExists = storedUsers.find(u => u.email === data.email);
      
      if (userExists) {
        setError('email', {
          message: 'An account with this email already exists'
        });
        return;
      }
      
      // Create new user
      const newUser = {
        id: Date.now().toString(),
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        password: data.password, // In real app, this would be hashed
        createdAt: new Date().toISOString()
      };
      
      // Save to localStorage (simulating database)
      const updatedUsers = [...storedUsers, newUser];
      localStorage.setItem('registeredUsers', JSON.stringify(updatedUsers));
      
      // Register user in auth context
      authRegister({
        id: newUser.id,
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName
      });
      
      navigate('/decks');
    } catch (error) {
      setError('root', {
        message: 'Registration failed. Please try again.'
      });
    }
  };

  return (
    <div className="auth-container split-layout">
      {/* Left side - Animated Text Panel */}
      <div className="auth-text-panel register-panel">
        <div className="text-content">
          <h1 className="hero-title">
            Join Thousands of 
            <span className="gradient-text"> Successful Learners</span>
          </h1>
          
          <div className="features-list">
            <div className="feature-item">
              <Rocket className="feature-icon" />
              <div>
                <h3>Launch Your Learning</h3>
                <p>Start creating personalized study materials instantly</p>
              </div>
            </div>
            
            <div className="feature-item">
              <Shield className="feature-icon" />
              <div>
                <h3>Secure & Private</h3>
                <p>Your data is protected with enterprise-grade security</p>
              </div>
            </div>
            
            <div className="feature-item">
              <Globe className="feature-icon" />
              <div>
                <h3>Study Anywhere</h3>
                <p>Access your flashcards on any device, anytime</p>
              </div>
            </div>
            
            <div className="feature-item">
              <Star className="feature-icon" />
              <div>
                <h3>Proven Results</h3>
                <p>Join students who improved their grades by 40%</p>
              </div>
            </div>
          </div>
          
          <div className="floating-cards">
            <div className="floating-card card-1">
              <div className="card-front">JavaScript</div>
            </div>
            <div className="floating-card card-2">
              <div className="card-front">History</div>
            </div>
            <div className="floating-card card-3">
              <div className="card-front">Biology</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Register Form */}
      <div className="auth-form-panel">
        <div className="auth-card">
          <h2 className="auth-title">Create Account</h2>
          <p className="auth-subtitle">Start your learning journey today</p>
          
          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <div className="form-row">
              <div className="form-group form-group-half">
                <label htmlFor="firstName" className="form-label">First Name</label>
                <input
                  type="text"
                  id="firstName"
                  {...register('firstName')}
                  className={`form-input ${errors.firstName ? 'form-input-error' : ''}`}
                  placeholder="First name"
                />
                {errors.firstName && (
                  <span className="form-error">{errors.firstName.message}</span>
                )}
              </div>

              <div className="form-group form-group-half">
                <label htmlFor="lastName" className="form-label">Last Name</label>
                <input
                  type="text"
                  id="lastName"
                  {...register('lastName')}
                  className={`form-input ${errors.lastName ? 'form-input-error' : ''}`}
                  placeholder="Last name"
                />
                {errors.lastName && (
                  <span className="form-error">{errors.lastName.message}</span>
                )}
              </div>
            </div>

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
                placeholder="Create a password"
              />
              {errors.password && (
                <span className="form-error">{errors.password.message}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                {...register('confirmPassword')}
                className={`form-input ${errors.confirmPassword ? 'form-input-error' : ''}`}
                placeholder="Confirm your password"
              />
              {errors.confirmPassword && (
                <span className="form-error">{errors.confirmPassword.message}</span>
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
              {isSubmitting ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Already have an account?{' '}
              <Link to="/login" className="auth-link">
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;