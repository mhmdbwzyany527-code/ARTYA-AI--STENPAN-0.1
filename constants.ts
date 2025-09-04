import { Language, Background } from './types';

export const UI_TEXT: Record<Language, {
  title: string;
  placeholder: string;
  imagePlaceholder: string;
  send: string;
  addImage: string;
  removeImage: string;
  error: string;
  initialMessage: string;
  settings: string;
  newChat: string;
  history: string;
  searchHistoryPlaceholder:string;
  historyLimitReached: string;
  deleteConversationConfirm: string;
  clearConversation: string;
  saveConversation: string;
  clearConversationConfirm: string;
  conversationSaved: string;
  store: string;
  promptStoreTitle: string;
  dailyRewardTitle: string;
  claimReward: string;
  rewardAvailable: string;
  nextRewardIn: string;
  rewardClaimed: string;
  gift: string;
  backgrounds: string;
  backgroundStoreTitle: string;
  apply: string;
  purchase: string;
  purchased: string;
  active: string;
  notEnoughCoins: string;
  notEnoughGems: string;
  purchaseConfirm: string;
  defaultBackground: string;
  bg_deep_ocean: string;
  bg_sunset_glow: string;
  bg_purple_mist: string;
  bg_circuit_board: string;
  bg_snowy_mountains: string;
  bg_fire_volcano: string;
  noConversations: string;
  noSearchResults: string;
  backgroundPurchased: string;
  backgroundApplied: string;
  gemStoreTitle: string;
  redeemCode: string;
  codePlaceholder: string;
  gemAmount: string;
  amountPlaceholder: string;
  redeem: string;
  invalidCode: string;
  invalidAmount: string;
  gemsRedeemed: string;
  coinStoreTitle: string;
  coinAmount: string;
  coinsRedeemed: string;
  inbox: string;
  comingSoon: string;
  notifications: string;
  noNotifications: string;
  clearAll: string;
  clearAllConfirm: string;
  rewardClaimedNotification: string;
  generateImage: string;
  imageGeneratorTitle: string;
  promptPlaceholder: string;
  generate: string;
  aspectRatio: string;
  square: string;
  portrait: string;
  landscape: string;
  numberOfImages: string;
  downloadImage: string;
  generatingImages: string;
  textToSpeech: string;
  textToSpeechGeneratorTitle: string;
  textPlaceholder: string;
  voice: string;
  rate: string;
  pitch: string;
  generateSpeech: string;
  stopSpeech: string;
  selectVoice: string;
  imageStyler: string;
  imageStylerTitle: string;
  uploadImagePrompt: string;
  selectStyle: string;
  style_anime: string;
  style_cartoon_3d: string;
  style_cartoon_2d: string;
  style_realistic: string;
  stylize: string;
  stylizingImage: string;
  original: string;
  styled: string;
  downloadStyledImage: string;
  textToVideo: string;
  textToVideoGeneratorTitle: string;
  generateVideo: string;
  generatingVideo: string;
  generatingVideoMessage1: string;
  generatingVideoMessage2: string;
  generatingVideoMessage3: string;
  downloadVideo: string;
  videoPromptPlaceholder: string;
  uploadOptionalImage: string;
  changeImage: string;
  videoSoundUpdateNotification: string;
}> = {
  en: {
    title: 'STENPAN AI Chat',
    placeholder: 'Message STENPAN...',
    imagePlaceholder: 'Ask something about the image...',
    send: 'Send',
    addImage: 'Add image',
    removeImage: 'Remove image',
    error: 'An error occurred. Please try again.',
    initialMessage: "Hello! I'm STENPAN. How can I assist you today?",
    settings: 'Settings',
    newChat: 'New Chat',
    history: 'History',
    searchHistoryPlaceholder: 'Search history...',
    historyLimitReached: 'You have reached the maximum of 30 saved conversations.',
    deleteConversationConfirm: 'Are you sure you want to delete this conversation?',
    clearConversation: 'Clear Conversation',
    saveConversation: 'Save Conversation',
    clearConversationConfirm: 'Are you sure you want to clear the conversation? This action cannot be undone.',
    conversationSaved: 'Conversation saved!',
    store: 'Store',
    promptStoreTitle: 'Prompt Store',
    dailyRewardTitle: 'Daily Reward',
    claimReward: 'Claim',
    rewardAvailable: 'Claim your daily 150 coins!',
    nextRewardIn: 'Next reward in:',
    rewardClaimed: 'Reward claimed!',
    gift: 'Gift',
    backgrounds: 'Backgrounds',
    backgroundStoreTitle: 'Background Store',
    apply: 'Apply',
    purchase: 'Purchase',
    purchased: 'Owned',
    active: 'Active',
    notEnoughCoins: 'You do not have enough coins to purchase this background.',
    notEnoughGems: 'You do not have enough gems to purchase this background.',
    purchaseConfirm: 'Purchase this background for {price} coins?',
    defaultBackground: 'Default',
    bg_deep_ocean: 'Deep Ocean',
    bg_sunset_glow: 'Sunset Glow',
    bg_purple_mist: 'Purple Mist',
    bg_circuit_board: 'Circuit Board',
    bg_snowy_mountains: 'Snowy Mountains',
    bg_fire_volcano: 'Fire & Volcanoes',
    noConversations: 'No saved conversations yet.',
    noSearchResults: 'No results for "{searchTerm}"',
    backgroundPurchased: 'Background purchased successfully!',
    backgroundApplied: 'Background applied!',
    gemStoreTitle: 'Gem Store',
    redeemCode: 'Redemption Code',
    codePlaceholder: 'Enter your code',
    gemAmount: 'Number of Gems',
    amountPlaceholder: 'Amount (1 - 90,000)',
    redeem: 'Redeem',
    invalidCode: 'Invalid code.',
    invalidAmount: 'Amount must be between 1 and 90,000.',
    gemsRedeemed: '{amount} gems have been added to your account!',
    coinStoreTitle: 'Coin Store',
    coinAmount: 'Number of Coins',
    coinsRedeemed: '{amount} coins have been added to your account!',
    inbox: 'Inbox',
    comingSoon: 'Coming Soon!',
    notifications: 'Notifications',
    noNotifications: 'Your inbox is empty.',
    clearAll: 'Clear All',
    clearAllConfirm: 'Are you sure you want to clear all notifications?',
    rewardClaimedNotification: 'You claimed your daily reward of 150 coins!',
    generateImage: 'Generate Image',
    imageGeneratorTitle: 'AI Image Generator',
    promptPlaceholder: 'Describe the image you want to create...',
    generate: 'Generate',
    aspectRatio: 'Aspect Ratio',
    square: 'Square (1:1)',
    portrait: 'Portrait (9:16)',
    landscape: 'Landscape (16:9)',
    numberOfImages: 'Number of Images',
    downloadImage: 'Download Image',
    generatingImages: 'Generating images, this may take a moment...',
    textToSpeech: 'Text to Speech',
    textToSpeechGeneratorTitle: 'Text-to-Speech Generator',
    textPlaceholder: 'Enter text to convert to speech...',
    voice: 'Voice',
    rate: 'Rate',
    pitch: 'Pitch',
    generateSpeech: 'Play',
    stopSpeech: 'Stop',
    selectVoice: 'Select a voice',
    imageStyler: 'Image Styler',
    imageStylerTitle: 'AI Image Styler',
    uploadImagePrompt: 'Upload an image to get started',
    selectStyle: 'Select a Style',
    style_anime: 'Anime',
    style_cartoon_3d: '3D Cartoon',
    style_cartoon_2d: '2D Cartoon',
    style_realistic: 'Realistic',
    stylize: 'Stylize',
    stylizingImage: 'Stylizing image...',
    original: 'Original',
    styled: 'Styled',
    downloadStyledImage: 'Download Styled Image',
    textToVideo: 'Text to Video',
    textToVideoGeneratorTitle: 'AI Video Generator',
    generateVideo: 'Generate Video',
    generatingVideo: 'Generating video...',
    generatingVideoMessage1: 'This may take a few minutes. Please be patient.',
    generatingVideoMessage2: 'Rendering frames...',
    generatingVideoMessage3: 'Compositing scenes...',
    downloadVideo: 'Download Video',
    videoPromptPlaceholder: 'Describe the video you want to create...',
    uploadOptionalImage: 'Upload Image (Optional)',
    changeImage: 'Change Image',
    videoSoundUpdateNotification: "Sound for videos will be available soon, don't worry. You can add audio to your videos using an app like CapCut. In future versions of STENPAN, generating videos with sound will be available.",
  },
  ar: {
    title: 'دردشة STENPAN AI',
    placeholder: 'أرسل رسالة إلى STENPAN...',
    imagePlaceholder: 'اسأل شيئًا عن الصورة...',
    send: 'إرسال',
    addImage: 'إضافة صورة',
    removeImage: 'إزالة الصورة',
    error: 'حدث خطأ. يرجى المحاولة مرة أخرى.',
    initialMessage: 'مرحباً! أنا STENPAN. كيف يمكنني مساعدتك اليوم؟',
    settings: 'الإعدادات',
    newChat: 'محادثة جديدة',
    history: 'المحادثات السابقة',
    searchHistoryPlaceholder: 'ابحث في المحادثات...',
    historyLimitReached: 'لقد وصلت إلى الحد الأقصى البالغ 30 محادثة محفوظة.',
    deleteConversationConfirm: 'هل أنت متأكد من حذف هذه المحادثة؟',
    clearConversation: 'مسح المحادثة',
    saveConversation: 'حفظ المحادثة',
    clearConversationConfirm: 'هل أنت متأكد أنك تريد مسح المحادثة؟ لا يمكن التراجع عن هذا الإجراء.',
    conversationSaved: 'تم حفظ المحادثة!',
    store: 'المتجر',
    promptStoreTitle: 'متجر الأوامر',
    dailyRewardTitle: 'المكافأة اليومية',
    claimReward: 'مطالبة',
    rewardAvailable: 'طالب بمكافأتك اليومية 150 قطعة نقدية!',
    nextRewardIn: 'المكافأة التالية في:',
    rewardClaimed: 'تمت المطالبة بالمكافأة!',
    gift: 'هدية',
    backgrounds: 'الخلفيات',
    backgroundStoreTitle: 'متجر الخلفيات',
    apply: 'تطبيق',
    purchase: 'شراء',
    purchased: 'مملوك',
    active: 'نشط',
    notEnoughCoins: 'ليس لديك عملات كافية لشراء هذه الخلفية.',
    notEnoughGems: 'ليس لديك جواهر كافية لشراء هذه الخلفية.',
    purchaseConfirm: 'هل تريد شراء هذه الخلفية مقابل {price} عملة؟',
    defaultBackground: 'افتراضي',
    bg_deep_ocean: 'محيط عميق',
    bg_sunset_glow: 'توهج الغروب',
    bg_purple_mist: 'ضباب أرجواني',
    bg_circuit_board: 'لوحة دوائر كهربائية',
    bg_snowy_mountains: 'جبال ثلجية',
    bg_fire_volcano: 'نار وبراكين',
    noConversations: 'لا توجد محادثات محفوظة بعد.',
    noSearchResults: 'لا توجد نتائج لـ "{searchTerm}"',
    backgroundPurchased: 'تم شراء الخلفية بنجاح!',
    backgroundApplied: 'تم تطبيق الخلفية!',
    gemStoreTitle: 'متجر الجواهر',
    redeemCode: 'كود الشحن',
    codePlaceholder: 'أدخل الكود الخاص بك',
    gemAmount: 'عدد الجواهر',
    amountPlaceholder: 'الكمية (1 - 90,000)',
    redeem: 'شحن',
    invalidCode: 'الكود غير صالح.',
    invalidAmount: 'يجب أن تكون الكمية بين 1 و 90,000.',
    gemsRedeemed: 'تمت إضافة {amount} جوهرة إلى حسابك!',
    coinStoreTitle: 'متجر النقود',
    coinAmount: 'عدد النقود',
    coinsRedeemed: 'تمت إضافة {amount} قطعة نقدية إلى حسابك!',
    inbox: 'بريد الأشعارات',
    comingSoon: 'قريباً!',
    notifications: 'الإشعارات',
    noNotifications: 'صندوق الوارد الخاص بك فارغ.',
    clearAll: 'مسح الكل',
    clearAllConfirm: 'هل أنت متأكد أنك تريد مسح جميع الإشعارات؟',
    rewardClaimedNotification: 'لقد طالبت بمكافأتك اليومية البالغة 150 قطعة نقدية!',
    generateImage: 'توليد صورة',
    imageGeneratorTitle: 'مولد الصور بالذكاء الاصطناعي',
    promptPlaceholder: 'صف الصورة التي تريد إنشاءها...',
    generate: 'إنشاء',
    aspectRatio: 'نسبة العرض إلى الارتفاع',
    square: 'مربع (1:1)',
    portrait: 'طولي (9:16)',
    landscape: 'عريضة (16:9)',
    numberOfImages: 'عدد الصور',
    downloadImage: 'تحميل الصورة',
    generatingImages: 'جاري إنشاء الصور، قد يستغرق هذا بعض الوقت...',
    textToSpeech: 'نص إلى كلام',
    textToSpeechGeneratorTitle: 'مولد النص إلى كلام',
    textPlaceholder: 'أدخل النص لتحويله إلى كلام...',
    voice: 'الصوت',
    rate: 'السرعة',
    pitch: 'طبقة الصوت',
    generateSpeech: 'تشغيل',
    stopSpeech: 'إيقاف',
    selectVoice: 'اختر صوتاً',
    imageStyler: 'محرر الصور',
    imageStylerTitle: 'محرر الصور بالذكاء الاصطناعي',
    uploadImagePrompt: 'ارفع صورة للبدء',
    selectStyle: 'اختر نمطًا',
    style_anime: 'أنمي',
    style_cartoon_3d: 'كرتون ثلاثي الأبعاد',
    style_cartoon_2d: 'كرتون ثنائي الأبعاد',
    style_realistic: 'واقعي',
    stylize: 'تطبيق النمط',
    stylizingImage: 'جاري تطبيق النمط...',
    original: 'الأصل',
    styled: 'بعد التعديل',
    downloadStyledImage: 'تحميل الصورة المعدلة',
    textToVideo: 'نص إلى فيديو',
    textToVideoGeneratorTitle: 'مولد الفيديو بالذكاء الاصطناعي',
    generateVideo: 'إنشاء فيديو',
    generatingVideo: 'جاري إنشاء الفيديو...',
    generatingVideoMessage1: 'قد يستغرق هذا بضع دقائق. يرجى التحلي بالصبر.',
    generatingVideoMessage2: 'جاري تصيير الإطارات...',
    generatingVideoMessage3: 'جاري تجميع المشاهد...',
    downloadVideo: 'تحميل الفيديو',
    videoPromptPlaceholder: 'صف الفيديو الذي تريد إنشاءه...',
    uploadOptionalImage: 'رفع صورة (اختياري)',
    changeImage: 'تغيير الصورة',
    videoSoundUpdateNotification: "الصوت سيكون متاح الفيديوهات لاتقلقو أضيفو أصوات للفيديوهات عبر تطبيق كاب كات وبعد الأصدارات القادمة ل STENPAN تكون متاحة توليد الفيديو مع الأصوات",
  },
};

