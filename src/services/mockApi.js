// Mock data for flashcard decks and cards
const mockDecks = [
  {
    id: '1',
    title: 'JavaScript Fundamentals',
    description: 'Learn the basics of JavaScript programming',
    cardCount: 10,
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-20T15:30:00Z',
    userId: 'demo-user'
  },
  {
    id: '2',
    title: 'React Hooks',
    description: 'Master React hooks including useState, useEffect, and custom hooks',
    cardCount: 15,
    createdAt: '2024-01-10T09:00:00Z',
    updatedAt: '2024-01-25T11:20:00Z',
    userId: 'demo-user'
  },
  {
    id: '3',
    title: 'Web Development Concepts',
    description: 'Core concepts every web developer should know',
    cardCount: 8,
    createdAt: '2024-01-05T14:00:00Z',
    updatedAt: '2024-01-18T16:45:00Z',
    userId: 'demo-user'
  },
  {
    id: '4',
    title: 'CSS Flexbox & Grid',
    description: 'Modern CSS layout techniques',
    cardCount: 12,
    createdAt: '2024-01-08T11:30:00Z',
    updatedAt: '2024-01-22T09:15:00Z',
    userId: 'demo-user'
  }
];

const mockCards = [
  // JavaScript Fundamentals
  {
    id: '1',
    deckId: '1',
    question: 'What is the difference between let, const, and var in JavaScript?',
    answer: 'var is function-scoped and can be redeclared. let is block-scoped and can be reassigned but not redeclared. const is block-scoped and cannot be reassigned or redeclared.',
    createdAt: '2024-01-15T10:05:00Z'
  },
  {
    id: '2',
    deckId: '1',
    question: 'What is a closure in JavaScript?',
    answer: 'A closure is a function that has access to variables in its outer (enclosing) scope even after the outer function has returned.',
    createdAt: '2024-01-15T10:10:00Z'
  },
  {
    id: '3',
    deckId: '1',
    question: 'What is the difference between == and === in JavaScript?',
    answer: '== performs type coercion and compares values, while === compares both value and type without coercion.',
    createdAt: '2024-01-15T10:15:00Z'
  },
  
  // React Hooks
  {
    id: '4',
    deckId: '2',
    question: 'What is the useState hook used for?',
    answer: 'useState is used to add state variables to functional components. It returns an array with the current state value and a setter function.',
    createdAt: '2024-01-10T09:05:00Z'
  },
  {
    id: '5',
    deckId: '2',
    question: 'When does useEffect run?',
    answer: 'useEffect runs after every render by default. You can control when it runs using the dependency array as the second argument.',
    createdAt: '2024-01-10T09:10:00Z'
  },
  {
    id: '6',
    deckId: '2',
    question: 'How do you create a custom hook?',
    answer: 'Create a function that starts with "use" and can call other hooks. Custom hooks allow you to extract component logic into reusable functions.',
    createdAt: '2024-01-10T09:15:00Z'
  },
  
  // Web Development Concepts
  {
    id: '7',
    deckId: '3',
    question: 'What is the difference between HTTP and HTTPS?',
    answer: 'HTTPS is HTTP with SSL/TLS encryption, providing secure communication between client and server.',
    createdAt: '2024-01-05T14:05:00Z'
  },
  {
    id: '8',
    deckId: '3',
    question: 'What is responsive web design?',
    answer: 'Responsive design ensures websites work well on all devices by using flexible layouts, images, and CSS media queries.',
    createdAt: '2024-01-05T14:10:00Z'
  },
  
  // CSS Flexbox & Grid
  {
    id: '9',
    deckId: '4',
    question: 'What is the main axis in Flexbox?',
    answer: 'The main axis is the primary axis along which flex items are laid out. It\'s defined by the flex-direction property.',
    createdAt: '2024-01-08T11:35:00Z'
  },
  {
    id: '10',
    deckId: '4',
    question: 'What is the difference between Grid and Flexbox?',
    answer: 'Grid is two-dimensional (rows and columns) for complex layouts, while Flexbox is one-dimensional for simpler layouts and alignment.',
    createdAt: '2024-01-08T11:40:00Z'
  }
];

// Initialize localStorage with mock data if not already present
export const initializeMockData = () => {
  if (!localStorage.getItem('flashcardDecks')) {
    localStorage.setItem('flashcardDecks', JSON.stringify(mockDecks));
  }
  if (!localStorage.getItem('flashcardCards')) {
    localStorage.setItem('flashcardCards', JSON.stringify(mockCards));
  }
};

