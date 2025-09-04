import React, { useEffect } from 'react';
import { Language } from '../types';
import { UI_TEXT, PROMPT_TEMPLATES } from '../constants';
import { CloseIcon } from './icons';

interface PromptStoreProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
  onSelectPrompt: (prompt: string) => void;
}

export const PromptStore: React.FC<PromptStoreProps> = ({ isOpen, language, onClose, onSelectPrompt }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePromptClick = (text: string) => {
    onSelectPrompt(text);
    onClose();
  };
  
  const templates = PROMPT_TEMPLATES[language];

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50 p-4"
      aria-modal="true"
      role="dialog"
      onClick={onClose}
    >
      <div
        dir={language === 'ar' ? 'rtl' : 'ltr'}
        className="bg-gemini-mid-blue w-full max-w-4xl h-[90vh] flex flex-col p-6 rounded-2xl shadow-xl border border-gemini-light-blue"
        onClick={e => e.stopPropagation()} // Prevent closing when clicking inside
      >
        <div className="flex justify-between items-center mb-6 flex-shrink-0">
          <h2 className="text-2xl font-bold text-gemini-text-gray">{UI_TEXT[language].promptStoreTitle}</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue transition-colors"
            aria-label="Close store"
          >
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto pr-2 -mr-4">
          {templates.map((category) => (
            <div key={category.name} className="mb-8">
              <h3 className="text-xl font-semibold text-gemini-text-gray mb-4">{category.name}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.prompts.map((prompt) => (
                  <button
                    key={prompt.title}
                    onClick={() => handlePromptClick(prompt.text)}
                    className="bg-gemini-light-blue p-4 rounded-lg text-left hover:bg-opacity-80 transition-colors h-full flex flex-col"
                  >
                    <p className="font-semibold text-gemini-text-gray mb-2">{prompt.title}</p>
                    <p className="text-sm text-gemini-icon-gray flex-grow">{prompt.text}</p>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};