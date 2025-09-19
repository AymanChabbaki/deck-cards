import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/mockApi';
import { Search, BookOpen, Plus, X } from 'lucide-react';

const DecksPage = () => {
  const [decks, setDecks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const { user } = useAuth();

  useEffect(() => {
    const fetchDecks = async () => {
      try {
        setLoading(true);
        setError(null);
        const userDecks = await api.getDecks(user?.id || 'demo-user');
        setDecks(userDecks);
      } catch (err) {
        setError('Failed to load decks. Please try again.');
        console.error('Error fetching decks:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchDecks();
    }
  }, [user]);

  // Filter decks based on search query
  const filteredDecks = decks.filter(deck =>
    deck.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    deck.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading your decks...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="retry-button"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="decks-page">
      <div className="page-header">
        <h1 className="page-title">My Flashcard Decks</h1>
        <p className="page-subtitle">
          Organize your learning with custom flashcard decks
        </p>
      </div>

      <div className="page-controls">
        <div className="search-container">
          <input
            type="text"
            placeholder="Search decks..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="search-input"
          />
          <span className="search-icon">
            <Search size={18} />
          </span>
        </div>
        
        <div className="deck-stats">
          <span className="stats-text">
            {filteredDecks.length} deck{filteredDecks.length !== 1 ? 's' : ''} found
          </span>
        </div>
      </div>

      {filteredDecks.length === 0 ? (
        <div className="empty-state">
          {searchQuery ? (
            <div className="no-results">
              <h3>No decks found</h3>
              <p>No decks match your search criteria.</p>
              <button 
                onClick={() => setSearchQuery('')}
                className="clear-search-button"
              >
                Clear Search
              </button>
            </div>
          ) : (
            <div className="no-decks">
              <h3>Welcome to FlashCards!</h3>
              <p>You don't have any decks yet. Start learning by creating your first deck.</p>
              <Link to="/add-card" className="create-deck-button">
                <Plus size={18} /> Create Your First Deck
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="decks-grid">
          {filteredDecks.map(deck => (
            <div key={deck.id} className="deck-card">
              <div className="deck-card-header">
                <h3 className="deck-title">{deck.title}</h3>
                <span className="card-count">{deck.cardCount} cards</span>
              </div>
              
              <div className="deck-card-body">
                <p className="deck-description">
                  {deck.description || 'No description available'}
                </p>
              </div>
              
              <div className="deck-card-footer">
                <div className="deck-dates">
                  <span className="deck-date">
                    Updated: {formatDate(deck.updatedAt)}
                  </span>
                </div>
                
                <div className="deck-actions">
                  <Link 
                    to={`/decks/${deck.id}`} 
                    className="study-button"
                  >
                    Study Cards
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DecksPage;