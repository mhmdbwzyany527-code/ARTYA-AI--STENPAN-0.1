import React from 'react';
import { Language, Conversation } from '../types';
import { UI_TEXT } from '../constants';
import { PlusIcon, TrashIcon, CloseIcon, SearchIcon } from './icons';

interface HistorySidebarProps {
  isOpen: boolean;
  language: Language;
  conversations: Conversation[];
  activeConversationId: string | null;
  onNewChat: () => void;
  onLoadConversation: (id: string) => void;
  onDeleteConversation: (id: string) => void;
  onClose: () => void;
  searchTerm: string;
  onSearchChange: (term: string) => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({
  isOpen,
  language,
  conversations,
  activeConversationId,
  onNewChat,
  onLoadConversation,
  onDeleteConversation,
  onClose,
  searchTerm,
  onSearchChange,
}) => {
  const sidebarClasses = `
    bg-gemini-mid-blue flex flex-col transition-all duration-300 ease-in-out
    ${isOpen ? 'w-72 p-4' : 'w-0 p-0'}
    ${language === 'ar' ? 'border-l' : 'border-r'} border-gemini-light-blue
  `;

  if (!isOpen) {
    return null;
  }
  
  return (
    <aside className={sidebarClasses} style={{ overflow: 'hidden' }}>
        <div className="flex items-center justify-between mb-4 flex-shrink-0">
            <h2 className="text-lg font-semibold">{UI_TEXT[language].history}</h2>
             <button
                onClick={onClose}
                className="p-2 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue md:hidden"
                aria-label="Close history"
            >
                <CloseIcon className="w-5 h-5" />
            </button>
        </div>
        <button
            onClick={onNewChat}
            className="flex items-center gap-2 w-full p-2 mb-4 rounded-full text-sm bg-gemini-light-blue hover:bg-opacity-80 transition-colors flex-shrink-0"
        >
            <PlusIcon className="w-5 h-5" />
            <span>{UI_TEXT[language].newChat}</span>
        </button>

        <div className="relative mb-4 flex-shrink-0">
            <span className={`absolute inset-y-0 flex items-center ${language === 'ar' ? 'right-0 pr-3' : 'left-0 pl-3'}`}>
                <SearchIcon className="w-5 h-5 text-gemini-icon-gray" />
            </span>
            <input
                type="text"
                placeholder={UI_TEXT[language].searchHistoryPlaceholder}
                value={searchTerm}
                onChange={(e) => onSearchChange(e.target.value)}
                className={`w-full bg-gemini-light-blue rounded-full py-2 ${language === 'ar' ? 'pr-10 pl-4' : 'pl-10 pr-4'} text-sm text-gemini-text-gray placeholder-gemini-icon-gray focus:outline-none focus:ring-2 focus:ring-gemini-link-blue`}
            />
        </div>

        <div className="flex-grow overflow-y-auto space-y-2 pr-2 -mr-2">
            {conversations.length > 0 ? (
                conversations.map((conv) => (
                <div
                    key={conv.id}
                    className={`group flex items-center justify-between p-2 rounded-lg cursor-pointer transition-colors ${
                    activeConversationId === conv.id
                        ? 'bg-gemini-light-blue'
                        : 'hover:bg-gemini-light-blue hover:bg-opacity-50'
                    }`}
                    onClick={() => onLoadConversation(conv.id)}
                >
                    <p className="truncate text-sm flex-1">{conv.title}</p>
                    <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onDeleteConversation(conv.id);
                    }}
                    className="p-1 rounded-full text-gemini-icon-gray opacity-0 group-hover:opacity-100 hover:text-red-400 transition-opacity"
                    aria-label="Delete conversation"
                    >
                    <TrashIcon className="w-4 h-4" />
                    </button>
                </div>
                ))
            ) : (
                <div className="text-center text-sm text-gemini-icon-gray mt-8 px-2">
                    {searchTerm 
                        ? UI_TEXT[language].noSearchResults.replace('{searchTerm}', searchTerm)
                        : UI_TEXT[language].noConversations
                    }
                </div>
            )}
        </div>
    </aside>
  );
};