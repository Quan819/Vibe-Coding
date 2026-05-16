import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';

const InputArea = ({ onGenerate, isGenerating }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim() && !isGenerating) {
      onGenerate(text);
    }
  };

  return (
    <div className={`bento-card h-full flex flex-col ${isGenerating ? 'ai-glass ring-2 ring-primary/20' : ''}`}>
      <h2 className="text-sm font-medium tracking-widest uppercase text-secondary mb-4">
        Lecture Material
      </h2>
      
      <form onSubmit={handleSubmit} className="flex-1 flex flex-col relative">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your lecture notes or text here..."
          className="input-field flex-1 resize-none bg-surface-container-low/50"
          disabled={isGenerating}
        />
        
        <div className="mt-4 flex justify-end">
          <button 
            type="submit" 
            className="primary-btn flex items-center gap-2"
            disabled={!text.trim() || isGenerating}
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Synthesizing...
              </>
            ) : (
              'Generate Deck'
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default InputArea;