export const PROMPT_TEMPLATES: Record<Language, {
  name: string;
  prompts: {
    title: string;
    text: string;
  }[];
}[]> = {
  en: [
    {
      name: 'Productivity',
      prompts: [
        {
          title: 'Summarize Text',
          text: 'Summarize the following text into 3 key bullet points:\n\n',
        },
        {
          title: 'Write an Email',
          text: 'Draft a professional email to [Recipient Name] about [Topic]. The tone should be [Tone, e.g., formal, friendly].',
        },
        {
          title: 'Brainstorm Ideas',
          text: 'Brainstorm 5 innovative ideas for [Topic]. For each idea, provide a brief description.',
        },
      ],
    },
    {
      name: 'Creative',
      prompts: [
        {
          title: 'Write a Story Opening',
          text: 'Write a compelling opening paragraph for a story in the [Genre, e.g., sci-fi, fantasy] genre. The story should be about [Brief plot idea].',
        },
        {
          title: 'Create a Poem',
          text: 'Write a short poem about [Subject]. The poem should follow a [Rhyme scheme, e.g., AABB, ABAB] structure.',
        },
        {
          title: 'Social Media Post',
          text: 'Generate a captivating social media post for [Platform, e.g., Twitter, Instagram] to promote [Product/Event]. Include relevant hashtags.',
        },
      ],
    },
  ],
  ar: [
    {
      name: 'إنتاجية',
      prompts: [
        {
          title: 'لخص النص',
          text: 'لخص النص التالي في 3 نقاط رئيسية:\n\n',
        },
        {
          title: 'اكتب بريدًا إلكترونيًا',
          text: 'اكتب مسودة بريد إلكتروني احترافي إلى [اسم المستلم] حول [الموضوع]. يجب أن تكون النبرة [النبرة، على سبيل المثال، رسمية، ودية].',
        },
        {
          title: 'تبادل الأفكار',
          text: 'اطرح 5 أفكار مبتكرة لـ [الموضوع]. لكل فكرة، قدم وصفًا موجزًا.',
        },
      ],
    },
    {
      name: 'إبداعي',
      prompts: [
        {
          title: 'اكتب بداية قصة',
          text: 'اكتب فقرة افتتاحية مقنعة لقصة في نوع [النوع، على سبيل المثال، خيال علمي، فانتازيا]. يجب أن تدور القصة حول [فكرة موجزة عن الحبكة].',
        },
        {
          title: 'أنشئ قصيدة',
          text: 'اكتب قصيدة قصيرة عن [الموضوع]. يجب أن تتبع القصيدة بنية [نظام القافية، على سبيل المثال، AABB، ABAB].',
        },
        {
          title: 'منشور على وسائل التواصل الاجتماعي',
          text: 'أنشئ منشورًا جذابًا على وسائل التواصل الاجتماعي لـ [المنصة، على سبيل المثال، تويتر، انستغرام] للترويج لـ [منتج/حدث]. قم بتضمين الهاشتاجات ذات الصلة.',
        },
      ],
    },
  ]
};

