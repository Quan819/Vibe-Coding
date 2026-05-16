import React from 'react';
import { Clock, BookOpen } from 'lucide-react';

const DeckHistory = ({ decks, onSelectDeck, currentDeckId }) => {
  return (
    <div className="bento-card h-full flex flex-col overflow-hidden">
      <h2 className="text-sm font-medium tracking-widest uppercase text-secondary mb-4 flex items-center gap-2">
        <Clock className="w-4 h-4" /> Past Decks
      </h2>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar">
        {decks.length === 0 ? (
          <p className="text-xs text-secondary/60 italic text-center mt-4">No saved decks yet.</p>
        ) : (
          decks.map(deck => (
            <button
              key={deck.id}
              onClick={() => onSelectDeck(deck.id)}
              className={`w-full text-left p-3 rounded-xl border transition-all flex items-start gap-3 ${
                currentDeckId === deck.id
                  ? 'bg-primary/10 border-primary/30 text-primary'
                  : 'bg-surface-container-low/50 border-secondary/10 text-on-surface hover:bg-surface-container hover:border-secondary/30'
              }`}
            >
              <BookOpen className={`w-4 h-4 mt-0.5 shrink-0 ${currentDeckId === deck.id ? 'text-primary' : 'text-secondary'}`} />
              <div>
                <p className="text-sm font-medium line-clamp-2 leading-snug">{deck.title}</p>
                <p className="text-[10px] text-secondary/70 mt-1 uppercase tracking-wider">
                  {new Date(deck.created_at).toLocaleDateString()}
                </p>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default DeckHistory;
