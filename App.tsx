import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { type Chat } from '@google/genai';
import { Message, Role, Language, Conversation, Background, InboxNotification } from './types';
import { createChatSession, generateTitle } from './services/geminiService';
import { ChatMessage } from './components/ChatMessage';
import { TypingIndicator } from './components/TypingIndicator';
import { LanguageToggle } from './components/LanguageToggle';
import { Settings } from './components/Settings';
import { HistorySidebar } from './components/HistorySidebar';
import { SendIcon, PlusIcon, CloseIcon, SettingsIcon, MenuIcon, StoreIcon, CoinIcon, GemIcon, GiftIcon, PaletteIcon, MailIcon, ImageIcon, SpeakerIcon, MagicWandIcon, VideoIcon } from './components/icons';
import { UI_TEXT, BACKGROUNDS } from './constants';
import { PromptStore } from './components/PromptStore';
import { GiftStore } from './components/GiftStore';
import { BackgroundStore } from './components/BackgroundStore';
import { GemStore } from './components/GemStore';
import { CoinStore } from './components/CoinStore';
import { Inbox } from './components/Inbox';
import useLocalStorage from './hooks/useLocalStorage';
import { Notification } from './components/Notification';
import { NotificationType } from './components/Notification';
import { ImageGenerator } from './components/ImageGenerator';
import { TextToSpeechGenerator } from './components/TextToSpeechGenerator';
import { ImageStyler } from './components/ImageStyler';
import { TextToVideoGenerator } from './components/TextToVideoGenerator';


