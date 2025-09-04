import React, { useState } from 'react';
import { Message, Role, Language } from '../types';
import { CopyIcon, CheckIcon, ThumbUpIcon } from './icons';

interface ChatMessageProps {
  message: Message;
  language: Language;
  activeBackgroundId: string;
  onToggleLike: (messageId: string) => void;
}

const UserIcon: React.FC = () => (
    <div className="relative w-8 h-8 overflow-hidden bg-gray-600 rounded-full flex-shrink-0">
        <svg className="absolute w-10 h-10 text-gray-400 -left-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd"></path></svg>
    </div>
);

const GeminiIcon: React.FC<{isSnowy?: boolean}> = ({ isSnowy }) => {
    const iconContainerClasses = isSnowy 
      ? "relative w-8 h-8 bg-white/50 backdrop-blur-sm border border-white/60 rounded-full flex items-center justify-center flex-shrink-0"
      : "relative w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0";
    const svgClasses = isSnowy ? "w-6 h-6 text-sky-800" : "w-6 h-6 text-white";

    return (
        <div className={iconContainerClasses}>
            <svg className={svgClasses} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.18 16.5h-1.36l-.73-2.25h-3.18l-.73 2.25H5l3.81-10.27h1.41L14.03 18.5zM10.9 9.53L9.63 13.5h2.54L10.9 9.53zM19 13.25c0 .97-.78 1.75-1.75 1.75S15.5 14.22 15.5 13.25v-2.5c0-.97.78-1.75 1.75-1.75s1.75.78 1.75 1.75v2.5z"/>
            </svg>
        </div>
    );
};

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, language, activeBackgroundId, onToggleLike }) => {
  const [isCopied, setIsCopied] = useState(false);
  const isUser = message.role === Role.USER;
  const isSnowyTheme = activeBackgroundId === 'snowy_mountains';

  const messageContainerClasses = 'flex gap-3 my-4';

  let messageBubbleClasses = '';
  let textColorClass = '';
  let copyButtonClass = '';
  let likeButtonClass = '';

  if (isSnowyTheme) {
    messageBubbleClasses = 'bg-white/20 backdrop-blur-md p-4 rounded-xl border border-white/30 shadow-lg';
    textColorClass = 'text-black';
    copyButtonClass = `p-1.5 rounded-full text-black transition-all duration-200 ${
      isCopied
        ? 'bg-green-500 text-white'
        : 'bg-white/30 bg-opacity-50 opacity-0 group-hover:opacity-100 hover:bg-white/50'
    }`;
    likeButtonClass = `p-1.5 rounded-full transition-all duration-200 bg-white/30 bg-opacity-50 opacity-0 group-hover:opacity-100 hover:bg-white/50 ${message.liked ? 'text-blue-800' : 'text-black'}`;
  } else {
    messageBubbleClasses = isUser
      ? 'bg-gemini-light-blue p-4 rounded-lg'
      : 'bg-transparent p-4 rounded-lg';
    textColorClass = 'text-gemini-text-gray';
    copyButtonClass = `p-1.5 rounded-full text-gemini-icon-gray transition-all duration-200 ${
      isCopied
        ? 'bg-green-500 text-white'
        : 'bg-gemini-dark-blue bg-opacity-50 opacity-0 group-hover:opacity-100 hover:bg-gemini-light-blue'
    }`;
    likeButtonClass = `p-1.5 rounded-full transition-all duration-200 bg-gemini-dark-blue bg-opacity-50 opacity-0 group-hover:opacity-100 hover:bg-gemini-light-blue ${message.liked ? 'text-gemini-link-blue' : 'text-gemini-icon-gray'}`;
  }


  const handleCopy = () => {
    if (isCopied || !message.text) return;
    navigator.clipboard.writeText(message.text)
      .then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      })
      .catch(err => {
        console.error('Could not copy text: ', err);
      });
  };

  const messageContent = message.text.split('\n').map((line, index) => (
    <React.Fragment key={index}>
      {line}
      <br />
    </React.Fragment>
  ));

  return (
    <div className={messageContainerClasses} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="flex-shrink-0">
        {isUser ? <UserIcon /> : <GeminiIcon isSnowy={isSnowyTheme} />}
      </div>
      <div className={`flex-grow`}>
        <div className={`${messageBubbleClasses} group relative`}>
          {message.image && (
            <img src={message.image} alt="User upload" className="max-w-xs max-h-64 rounded-lg mb-2" />
          )}
          <p className={`whitespace-pre-wrap ${textColorClass}`}>{messageContent}</p>
          {message.text && (
            <div className="absolute bottom-1 right-1 flex items-center gap-1">
                {!isUser && (
                    <button
                        onClick={() => onToggleLike(message.id)}
                        className={likeButtonClass}
                        aria-label={message.liked ? 'Unlike message' : 'Like message'}
                    >
                        <ThumbUpIcon className="w-4 h-4" />
                    </button>
                )}
                <button
                    onClick={handleCopy}
                    className={copyButtonClass}
                    aria-label={isCopied ? 'Copied' : 'Copy message'}
                    disabled={isCopied}
                >
                    {isCopied ? (
                        <CheckIcon className="w-4 h-4" />
                    ) : (
                        <CopyIcon className="w-4 h-4" />
                    )}
                </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};