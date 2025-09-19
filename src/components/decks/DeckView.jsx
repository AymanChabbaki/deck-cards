import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { CheckCircle, RotateCcw, Plus } from 'lucide-react';
import { api } from '../../services/mockApi';
import Card from '../cards/Card';

const DeckView = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [deck, setDeck] = useState(null);
  const [cards, setCards] = useState([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDeckAndCards = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch deck details and cards in parallel
        const [deckData, cardsData] = await Promise.all([
          api.getDeck(id),
          api.getCards(id)
        ]);

        if (!deckData) {
          setError('Deck not found');
          return;
        }

        setDeck(deckData);
        setCards(cardsData);
      } catch (err) {
        setError('Failed to load deck. Please try again.');
        console.error('Error fetching deck:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchDeckAndCards();
  }, [id]);

  const handleNextCard = () => {
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    }
  };

  const handlePreviousCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
    }
  };

  const handleRestart = () => {
    setCurrentCardIndex(0);
  };

  const handleGoToCard = (index) => {
    setCurrentCardIndex(index);
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading deck...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-message">
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
          <div className="error-actions">
            <button onClick={() => navigate('/decks')} className="back-button">
              Back to Decks
            </button>
            <button onClick={() => window.location.reload()} className="retry-button">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!cards.length) {
    return (
      <div className="empty-deck">
        <div className="empty-deck-content">
          <h2>{deck?.title}</h2>
          <p className="deck-description">{deck?.description}</p>
          <div className="empty-message">
            <h3>No cards in this deck yet</h3>
            <p>Add some flashcards to start studying!</p>
            <div className="empty-actions">
              <Link to={`/add-card?deckId=${id}`} className="add-card-button">
                <Plus size={16} />
                Add First Card
              </Link>
              <Link to="/decks" className="back-link">
                Back to Decks
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const currentCard = cards[currentCardIndex];
  const isLastCard = currentCardIndex === cards.length - 1;

  return (
    <div className="deck-view">
      <div className="deck-header">
        <div className="deck-info">
          <Link to="/decks" className="back-link">
            ← Back to Decks
          </Link>
          <h1 className="deck-title">{deck?.title}</h1>
          {deck?.description && (
            <p className="deck-description">{deck.description}</p>
          )}
        </div>
        
        <div className="deck-actions">
          <button onClick={handleRestart} className="restart-button">
            <RotateCcw size={16} />
            Restart Deck
          </button>
          <Link to={`/add-card?deckId=${id}`} className="add-card-button">
            <Plus size={16} />
            Add Card
          </Link>
        </div>
      </div>

      <div className="study-area">
        <Card
          card={currentCard}
          onNext={handleNextCard}
          onPrevious={handlePreviousCard}
          currentIndex={currentCardIndex}
          totalCards={cards.length}
        />

        {isLastCard && (
          <div className="completion-message">
            <h3><CheckCircle className="completion-icon" /> Great job!</h3>
            <p>You've reached the end of this deck.</p>
            <div className="completion-actions">
              <button onClick={handleRestart} className="restart-button">
                <RotateCcw size={16} />
                Study Again
              </button>
              <Link to="/decks" className="back-button">
                Back to Decks
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Card navigation thumbnails */}
      <div className="card-navigation">
        <h4>Quick Navigation</h4>
        <div className="card-thumbnails">
          {cards.map((card, index) => (
            <button
              key={card.id}
              onClick={() => handleGoToCard(index)}
              className={`card-thumbnail ${index === currentCardIndex ? 'active' : ''}`}
              title={`Card ${index + 1}: ${card.question.substring(0, 50)}...`}
            >
              {index + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DeckView;