import React, { useState, useEffect } from 'react';
import InputArea from './components/InputArea';
import FlashcardInterface from './components/FlashcardInterface';
import DeckHistory from './components/DeckHistory';

function App() {
  const [deck, setDeck] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);
  const [savedDecks, setSavedDecks] = useState([]);
  const [currentDeckId, setCurrentDeckId] = useState(null);

  useEffect(() => {
    fetchDecks();
  }, []);

  const fetchDecks = async () => {
    try {
      const res = await fetch('/api/decks');
      if (res.ok) {
        const data = await res.json();
        setSavedDecks(data);
      }
    } catch (err) {
      console.error('Error fetching decks:', err);
    }
  };

  const handleSelectDeck = async (deckId) => {
    setCurrentDeckId(deckId);
    setError(null);
    try {
      const res = await fetch(`/api/flashcards?deck_id=${deckId}`);
      if (!res.ok) throw new Error('Failed to load deck');
      const data = await res.json();
      setDeck(data);
    } catch (err) {
      console.error('Error fetching flashcards:', err);
      setError('Failed to load the selected deck.');
    }
  };

  const handleGenerate = async (text) => {
    setIsGenerating(true);
    setError(null);
    try {
      const aiRes = await fetch('/api/generate-flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!aiRes.ok) throw new Error('Failed to generate flashcards');
      const generatedFlashcards = await aiRes.json();

      const title = generatedFlashcards[0]?.front
        ? generatedFlashcards[0].front.substring(0, 50) +
          (generatedFlashcards[0].front.length > 50 ? '...' : '')
        : 'Generated Deck';

      const deckRes = await fetch('/api/decks', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title }),
      });
      if (!deckRes.ok) throw new Error('Failed to save deck');
      const deckData = await deckRes.json();

      const cardsRes = await fetch('/api/flashcards', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          cards: generatedFlashcards.map((card) => ({
            deckId: deckData.id,
            front: card.front,
            back: card.back,
          })),
        }),
      });
      if (!cardsRes.ok) throw new Error('Failed to save flashcards');

      setDeck(generatedFlashcards);
      setCurrentDeckId(deckData.id);
      fetchDecks();
    } catch (err) {
      console.error(err);
      setError('An error occurred. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="min-h-screen max-w-[1400px] mx-auto p-8">
      <header className="mb-12 border-b border-secondary/15 pb-6">
        <h1 className="text-3xl font-semibold tracking-tight text-primary">
          Study Buddy
        </h1>
        <p className="text-secondary mt-2">
          Focused Scholastic Synthesis Engine
        </p>
      </header>

      <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-200px)] min-h-[600px]">
        {/* Left Column: History (3 columns) */}
        <div className="lg:col-span-3 h-full">
          <DeckHistory
            decks={savedDecks}
            onSelectDeck={handleSelectDeck}
            currentDeckId={currentDeckId}
          />
        </div>

        {/* Middle Column: Input (3 columns) */}
        <div className="lg:col-span-3 h-full">
          <InputArea onGenerate={handleGenerate} isGenerating={isGenerating} />
        </div>

        {/* Right Column: Flashcards (6 columns) */}
        <div className="lg:col-span-6 h-full">
          {error ? (
            <div className="bento-card h-full flex items-center justify-center border-error/30 bg-error/5 text-error">
              <p>{error}</p>
            </div>
          ) : (
            <FlashcardInterface deck={deck} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