// Simulate API delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Mock API functions
export const api = {
  // Deck operations
  async getDecks(userId) {
    await delay(500);
    const decks = JSON.parse(localStorage.getItem('flashcardDecks') || '[]');
    return decks.filter(deck => deck.userId === userId);
  },

  async getDeck(deckId) {
    await delay(300);
    const decks = JSON.parse(localStorage.getItem('flashcardDecks') || '[]');
    return decks.find(deck => deck.id === deckId);
  },

  async createDeck(deckData, userId) {
    await delay(400);
    const decks = JSON.parse(localStorage.getItem('flashcardDecks') || '[]');
    const newDeck = {
      id: Date.now().toString(),
      ...deckData,
      userId,
      cardCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    const updatedDecks = [...decks, newDeck];
    localStorage.setItem('flashcardDecks', JSON.stringify(updatedDecks));
    return newDeck;
  },

  async updateDeck(deckId, deckData) {
    await delay(400);
    const decks = JSON.parse(localStorage.getItem('flashcardDecks') || '[]');
    const updatedDecks = decks.map(deck => 
      deck.id === deckId 
        ? { ...deck, ...deckData, updatedAt: new Date().toISOString() }
        : deck
    );
    localStorage.setItem('flashcardDecks', JSON.stringify(updatedDecks));
    return updatedDecks.find(deck => deck.id === deckId);
  },

  async deleteDeck(deckId) {
    await delay(300);
    const decks = JSON.parse(localStorage.getItem('flashcardDecks') || '[]');
    const cards = JSON.parse(localStorage.getItem('flashcardCards') || '[]');
    
    // Remove deck
    const updatedDecks = decks.filter(deck => deck.id !== deckId);
    localStorage.setItem('flashcardDecks', JSON.stringify(updatedDecks));
    
    // Remove associated cards
    const updatedCards = cards.filter(card => card.deckId !== deckId);
    localStorage.setItem('flashcardCards', JSON.stringify(updatedCards));
    
    return { success: true };
  },

  // Card operations
  async getCards(deckId) {
    await delay(400);
    const cards = JSON.parse(localStorage.getItem('flashcardCards') || '[]');
    return cards.filter(card => card.deckId === deckId);
  },

  async createCard(cardData) {
    await delay(400);
    const cards = JSON.parse(localStorage.getItem('flashcardCards') || '[]');
    const decks = JSON.parse(localStorage.getItem('flashcardDecks') || '[]');
    
    const newCard = {
      id: Date.now().toString(),
      ...cardData,
      createdAt: new Date().toISOString()
    };
    
    const updatedCards = [...cards, newCard];
    localStorage.setItem('flashcardCards', JSON.stringify(updatedCards));
    
    // Update deck card count
    const updatedDecks = decks.map(deck => 
      deck.id === cardData.deckId 
        ? { ...deck, cardCount: deck.cardCount + 1, updatedAt: new Date().toISOString() }
        : deck
    );
    localStorage.setItem('flashcardDecks', JSON.stringify(updatedDecks));
    
    return newCard;
  },

  async updateCard(cardId, cardData) {
    await delay(400);
    const cards = JSON.parse(localStorage.getItem('flashcardCards') || '[]');
    const updatedCards = cards.map(card => 
      card.id === cardId 
        ? { ...card, ...cardData }
        : card
    );
    localStorage.setItem('flashcardCards', JSON.stringify(updatedCards));
    return updatedCards.find(card => card.id === cardId);
  },

  async deleteCard(cardId) {
    await delay(300);
    const cards = JSON.parse(localStorage.getItem('flashcardCards') || '[]');
    const cardToDelete = cards.find(card => card.id === cardId);
    
    if (cardToDelete) {
      const updatedCards = cards.filter(card => card.id !== cardId);
      localStorage.setItem('flashcardCards', JSON.stringify(updatedCards));
      
      // Update deck card count
      const decks = JSON.parse(localStorage.getItem('flashcardDecks') || '[]');
      const updatedDecks = decks.map(deck => 
        deck.id === cardToDelete.deckId 
          ? { ...deck, cardCount: Math.max(0, deck.cardCount - 1), updatedAt: new Date().toISOString() }
          : deck
      );
      localStorage.setItem('flashcardDecks', JSON.stringify(updatedDecks));
    }
    
    return { success: true };
  }
};