export const BACKGROUNDS: Background[] = [
  { 
    id: 'default', 
    name: 'Default',
    thumbnail: '#131314',
    style: 'transparent',
    price: 0
  },
  { 
    id: 'deep_ocean', 
    name: 'Deep Ocean',
    thumbnail: 'linear-gradient(to top right, #000428, #004e92)',
    style: 'linear-gradient(to top right, #000428, #004e92)',
    price: 150
  },
  { 
    id: 'sunset_glow',
    name: 'Sunset Glow',
    thumbnail: 'linear-gradient(to top right, #ff7e5f, #feb47b)',
    style: 'linear-gradient(to top right, #ff7e5f, #feb47b)',
    price: 150
  },
  { 
    id: 'purple_mist',
    name: 'Purple Mist',
    thumbnail: 'linear-gradient(to top right, #360033, #0b8793)',
    style: 'linear-gradient(to top right, #360033, #0b8793)',
    price: 200
  },
  { 
    id: 'circuit_board', 
    name: 'Circuit Board',
    thumbnail: "#131314 url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Cpath d='M0 38.59l2.83-2.83 1.41 1.41L1.41 40H0v-1.41zM0 1.4l2.83 2.83 1.41-1.41L1.41 0H0v1.41zM38.59 40l-2.83-2.83 1.41-1.41L40 38.59V40h-1.41zM40 1.41l-2.83 2.83-1.41-1.41L38.59 0H40v1.41zM20 18.6l2.83-2.83 1.41 1.41L21.41 20l2.83 2.83-1.41 1.41L20 21.41l-2.83 2.83-1.41-1.41L18.59 20l-2.83-2.83 1.41-1.41L20 18.59z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
    style: "transparent url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cg fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.1'%3E%3Cpath d='M0 38.59l2.83-2.83 1.41 1.41L1.41 40H0v-1.41zM0 1.4l2.83 2.83 1.41-1.41L1.41 0H0v1.41zM38.59 40l-2.83-2.83 1.41-1.41L40 38.59V40h-1.41zM40 1.41l-2.83 2.83-1.41-1.41L38.59 0H40v1.41zM20 18.6l2.83-2.83 1.41 1.41L21.41 20l2.83 2.83-1.41 1.41L20 21.41l-2.83 2.83-1.41-1.41L18.59 20l-2.83-2.83 1.41-1.41L20 18.59z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
    price: 300
  },
  {
    id: 'snowy_mountains',
    name: 'Snowy Mountains',
    thumbnail: 'linear-gradient(to top, #E6E6FA, #87CEEB)',
    style: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Cdefs%3E%3ClinearGradient id='sky' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%2387CEEB;'/%3E%3Cstop offset='100%25' style='stop-color:%23ADD8E6;'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect x='0' y='0' width='800' height='600' fill='url(%23sky)'/%3E%3Cpolygon points='150,600 400,150 700,600' fill='%23F0F8FF'/%3E%3Cpolygon points='-50,600 200,250 500,600' fill='%23E6E6FA'/%3E%3Cpolygon points='500,600 700,300 900,600' fill='%23DCDCDC'/%3E%3C/svg%3E")`,
    price: 250,
  },
  {
    id: 'fire_volcano',
    name: 'Fire & Volcanoes',
    thumbnail: 'linear-gradient(to top right, #2c1418, #ff4500)',
    style: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600'%3E%3Cdefs%3E%3ClinearGradient id='volcano_sky' x1='0%25' y1='0%25' x2='0%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%230d0a0f;'/%3E%3Cstop offset='50%25' style='stop-color:%232c1418;'/%3E%3Cstop offset='100%25' style='stop-color:%235c2c32;'/%3E%3C/linearGradient%3E%3CradialGradient id='lava_glow' cx='50%25' cy='85%25' r='50%25'%3E%3Cstop offset='0%25' stop-color='%23ff4500' stop-opacity='0.8' /%3E%3Cstop offset='100%25' stop-color='%23ff4500' stop-opacity='0' /%3E%3C/radialGradient%3E%3C/defs%3E%3Crect x='0' y='0' width='800' height='600' fill='url(%23volcano_sky)'/%3E%3Cpolygon points='-100,600 400,200 900,600' fill='%231a1a1a'/%3E%3Cpolygon points='250,600 400,200 550,600' fill='%23111111'/%3E%3Cpath d='M350,250 C 370,220 430,220 450,250 Q 400,280 350,250 Z' fill='%23ff4500' /%3E%3Ccircle cx='400' cy='225' r='20' fill='%23ff8c00' /%3E%3Crect x='0' y='0' width='800' height='600' fill='url(%23lava_glow)'/%3E%3Cpath d='M400,225 C 410,350 380,450 350,600' stroke='%23ff4500' stroke-width='10' fill='none' stroke-linecap='round' /%3E%3Cpath d='M400,225 C 380,380 440,480 460,600' stroke='%23ff8c00' stroke-width='5' fill='none' stroke-linecap='round' /%3E%3C/svg%3E")`,
    price: 0,
    gemPrice: 1000,
  },
];