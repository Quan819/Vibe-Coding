import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Check } from 'lucide-react';
import ProgressBar from './ProgressBar';

const FlashcardInterface = ({ deck }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [masteredCards, setMasteredCards] = useState(new Set());

  if (!deck || deck.length === 0) {
    return (
      <div className="bento-card h-full flex items-center justify-center text-secondary">
        <p>Your study deck will appear here.</p>
      </div>
    );
  }

  const currentCard = deck[currentIndex];
  const isMastered = masteredCards.has(currentIndex);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % deck.length);
    }, 150); // Small delay to let flip animation start reverting before content changes
  };

  const handlePrev = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + deck.length) % deck.length);
    }, 150);
  };

  const toggleMastered = () => {
    const newMastered = new Set(masteredCards);
    if (newMastered.has(currentIndex)) {
      newMastered.delete(currentIndex);
    } else {
      newMastered.add(currentIndex);
    }
    setMasteredCards(newMastered);
  };

  return (
    <div className="bento-card h-full flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-sm font-medium tracking-widest uppercase text-secondary">
          Study Deck
        </h2>
        <span className="text-sm font-mono text-secondary">
          {currentIndex + 1} / {deck.length}
        </span>
      </div>

      <div className="mb-6">
        <ProgressBar current={masteredCards.size} total={deck.length} />
        <p className="text-xs text-secondary mt-2 text-right">
          {masteredCards.size} mastered
        </p>
      </div>

      <div className="flex-1 flex items-center justify-center perspective-1000 w-full mb-8">
        <div 
          className={`w-full max-w-lg aspect-[3/2] relative transition-transform duration-500 preserve-3d cursor-pointer ${isFlipped ? 'rotate-y-180' : ''}`}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          {/* Front */}
          <div className="absolute inset-0 backface-hidden bg-surface-container-low rounded-xl border border-secondary/15 flex items-center justify-center p-8 shadow-sm">
            <p className="text-xl text-center text-on-surface font-medium">
              {currentCard.front}
            </p>
          </div>
          
          {/* Back */}
          <div className="absolute inset-0 backface-hidden rotate-y-180 bg-surface-container rounded-xl border border-primary/20 flex flex-col items-center justify-center p-8 shadow-sm">
            <h3 className="text-xs uppercase tracking-widest text-primary mb-4">Answer</h3>
            <p className="text-lg text-center text-on-surface">
              {currentCard.back}
            </p>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mt-auto">
        <button 
          onClick={handlePrev} 
          className="secondary-btn p-2 flex items-center justify-center rounded-full w-10 h-10"
          aria-label="Previous card"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button 
          onClick={toggleMastered}
          className={`px-4 py-2 rounded-[8px] flex items-center gap-2 text-sm font-medium transition-colors border ${
            isMastered 
              ? 'bg-surface-dim text-secondary border-secondary/20' 
              : 'bg-transparent text-primary border-primary/20 hover:bg-primary/5'
          }`}
        >
          <Check className="w-4 h-4" />
          {isMastered ? 'Mastered' : 'Mark as Mastered'}
        </button>

        <button 
          onClick={handleNext} 
          className="secondary-btn p-2 flex items-center justify-center rounded-full w-10 h-10"
          aria-label="Next card"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default FlashcardInterface;
