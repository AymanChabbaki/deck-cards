import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { initializeMockData } from './services/mockApi';
import ProtectedRoute from './components/common/ProtectedRoute';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import DecksPage from './components/decks/DecksPage';
import DeckView from './components/decks/DeckView';
import AddCard from './components/cards/AddCard';
import Navigation from './components/common/Navigation';
import './App.css';

function App() {
  useEffect(() => {
    // Initialize mock data on app start
    initializeMockData();
  }, []);

  return (
    <AuthProvider>
      <Router>
        <div className="app">
          <Navigation />
          <main className="main-content">
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected routes */}
              <Route path="/decks" element={
                <ProtectedRoute>
                  <DecksPage />
                </ProtectedRoute>
              } />
              <Route path="/decks/:id" element={
                <ProtectedRoute>
                  <DeckView />
                </ProtectedRoute>
              } />
              <Route path="/add-card" element={
                <ProtectedRoute>
                  <AddCard />
                </ProtectedRoute>
              } />
              
              {/* Default redirect */}
              <Route path="/" element={<Navigate to="/decks" replace />} />
              <Route path="*" element={<Navigate to="/decks" replace />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