const App: React.FC = () => {
  const [chatSession, setChatSession] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [currentInput, setCurrentInput] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [selectedImage, setSelectedImage] = useState<{ b64: string; mimeType: string } | null>(null);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showPromptStore, setShowPromptStore] = useState<boolean>(false);
  const [showGiftStore, setShowGiftStore] = useState<boolean>(false);
  const [showBackgroundStore, setShowBackgroundStore] = useState<boolean>(false);
  const [showGemStore, setShowGemStore] = useState<boolean>(false);
  const [showCoinStore, setShowCoinStore] = useState<boolean>(false);
  const [showInbox, setShowInbox] = useState<boolean>(false);
  const [showImageGenerator, setShowImageGenerator] = useState<boolean>(false);
  const [showTextToSpeechGenerator, setShowTextToSpeechGenerator] = useState<boolean>(false);
  const [showImageStyler, setShowImageStyler] = useState<boolean>(false);
  const [showTextToVideoGenerator, setShowTextToVideoGenerator] = useState<boolean>(false);
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [historySearchTerm, setHistorySearchTerm] = useState('');
  const [nextClaimTimestamp, setNextClaimTimestamp] = useState<number>(Date.now());
  const [notification, setNotification] = useState<NotificationType | null>(null);

  const [savedConversations, setSavedConversations] = useLocalStorage<Conversation[]>('stenpan-conversations', []);
  const [purchasedBackgrounds, setPurchasedBackgrounds] = useLocalStorage<string[]>('stenpan-purchased-backgrounds', ['default']);
  const [activeBackgroundId, setActiveBackgroundId] = useLocalStorage<string>('stenpan-active-background-id', 'default');
  const [coins, setCoins] = useLocalStorage<number>('stenpan-coin-balance', 0);
  const [gems, setGems] = useLocalStorage<number>('stenpan-gem-balance', 0);
  const [inboxNotifications, setInboxNotifications] = useLocalStorage<InboxNotification[]>('stenpan-inbox-notifications', []);


  const chatContainerRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

  const startNewChat = useCallback((lang: Language) => {
    try {
      const session = createChatSession();
      setChatSession(session);
      setMessages([{
        id: 'initial',
        role: Role.MODEL,
        text: UI_TEXT[lang].initialMessage,
      }]);
      setActiveConversationId(null);
    } catch (e) {
      setError('Failed to initialize AI session.');
      console.error(e);
    }
  }, []);
  
  const handleNotify = useCallback((message: string, type: NotificationType['type']) => {
    setNotification({ message, type });
  }, []);

  useEffect(() => {
    startNewChat(language);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    chatContainerRef.current?.scrollTo({ top: chatContainerRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages.length, isLoading]);

  useEffect(() => {
    const COIN_CLAIM_KEY = 'stenpan-last-coin-claim';
    const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

    // Check last claim time
    const lastClaimStr = localStorage.getItem(COIN_CLAIM_KEY);
    const lastClaimTime = lastClaimStr ? parseInt(lastClaimStr, 10) : 0;
    
    setNextClaimTimestamp(lastClaimTime + TWENTY_FOUR_HOURS_MS);
  }, []);

  useEffect(() => {
    const NOTIFICATION_KEY = 'stenpan-last-video-sound-notification';
    const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

    const lastNotificationStr = localStorage.getItem(NOTIFICATION_KEY);
    const lastNotificationTime = lastNotificationStr ? parseInt(lastNotificationStr, 10) : 0;
    const now = Date.now();

    if (now - lastNotificationTime > TWENTY_FOUR_HOURS_MS) {
        const newNotification: InboxNotification = {
            id: `video-sound-update-${now}`,
            text: UI_TEXT[language].videoSoundUpdateNotification,
            timestamp: now,
            read: false,
        };
        setInboxNotifications(prev => [newNotification, ...prev]);
        localStorage.setItem(NOTIFICATION_KEY, now.toString());
    }
  }, [language, setInboxNotifications]);
  
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => {
        setNotification(null);
      }, 4000); // 4 seconds
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const handleClaimReward = useCallback(() => {
      if (Date.now() < nextClaimTimestamp) return;

      const COIN_CLAIM_KEY = 'stenpan-last-coin-claim';
      const DAILY_REWARD_AMOUNT = 150;
      const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

      setCoins(prevCoins => prevCoins + DAILY_REWARD_AMOUNT);

      const now = Date.now();
      localStorage.setItem(COIN_CLAIM_KEY, now.toString());
      setNextClaimTimestamp(now + TWENTY_FOUR_HOURS_MS);
      handleNotify(UI_TEXT[language].rewardClaimed, 'success');

      const newNotification: InboxNotification = {
        id: `reward-${now}`,
        text: UI_TEXT[language].rewardClaimedNotification,
        timestamp: now,
        read: false,
      };
      setInboxNotifications(prev => [newNotification, ...prev]);
  }, [nextClaimTimestamp, language, setCoins, handleNotify, setInboxNotifications]);

  const handleRedeemGems = useCallback((code: string, amount: number) => {
    const REDEEM_CODE = 'SsSTtTRrRdy7790oopi';
    if (code !== REDEEM_CODE) {
        handleNotify(UI_TEXT[language].invalidCode, 'error');
        return;
    }
    if (amount < 1 || amount > 90000 || !Number.isInteger(amount)) {
        handleNotify(UI_TEXT[language].invalidAmount, 'error');
        return;
    }

    setGems(prevGems => prevGems + amount);
    handleNotify(UI_TEXT[language].gemsRedeemed.replace('{amount}', amount.toLocaleString()), 'success');
    setShowGemStore(false);
}, [language, handleNotify, setGems]);

const handleRedeemCoins = useCallback((code: string, amount: number) => {
    const REDEEM_CODE = 'SSSTYUOVERSGOULD';
    if (code !== REDEEM_CODE) {
        handleNotify(UI_TEXT[language].invalidCode, 'error');
        return;
    }
    if (amount < 1 || amount > 90000 || !Number.isInteger(amount)) {
        handleNotify(UI_TEXT[language].invalidAmount, 'error');
        return;
    }

    setCoins(prevCoins => prevCoins + amount);
    handleNotify(UI_TEXT[language].coinsRedeemed.replace('{amount}', amount.toLocaleString()), 'success');
    setShowCoinStore(false);
}, [language, handleNotify, setCoins]);

  const toggleLanguage = useCallback(() => {
    const newLang = language === 'en' ? 'ar' : 'en';
    setLanguage(newLang);
    if (messages.length === 1 && messages[0].id === 'initial') {
      setMessages([{
        id: 'initial',
        role: Role.MODEL,
        text: UI_TEXT[newLang].initialMessage,
      }]);
    }
  }, [language, messages]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) {
      handleNotify('File is too large. Please select an image smaller than 4MB.', 'error');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setSelectedImage({ b64: reader.result as string, mimeType: file.type });
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleSendMessage = async () => {
    if ((!currentInput.trim() && !selectedImage) || !chatSession || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: Role.USER,
      text: currentInput,
      ...(selectedImage && { image: selectedImage.b64, mimeType: selectedImage.mimeType }),
    };
    
    setMessages(prev => [...prev, userMessage]);
    
    const promptForApi = currentInput;
    const imageForApi = selectedImage;
    let tempActiveId = activeConversationId;
    
    if (!activeConversationId && promptForApi.trim()) {
        if (savedConversations.length >= 30) {
            console.warn("History limit reached. This conversation will not be saved.");
        } else {
            const newConversationId = Date.now().toString();
            const newConversation: Conversation = {
                id: newConversationId,
                title: '...', // Placeholder title
                messages: [...messagesRef.current, userMessage]
            };
            setSavedConversations(prev => [newConversation, ...prev]);
            setActiveConversationId(newConversation.id);
            tempActiveId = newConversation.id;

            // Generate title in the background without blocking UI
            generateTitle(promptForApi).then(newTitle => {
                setSavedConversations(prev =>
                    prev.map(conv =>
                        conv.id === newConversationId ? { ...conv, title: newTitle } : conv
                    )
                );
            });
        }
    }

    setCurrentInput('');
    setSelectedImage(null);
    setIsLoading(true);
    setError(null);
    
    try {
      const requestParts: ({ text: string } | { inlineData: { mimeType: string; data: string; }})[] = [];
      if (imageForApi) {
        requestParts.push({
          inlineData: { mimeType: imageForApi.mimeType, data: imageForApi.b64.split(',')[1] },
        });
      }
      if (promptForApi.trim()) {
        requestParts.push({ text: promptForApi });
      }

      const stream = await chatSession.sendMessageStream({ message: requestParts });
      
      let modelResponse = '';
      const modelMessageId = Date.now().toString() + '-model';

      setMessages(prev => [
          ...prev, 
          { id: modelMessageId, role: Role.MODEL, text: '' }
      ]);
      
      for await (const chunk of stream) {
          modelResponse += chunk.text;
          setMessages(prev => prev.map(msg => 
            msg.id === modelMessageId ? { ...msg, text: modelResponse } : msg
          ));
      }
    } catch (e) {
      console.error(e);
      setError(UI_TEXT[language].error);
    } finally {
      setIsLoading(false);
      if (tempActiveId) {
        setSavedConversations(prev => prev.map(conv =>
            conv.id === tempActiveId ? { ...conv, messages: messagesRef.current } : conv
        ));
      }
    }
  };
  
  const handleClearConversation = () => {
    if (window.confirm(UI_TEXT[language].clearConversationConfirm)) {
        if (activeConversationId) {
            setSavedConversations(prev => prev.filter(c => c.id !== activeConversationId));
        }
        startNewChat(language);
        setShowSettings(false);
    }
  };

  const handleSaveConversation = () => {
    if (!activeConversationId) {
        if (savedConversations.length >= 30) {
            handleNotify(UI_TEXT[language].historyLimitReached, 'error');
            return;
        }
        const firstUserMessage = messages.find(m => m.role === Role.USER)?.text;
        const title = firstUserMessage?.substring(0, 35) + (firstUserMessage && firstUserMessage.length > 35 ? '...' : '') || `Chat ${Date.now()}`;
        const newConversation: Conversation = {
            id: Date.now().toString(),
            title,
            messages: messages,
        };
        setSavedConversations(prev => [newConversation, ...prev]);
        setActiveConversationId(newConversation.id);
    }
    handleNotify(UI_TEXT[language].conversationSaved, 'success');
    setShowSettings(false);
  };
  
  const handleLoadConversation = (id: string) => {
      const conversation = savedConversations.find(c => c.id === id);
      if (conversation) {
          setMessages(conversation.messages);
          setActiveConversationId(id);
          // Create a new chat session to ensure context is fresh
          setChatSession(createChatSession());
      }
  };

  const handleDeleteConversation = (id: string) => {
      if (window.confirm(UI_TEXT[language].deleteConversationConfirm)) {
          setSavedConversations(prev => prev.filter(c => c.id !== id));
          if (activeConversationId === id) {
              startNewChat(language);
          }
      }
  };

  const handleToggleLike = (messageId: string) => {
    const updatedMessages = messages.map(msg =>
        msg.id === messageId ? { ...msg, liked: !msg.liked } : msg
    );
    setMessages(updatedMessages);

    if (activeConversationId) {
        setSavedConversations(prev =>
            prev.map(conv =>
                conv.id === activeConversationId
                    ? { ...conv, messages: updatedMessages }
                    : conv
            )
        );
    }
  };

  const handleSelectPrompt = (prompt: string) => {
    setCurrentInput(prompt);
  };

  const handlePurchaseBackground = (background: Background) => {
    if (background.gemPrice && background.gemPrice > 0) {
      if (gems < background.gemPrice) {
        handleNotify(UI_TEXT[language].notEnoughGems, 'error');
        return;
      }
      setGems(prevGems => prevGems - (background.gemPrice ?? 0));
    } else {
      if (coins < background.price) {
        handleNotify(UI_TEXT[language].notEnoughCoins, 'error');
        return;
      }
      setCoins(prevCoins => prevCoins - background.price);
    }
    setPurchasedBackgrounds(prev => [...prev, background.id]);
    setActiveBackgroundId(background.id);
    handleNotify(UI_TEXT[language].backgroundPurchased, 'success');
    setShowBackgroundStore(false);
  };

  const handleApplyBackground = (backgroundId: string) => {
    setActiveBackgroundId(backgroundId);
    handleNotify(UI_TEXT[language].backgroundApplied, 'success');
    setShowBackgroundStore(false);
  };

  const filteredConversations = useMemo(() => {
    if (!historySearchTerm.trim()) {
        return savedConversations;
    }
    const lowercasedTerm = historySearchTerm.toLowerCase();
    return savedConversations.filter(conv => {
        const titleMatch = conv.title.toLowerCase().includes(lowercasedTerm);
        const messageMatch = conv.messages.some(msg => 
            msg.text.toLowerCase().includes(lowercasedTerm)
        );
        return titleMatch || messageMatch;
    });
  }, [savedConversations, historySearchTerm]);

  const activeBackgroundStyle = useMemo(() => {
    const bg = BACKGROUNDS.find(b => b.id === activeBackgroundId);
    if (bg && bg.id !== 'default') {
        return { background: bg.style, backgroundSize: 'cover', backgroundAttachment: 'fixed' };
    }
    return {};
  }, [activeBackgroundId]);

  const hasUnreadNotifications = useMemo(() => inboxNotifications.some(n => !n.read), [inboxNotifications]);

  const handleOpenInbox = () => {
      setShowInbox(true);
      setInboxNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleDeleteNotification = (id: string) => {
      setInboxNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleClearAllNotifications = () => {
      if (window.confirm(UI_TEXT[language].clearAllConfirm)) {
          setInboxNotifications([]);
      }
  };


  return (
    <div dir={language === 'ar' ? 'rtl' : 'ltr'} className="flex h-screen bg-gemini-dark-blue text-gemini-text-gray font-sans overflow-hidden">
      {showSettings && <Settings 
          language={language} 
          onClose={() => setShowSettings(false)}
          onClearConversation={handleClearConversation}
          onSaveConversation={handleSaveConversation}
        />}
        
      {showPromptStore && <PromptStore
          isOpen={showPromptStore}
          language={language}
          onClose={() => setShowPromptStore(false)}
          onSelectPrompt={handleSelectPrompt}
        />}

      {showGiftStore && <GiftStore
          isOpen={showGiftStore}
          language={language}
          onClose={() => setShowGiftStore(false)}
          onClaim={handleClaimReward}
          nextClaimTimestamp={nextClaimTimestamp}
        />}
      
      {showBackgroundStore && <BackgroundStore
          isOpen={showBackgroundStore}
          language={language}
          onClose={() => setShowBackgroundStore(false)}
          coins={coins}
          gems={gems}
          onPurchase={handlePurchaseBackground}
          onApply={handleApplyBackground}
          purchasedIds={purchasedBackgrounds}
          activeId={activeBackgroundId}
          onNotify={handleNotify}
      />}

      {showGemStore && <GemStore
        isOpen={showGemStore}
        language={language}
        onClose={() => setShowGemStore(false)}
        onRedeem={handleRedeemGems}
      />}

      {showCoinStore && <CoinStore
        isOpen={showCoinStore}
        language={language}
        onClose={() => setShowCoinStore(false)}
        onRedeem={handleRedeemCoins}
      />}

      {showInbox && <Inbox
          isOpen={showInbox}
          language={language}
          onClose={() => setShowInbox(false)}
          notifications={inboxNotifications}
          onDelete={handleDeleteNotification}
          onClearAll={handleClearAllNotifications}
      />}

      {showImageGenerator && <ImageGenerator
        isOpen={showImageGenerator}
        language={language}
        onClose={() => setShowImageGenerator(false)}
      />}

      {showTextToSpeechGenerator && <TextToSpeechGenerator
        isOpen={showTextToSpeechGenerator}
        language={language}
        onClose={() => setShowTextToSpeechGenerator(false)}
      />}

      {showImageStyler && <ImageStyler
        isOpen={showImageStyler}
        language={language}
        onClose={() => setShowImageStyler(false)}
      />}

      {showTextToVideoGenerator && <TextToVideoGenerator
        isOpen={showTextToVideoGenerator}
        language={language}
        onClose={() => setShowTextToVideoGenerator(false)}
      />}

        <HistorySidebar
            isOpen={isSidebarOpen}
            language={language}
            conversations={filteredConversations}
            activeConversationId={activeConversationId}
            onNewChat={() => startNewChat(language)}
            onLoadConversation={handleLoadConversation}
            onDeleteConversation={handleDeleteConversation}
            onClose={() => setIsSidebarOpen(false)}
            searchTerm={historySearchTerm}
            onSearchChange={setHistorySearchTerm}
        />

      <div className="flex flex-col flex-1 relative">
        <header className="flex items-center justify-between p-4 border-b border-gemini-light-blue shadow-md bg-gemini-dark-blue/80 backdrop-blur-sm z-10">
            <div className="flex items-center gap-2">
                <button
                    onClick={() => setIsSidebarOpen(prev => !prev)}
                    className="p-2 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue transition-colors duration-200"
                    aria-label="Toggle history"
                >
                    <MenuIcon className="w-6 h-6" />
                </button>
                <h1 className="text-xl font-bold">{UI_TEXT[language].title}</h1>
            </div>
            <div className="flex items-center gap-2">
            <button
                onClick={() => setShowCoinStore(true)}
                className="flex items-center gap-2 bg-gemini-mid-blue rounded-full px-3 py-1.5 cursor-pointer hover:bg-gemini-light-blue transition-colors"
                aria-label="Open Coin Store"
            >
                <CoinIcon className="w-5 h-5 text-yellow-400" />
                <span className="font-semibold text-sm">{coins.toLocaleString()}</span>
            </button>
            <button
                onClick={() => setShowGemStore(true)}
                className="flex items-center gap-2 bg-gemini-mid-blue rounded-full px-3 py-1.5 cursor-pointer hover:bg-gemini-light-blue transition-colors"
                aria-label="Open Gem Store"
            >
                <GemIcon className="w-5 h-5 text-cyan-400" />
                <span className="font-semibold text-sm">{gems.toLocaleString()}</span>
            </button>
            <button
                onClick={() => setShowGiftStore(true)}
                className="p-2 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue transition-colors duration-200"
                aria-label={UI_TEXT[language].gift}
            >
                <GiftIcon className="w-6 h-6" />
            </button>
            <button
                onClick={() => setShowPromptStore(true)}
                className="p-2 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue transition-colors duration-200"
                aria-label={UI_TEXT[language].store}
            >
                <StoreIcon className="w-6 h-6" />
            </button>
             <button
                onClick={() => setShowBackgroundStore(true)}
                className="p-2 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue transition-colors duration-200"
                aria-label={UI_TEXT[language].backgrounds}
            >
                <PaletteIcon className="w-6 h-6" />
            </button>
            <button
                onClick={handleOpenInbox}
                className="relative p-2 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue transition-colors duration-200"
                aria-label={UI_TEXT[language].inbox}
            >
                <MailIcon className="w-6 h-6" />
                {hasUnreadNotifications && (
                    <span className="absolute top-1 right-1 block h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-gemini-dark-blue"></span>
                )}
            </button>
            <button
                onClick={() => setShowSettings(true)}
                className="p-2 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue transition-colors duration-200"
                aria-label={UI_TEXT[language].settings}
            >
                <SettingsIcon className="w-6 h-6" />
            </button>
            <LanguageToggle language={language} toggleLanguage={toggleLanguage} />
            </div>
        </header>
      
        <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-4 md:p-6 transition-all duration-500" style={activeBackgroundStyle}>
            <div className="max-w-3xl mx-auto">
            {messages.map((msg) => (
                <ChatMessage key={msg.id} message={msg} language={language} activeBackgroundId={activeBackgroundId} onToggleLike={handleToggleLike} />
            ))}
            {isLoading && (
                <div className="flex gap-3 my-4">
                <div className="relative w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-white" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm.18 16.5h-1.36l-.73-2.25h-3.18l-.73 2.25H5l3.81-10.27h1.41L14.03 18.5zM10.9 9.53L9.63 13.5h2.54L10.9 9.53zM19 13.25c0 .97-.78 1.75-1.75 1.75S15.5 14.22 15.5 13.25v-2.5c0-.97.78-1.75 1.75-1.75s1.75.78 1.75 1.75v2.5z"/>
                    </svg>
                </div>
                <TypingIndicator />
                </div>
            )}
            {error && <p className="text-red-400 text-center">{error}</p>}
            </div>
        </main>

        <footer className="p-4 md:p-6 bg-gemini-dark-blue border-t border-gemini-light-blue z-10">
            <div className="max-w-3xl mx-auto">
            {selectedImage && (
                <div className="relative inline-block mb-2 bg-gemini-light-blue p-2 rounded-lg">
                    <img src={selectedImage.b64} alt="Selected preview" className="max-h-24 rounded-md" />
                    <button
                    onClick={() => setSelectedImage(null)}
                    className="absolute top-0 right-0 -mt-2 -mr-2 bg-gemini-dark-blue rounded-full p-1 text-gemini-icon-gray hover:text-white transition-colors"
                    aria-label={UI_TEXT[language].removeImage}
                    >
                    <CloseIcon className="w-5 h-5" />
                    </button>
                </div>
                )}
            <div className="flex items-center bg-gemini-mid-blue rounded-full p-2 shadow-inner">
                 <button
                    onClick={() => setShowImageStyler(true)}
                    disabled={isLoading}
                    className="p-3 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue disabled:opacity-50 transition-colors duration-200"
                    aria-label={UI_TEXT[language].imageStyler}
                >
                    <MagicWandIcon className="w-5 h-5" />
                </button>
                <button
                    onClick={() => setShowImageGenerator(true)}
                    disabled={isLoading}
                    className="p-3 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue disabled:opacity-50 transition-colors duration-200"
                    aria-label={UI_TEXT[language].generateImage}
                >
                    <ImageIcon className="w-5 h-5" />
                </button>
                <button
                    onClick={() => setShowTextToVideoGenerator(true)}
                    disabled={isLoading}
                    className="p-3 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue disabled:opacity-50 transition-colors duration-200"
                    aria-label={UI_TEXT[language].textToVideo}
                >
                    <VideoIcon className="w-5 h-5" />
                </button>
                <button
                    onClick={() => setShowTextToSpeechGenerator(true)}
                    disabled={isLoading}
                    className="p-3 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue disabled:opacity-50 transition-colors duration-200"
                    aria-label={UI_TEXT[language].textToSpeech}
                >
                    <SpeakerIcon className="w-5 h-5" />
                </button>
                <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isLoading}
                className="p-3 rounded-full text-gemini-icon-gray hover:bg-gemini-light-blue disabled:opacity-50 transition-colors duration-200"
                aria-label={UI_TEXT[language].addImage}
                >
                <PlusIcon className="w-5 h-5" />
                </button>
                <input
                type="file"
                ref={fileInputRef}
                onChange={handleImageChange}
                accept="image/*"
                className="hidden"
                />
                <input
                type="text"
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendMessage()}
                placeholder={selectedImage ? UI_TEXT[language].imagePlaceholder : UI_TEXT[language].placeholder}
                className="flex-grow bg-transparent text-gemini-text-gray placeholder-gemini-icon-gray focus:outline-none px-4"
                disabled={isLoading}
                />
                <button
                onClick={handleSendMessage}
                disabled={isLoading || (!currentInput.trim() && !selectedImage)}
                className="p-3 rounded-full bg-gemini-light-blue text-gemini-text-gray disabled:bg-gemini-mid-blue disabled:text-gemini-icon-gray hover:bg-gray-600 transition-colors duration-200"
                aria-label={UI_TEXT[language].send}
                >
                <SendIcon className="w-5 h-5" />
                </button>
            </div>
            </div>
        </footer>

        <Notification notification={notification} onDismiss={() => setNotification(null)} />
      </div>
    </div>
  );
};

export default App;