import React, { useState } from 'react';
import { RotateCcw, ChevronLeft, ChevronRight } from 'lucide-react';

const Card = ({ card, onNext, onPrevious, currentIndex, totalCards }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleCardClick = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    setIsFlipped(false); // Reset flip state for next card
    onNext();
  };

  const handlePrevious = () => {
    setIsFlipped(false); // Reset flip state for previous card
    onPrevious();
  };

  return (
    <div className="flashcard-container">
      <div className="card-header">
        <div className="card-progress">
          <span className="card-counter">
            {currentIndex + 1} of {totalCards}
          </span>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ width: `${((currentIndex + 1) / totalCards) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div 
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleCardClick}
      >
        <div className="flashcard-inner">
          <div className="flashcard-front">
            <div className="card-content">
              <div className="card-label">Question</div>
              <div className="card-text">{card.question}</div>
            </div>
            <div className="flip-hint">Click to reveal answer</div>
          </div>
          
          <div className="flashcard-back">
            <div className="card-content">
              <div className="card-label">Answer</div>
              <div className="card-text">{card.answer}</div>
            </div>
            <div className="flip-hint">Click to see question</div>
          </div>
        </div>
      </div>

      <div className="card-controls">
        <button 
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="nav-button prev-button"
        >
          <ChevronLeft size={18} /> Previous
        </button>
        
        <button 
          onClick={handleCardClick}
          className="flip-button"
        >
          <RotateCcw size={18} /> {isFlipped ? 'Show Question' : 'Show Answer'}
        </button>
        
        <button 
          onClick={handleNext}
          disabled={currentIndex === totalCards - 1}
          className="nav-button next-button"
        >
          Next <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
};

export default Card;