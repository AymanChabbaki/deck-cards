import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/mockApi';
import { cardSchema, deckSchema } from '../../validation/schemas';

const AddCard = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [decks, setDecks] = useState([]);
  const [selectedDeckId, setSelectedDeckId] = useState(searchParams.get('deckId') || '');
  const [isCreatingDeck, setIsCreatingDeck] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form for adding cards
  const cardForm = useForm({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      deckId: selectedDeckId,
      question: '',
      answer: ''
    }
  });

  // Form for creating new deck
  const deckForm = useForm({
    resolver: zodResolver(deckSchema),
    defaultValues: {
      title: '',
      description: ''
    }
  });

  useEffect(() => {
    const fetchDecks = async () => {
      try {
        setLoading(true);
        const userDecks = await api.getDecks(user?.id || 'demo-user');
        setDecks(userDecks);
      } catch (error) {
        console.error('Error fetching decks:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDecks();
  }, [user]);

  useEffect(() => {
    // Update form when selected deck changes
    cardForm.setValue('deckId', selectedDeckId);
  }, [selectedDeckId, cardForm]);

  const onSubmitCard = async (data) => {
    try {
      await api.createCard(data);
      
      // Reset form but keep the same deck selected
      cardForm.reset({
        deckId: selectedDeckId,
        question: '',
        answer: ''
      });
      
      // Show success message
      alert('Card added successfully!');
      
      // Optionally redirect to deck view
      if (window.confirm('Card added! Would you like to view the deck?')) {
        navigate(`/decks/${selectedDeckId}`);
      }
    } catch (error) {
      console.error('Error creating card:', error);
      alert('Failed to add card. Please try again.');
    }
  };

  const onSubmitDeck = async (data) => {
    try {
      const newDeck = await api.createDeck(data, user?.id || 'demo-user');
      
      // Update decks list and select the new deck
      setDecks(prev => [...prev, newDeck]);
      setSelectedDeckId(newDeck.id);
      
      // Reset deck form and close creation mode
      deckForm.reset();
      setIsCreatingDeck(false);
      
      alert('Deck created successfully! You can now add cards to it.');
    } catch (error) {
      console.error('Error creating deck:', error);
      alert('Failed to create deck. Please try again.');
    }
  };

  const handleDeckChange = (e) => {
    const value = e.target.value;
    if (value === 'new') {
      setIsCreatingDeck(true);
      setSelectedDeckId('');
    } else {
      setSelectedDeckId(value);
      setIsCreatingDeck(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading decks...</p>
      </div>
    );
  }

  return (
    <div className="add-card-page">
      <div className="page-header">
        <Link to="/decks" className="back-link">
          ← Back to Decks
        </Link>
        <h1 className="page-title">Add New Flashcard</h1>
        <p className="page-subtitle">
          Create flashcards to enhance your learning experience
        </p>
      </div>

      <div className="add-card-content">
        {/* Deck Selection */}
        <div className="deck-selection">
          <h3>Choose a Deck</h3>
          <div className="deck-selector">
            <select
              value={isCreatingDeck ? 'new' : selectedDeckId}
              onChange={handleDeckChange}
              className="deck-select"
            >
              <option value="">Select a deck...</option>
              {decks.map(deck => (
                <option key={deck.id} value={deck.id}>
                  {deck.title} ({deck.cardCount} cards)
                </option>
              ))}
              <option value="new">+ Create New Deck</option>
            </select>
          </div>
        </div>

        {/* Create New Deck Form */}
        {isCreatingDeck && (
          <div className="create-deck-form">
            <h3>Create New Deck</h3>
            <form onSubmit={deckForm.handleSubmit(onSubmitDeck)} className="form">
              <div className="form-group">
                <label htmlFor="title" className="form-label">Deck Title *</label>
                <input
                  type="text"
                  id="title"
                  {...deckForm.register('title')}
                  className={`form-input ${deckForm.formState.errors.title ? 'form-input-error' : ''}`}
                  placeholder="Enter deck title"
                />
                {deckForm.formState.errors.title && (
                  <span className="form-error">{deckForm.formState.errors.title.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="description" className="form-label">Description</label>
                <textarea
                  id="description"
                  {...deckForm.register('description')}
                  className={`form-textarea ${deckForm.formState.errors.description ? 'form-input-error' : ''}`}
                  placeholder="Enter deck description (optional)"
                  rows="3"
                />
                {deckForm.formState.errors.description && (
                  <span className="form-error">{deckForm.formState.errors.description.message}</span>
                )}
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  onClick={() => setIsCreatingDeck(false)}
                  className="cancel-button"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={deckForm.formState.isSubmitting}
                  className="submit-button"
                >
                  {deckForm.formState.isSubmitting ? 'Creating...' : 'Create Deck'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Add Card Form */}
        {selectedDeckId && !isCreatingDeck && (
          <div className="add-card-form">
            <h3>Add New Card</h3>
            <form onSubmit={cardForm.handleSubmit(onSubmitCard)} className="form">
              <div className="form-group">
                <label htmlFor="question" className="form-label">Question *</label>
                <textarea
                  id="question"
                  {...cardForm.register('question')}
                  className={`form-textarea ${cardForm.formState.errors.question ? 'form-input-error' : ''}`}
                  placeholder="Enter the question or prompt"
                  rows="4"
                />
                {cardForm.formState.errors.question && (
                  <span className="form-error">{cardForm.formState.errors.question.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="answer" className="form-label">Answer *</label>
                <textarea
                  id="answer"
                  {...cardForm.register('answer')}
                  className={`form-textarea ${cardForm.formState.errors.answer ? 'form-input-error' : ''}`}
                  placeholder="Enter the answer or explanation"
                  rows="4"
                />
                {cardForm.formState.errors.answer && (
                  <span className="form-error">{cardForm.formState.errors.answer.message}</span>
                )}
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  onClick={() => navigate('/decks')}
                  className="cancel-button"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={cardForm.formState.isSubmitting}
                  className="submit-button"
                >
                  {cardForm.formState.isSubmitting ? 'Adding...' : 'Add Card'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Instructions */}
        {!selectedDeckId && !isCreatingDeck && (
          <div className="instructions">
            <h3>Getting Started</h3>
            <div className="instruction-steps">
              <div className="step">
                <span className="step-number">1</span>
                <p>Choose an existing deck or create a new one</p>
              </div>
              <div className="step">
                <span className="step-number">2</span>
                <p>Add your question and answer</p>
              </div>
              <div className="step">
                <span className="step-number">3</span>
                <p>Click "Add Card" to save it to your deck</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AddCard;