import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { BookOpen, Plus, LogOut } from 'lucide-react';

const Navigation = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Don't show navigation on auth pages
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';
  
  if (isAuthPage || !isAuthenticated) {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/decks" className="nav-brand">
          <BookOpen size={20} /> FlashCards
        </Link>
        
        <div className="nav-links">
          <Link 
            to="/decks" 
            className={`nav-link ${location.pathname === '/decks' ? 'active' : ''}`}
          >
            <BookOpen size={16} /> My Decks
          </Link>
          <Link 
            to="/add-card" 
            className={`nav-link ${location.pathname === '/add-card' ? 'active' : ''}`}
          >
            <Plus size={16} /> Add Card
          </Link>
        </div>

        <div className="nav-user">
          <span className="user-greeting">
            Hello, {user?.firstName || 'User'}!
          </span>
          <button 
            onClick={handleLogout}
            className="logout-button"
            title="Logout"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;