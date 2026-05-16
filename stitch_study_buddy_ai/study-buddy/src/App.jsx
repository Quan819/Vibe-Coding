import React, { useState, useEffect } from 'react';
import InputArea from './components/InputArea';
import FlashcardInterface from './components/FlashcardInterface';
import DeckHistory from './components/DeckHistory';
import { supabase } from './supabaseClient';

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
    const { data, error } = await supabase
      .from('decks')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) {
      console.error('Error fetching decks:', error);
    } else {
      setSavedDecks(data || []);
    }
  };

  const handleSelectDeck = async (deckId) => {
    setCurrentDeckId(deckId);
    setError(null);
    const { data, error } = await supabase
      .from('flashcards')
      .select('*')
      .eq('deck_id', deckId);
      
    if (error) {
      console.error('Error fetching flashcards:', error);
      setError('Failed to load the selected deck.');
    } else {
      setDeck(data || []);
    }
  };

  const handleGenerate = async (text) => {
    setIsGenerating(true);
    setError(null);
    try {
      const response = await fetch('http://localhost:3001/api/generate-flashcards', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate flashcards');
      }

      const generatedFlashcards = await response.json();
      
      // Save to Supabase
      const title = generatedFlashcards[0]?.front 
        ? generatedFlashcards[0].front.substring(0, 50) + (generatedFlashcards[0].front.length > 50 ? '...' : '') 
        : 'Generated Deck';
        
      const { data: deckData, error: deckError } = await supabase
        .from('decks')
        .insert([{ title }])
        .select()
        .single();
        
      if (deckError) throw deckError;
      
      const flashcardsToInsert = generatedFlashcards.map(card => ({
        deck_id: deckData.id,
        front: card.front,
        back: card.back
      }));
      
      const { error: cardsError } = await supabase
        .from('flashcards')
        .insert(flashcardsToInsert);
        
      if (cardsError) throw cardsError;
      
      setDeck(generatedFlashcards);
      setCurrentDeckId(deckData.id);
      fetchDecks(); // Refresh list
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
