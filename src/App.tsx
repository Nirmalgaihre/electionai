import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  History, 
  Settings, 
  Send, 
  User, 
  Bot, 
  Loader2, 
  Vote,
  ChevronRight,
  ShieldCheck,
  Scale,
  Info,
  ExternalLink,
  Search,
  Menu,
  X,
  Globe,
  Code,
  Facebook,
  Music,
  LayoutDashboard,
  Sparkles,
  Zap,
  Plus
} from 'lucide-react';

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.89-.6-4.13-1.47-.13 3.44-.3 6.88-.45 10.32-.13 2.13-1.13 4.23-2.94 5.42-1.81 1.19-4.35 1.4-6.28.54-1.93-.86-3.41-2.81-3.69-4.88-.28-2.07.45-4.3 2.12-5.58 1.67-1.28 4.07-1.51 5.91-.57.01 1.44.01 2.88.01 4.31-1.14-.62-2.6-.58-3.63.22-.76.59-1.14 1.59-1.01 2.54.13.95.84 1.83 1.74 2.14.9.31 1.99.14 2.72-.49.73-.63 1.05-1.66.96-2.6-.13-3.41-.26-6.82-.39-10.23V.02z"/>
  </svg>
);
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { chatWithElectionAI } from './services/gemini';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type Message = {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: number;
};

type ChatSession = {
  id: string;
  title: string;
  messages: Message[];
  timestamp: number;
};

function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("relative flex items-center justify-center overflow-hidden bg-[#2D4494] p-1", className)}>
      <div className="w-full h-full border-4 border-[#4FB0C6] flex items-center justify-center bg-[#ED1C24] relative">
        {/* Hand Silhouette (Simplified) */}
        <div className="absolute top-0 right-0 w-3/4 h-1/2 bg-[#2D4494] rounded-bl-[2rem]" />
        {/* Ballot Box Slot */}
        <div className="absolute bottom-1/4 left-1/2 -translate-x-1/2 w-2/3 h-1.5 bg-[#4FB0C6]" />
        {/* Ballot */}
        <motion.div 
          initial={{ y: -10, rotate: -35 }}
          animate={{ y: 0 }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          className="w-1/3 h-1/2 bg-white border border-zinc-200 rotate-[-35deg] translate-y-[-10%] translate-x-[-10%]" 
        />
      </div>
    </div>
  );
}

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentSessionId, setCurrentSessionId] = useState<string>(() => {
    return localStorage.getItem('election_ai_current_session_id') || Date.now().toString();
  });
  const [chatHistory, setChatHistory] = useState<ChatSession[]>(() => {
    const saved = localStorage.getItem('election_ai_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showDevProfile, setShowDevProfile] = useState(false);
  const [showCapabilities, setShowCapabilities] = useState(false);
  const [lang, setLang] = useState<'en' | 'ne'>(() => {
    const saved = localStorage.getItem('election_ai_lang');
    return (saved as 'en' | 'ne') || 'en';
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 2500);
    return () => clearTimeout(timer);
  }, []);

  // Load current session messages from history
  useEffect(() => {
    const session = chatHistory.find(s => s.id === currentSessionId);
    if (session) {
      setMessages(session.messages);
    } else {
      setMessages([]);
    }
    localStorage.setItem('election_ai_current_session_id', currentSessionId);
  }, [currentSessionId, chatHistory]);

  useEffect(() => {
    localStorage.setItem('election_ai_history', JSON.stringify(chatHistory));
  }, [chatHistory]);

  useEffect(() => {
    localStorage.setItem('election_ai_lang', lang);
  }, [lang]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const t = {
    en: {
      title: "Election AI Nepal",
      subtitle: "Nepal 2082 Manifestos",
      search: "Search promises...",
      parties: "Parties",
      tools: "Tools",
      compare: "Compare Promises",
      factCheck: "Fact Check",
      dataSource: "Data Source",
      official: "Official Manifestos",
      placeholder: "Ask about manifestos...",
      poweredBy: "Grounded in Official Party Documents",
      welcome: "Nepal Election Manifesto AI",
      welcomeSub: "Ask questions about party promises, compare their visions, and explore the future of Nepal.",
      compareEconomy: "Compare Economy",
      digitalPromises: "Digital Promises",
      devProfile: "Developer Profile",
      strictGrounding: "Strict Grounding",
      analysis: "Grounded Analysis",
      explorer: "Manifesto Explorer",
      newChat: "New Chat",
      history: "History",
      noHistory: "No history yet",
      whatCanIDo: "What can I do?",
      localSetup: {
        title: "Running Locally",
        step1: "Install Node.js (v18+) and npm on your machine.",
        step2: "Download the project files and run 'npm install' in the directory.",
        step3: "Create a '.env.local' file and add your 'GEMINI_API_KEY'.",
        step4: "Run 'npm run dev' to start the local server.",
        note: "The app requires a valid Gemini API key to function."
      },
      capabilities: {
        title: "What can Election AI do?",
        compare: "Compare party manifestos side-by-side on key issues like health, education, and economy.",
        search: "Search for specific promises and commitments from CPN (UML), RSP, and Nepali Congress.",
        explain: "Get detailed explanations and context for complex manifesto points.",
        bilingual: "Communicate seamlessly in both English and Nepali.",
        grounded: "Access information strictly grounded in official party documents for accuracy."
      }
    },
    ne: {
      title: "निर्वाचन AI नेपाल",
      subtitle: "नेपाल २०८२ घोषणापत्र",
      search: "प्रतिबद्धताहरू खोज्नुहोस्...",
      parties: "दलहरू",
      tools: "उपकरणहरू",
      compare: "प्रतिबद्धता तुलना",
      factCheck: "तथ्य जाँच",
      dataSource: "तथ्याङ्क स्रोत",
      official: "आधिकारिक घोषणापत्र",
      placeholder: "घोषणापत्र बारे सोध्नुहोस्...",
      poweredBy: "आधिकारिक पार्टी कागजातहरूमा आधारित",
      welcome: "नेपाल निर्वाचन घोषणापत्र AI",
      welcomeSub: "पार्टीका प्रतिबद्धताहरू बारे प्रश्न सोध्नुहोस्, तिनीहरूको दृष्टिकोण तुलना गर्नुहोस्, र नेपालको भविष्य अन्वेषण गर्नुहोस्।",
      compareEconomy: "अर्थतन्त्र तुलना",
      digitalPromises: "डिजिटल प्रतिबद्धता",
      devProfile: "डेभलपर प्रोफाइल",
      strictGrounding: "कडा आधार",
      analysis: "आधारित विश्लेषण",
      explorer: "घोषणापत्र अन्वेषक",
      newChat: "नयाँ च्याट",
      history: "इतिहास",
      noHistory: "अझै कुनै इतिहास छैन",
      whatCanIDo: "म के गर्न सक्छु?",
      localSetup: {
        title: "स्थानीय रूपमा चलाउँदै",
        step1: "तपाईंको मेसिनमा Node.js (v18+) र npm स्थापना गर्नुहोस्।",
        step2: "प्रोजेक्ट फाइलहरू डाउनलोड गर्नुहोस् र डाइरेक्टरीमा 'npm install' चलाउनुहोस्।",
        step3: "'.env.local' फाइल बनाउनुहोस् र आफ्नो 'GEMINI_API_KEY' थप्नुहोस्।",
        step4: "स्थानीय सर्भर सुरु गर्न 'npm run dev' चलाउनुहोस्।",
        note: "एप चलाउनको लागि मान्य Gemini API कुञ्जी आवश्यक छ।"
      },
      capabilities: {
        title: "निर्वाचन AI ले के गर्न सक्छ?",
        compare: "स्वास्थ्य, शिक्षा र अर्थतन्त्र जस्ता मुख्य मुद्दाहरूमा पार्टीका घोषणापत्रहरू तुलना गर्नुहोस्।",
        search: "CPN (UML), RSP र नेपाली कांग्रेसका विशेष प्रतिबद्धताहरू खोज्नुहोस्।",
        explain: "जटिल घोषणापत्र बुँदाहरूको विस्तृत व्याख्या र सन्दर्भ प्राप्त गर्नुहोस्।",
        bilingual: "अंग्रेजी र नेपाली दुवै भाषामा सहज रूपमा कुराकानी गर्नुहोस्।",
        grounded: "सटीकताका लागि आधिकारिक पार्टी कागजातहरूमा आधारित जानकारी प्राप्त गर्नुहोस्।"
      }
    }
  };

  const currentT = t[lang];

  const handleSend = async (overrideInput?: string) => {
    const textToSend = overrideInput || input;
    if (!textToSend.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: Date.now(),
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    
    // Update history
    setChatHistory(prev => {
      const existing = prev.find(s => s.id === currentSessionId);
      if (existing) {
        return prev.map(s => s.id === currentSessionId ? { ...s, messages: newMessages, timestamp: Date.now() } : s);
      } else {
        return [{
          id: currentSessionId,
          title: textToSend.slice(0, 30) + (textToSend.length > 30 ? '...' : ''),
          messages: newMessages,
          timestamp: Date.now()
        }, ...prev];
      }
    });

    setInput('');
    setIsTyping(true);
    if (window.innerWidth < 768) setIsSidebarOpen(false);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.content }]
      }));
      const response = await chatWithElectionAI(textToSend, history);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: response.text || "I'm sorry, I couldn't process that.",
        timestamp: Date.now(),
      };
      
      const finalMessages = [...newMessages, botMessage];
      setMessages(finalMessages);
      setChatHistory(prev => prev.map(s => s.id === currentSessionId ? { ...s, messages: finalMessages } : s));
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: lang === 'en' ? "An error occurred. Please try again." : "त्रुटि भयो। कृपया पुनः प्रयास गर्नुहोस्।",
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const startNewChat = () => {
    setCurrentSessionId(Date.now().toString());
    setMessages([]);
    if (window.innerWidth < 768) setIsSidebarOpen(false);
  };

  const deleteSession = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setChatHistory(prev => prev.filter(s => s.id !== id));
    if (currentSessionId === id) {
      startNewChat();
    }
  };

  const [showLocalSetup, setShowLocalSetup] = useState(false);

  return (
    <div className="flex h-screen bg-zinc-950 text-zinc-100 font-sans overflow-hidden relative">
      {/* Splash Screen */}
      <AnimatePresence>
        {showSplash && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[200] bg-[#2D4494] flex flex-col items-center justify-center p-8"
          >
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative"
            >
              <div className="absolute -inset-12 bg-white/10 blur-3xl rounded-full animate-pulse" />
              <Logo className="w-40 h-40 md:w-56 md:h-56 rounded-3xl shadow-2xl relative z-10" />
            </motion.div>
            
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-12 text-center"
            >
              <h1 className="text-4xl md:text-6xl font-bold tracking-tighter font-display mb-2 text-white">
                ELECTION <span className="text-white/80">AI</span> NEPAL
              </h1>
              <p className="text-white/60 text-sm md:text-lg uppercase tracking-[0.4em] font-mono">
                निर्वाचन AI नेपाल
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-12 flex flex-col items-center gap-4"
            >
              <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-full h-full bg-gradient-to-r from-transparent via-white to-transparent"
                />
              </div>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-mono">
                Initializing Manifesto Engine...
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSidebarOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <aside className={cn(
        "fixed md:relative w-72 h-full border-r border-white/5 flex flex-col glass z-50 transition-transform duration-300 md:translate-x-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo className="w-10 h-10 rounded-lg shadow-lg" />
            <div>
              <h1 className="font-bold text-lg tracking-tight font-display">{currentT.title}</h1>
              <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">{currentT.subtitle}</p>
            </div>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="md:hidden p-2 text-zinc-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-4 mb-4">
          <button 
            onClick={startNewChat}
            className="w-full flex items-center justify-center gap-2 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all group"
          >
            <Plus className="w-4 h-4 text-uml-red group-hover:scale-110 transition-transform" />
            <span className="text-sm font-bold tracking-tight">{currentT.newChat}</span>
          </button>
        </div>

        <div className="px-4 py-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input 
              type="text" 
              placeholder={currentT.search}
              className="w-full bg-zinc-900/50 border border-white/5 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-uml-red/50 transition-colors"
            />
          </div>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-6 overflow-y-auto custom-scrollbar">
          <div className="space-y-2">
            <p className="px-4 text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">{currentT.parties}</p>
            <SidebarItem 
              icon={<div className="w-2 h-2 rounded-full bg-uml-red" />} 
              label="CPN (UML)" 
              onClick={() => handleSend("What are the key promises of CPN (UML)?")}
            />
            <SidebarItem 
              icon={<div className="w-2 h-2 rounded-full bg-rsp-blue" />} 
              label="RSP" 
              onClick={() => handleSend("What are the key promises of RSP?")}
            />
            <SidebarItem 
              icon={<div className="w-2 h-2 rounded-full bg-nc-green" />} 
              label="Nepali Congress" 
              onClick={() => handleSend("What are the key promises of Nepali Congress?")}
            />
          </div>

          <div className="space-y-2">
            <p className="px-4 text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">{currentT.tools}</p>
            <SidebarItem 
              icon={<Scale className="w-4 h-4" />} 
              label={currentT.compare} 
              onClick={() => handleSend("Compare the promises of UML, RSP, and NC regarding Education and Health.")}
            />
            <SidebarItem 
              icon={<Globe className="w-4 h-4" />} 
              label={lang === 'en' ? "Switch to Nepali" : "Switch to English"} 
              onClick={() => setLang(lang === 'en' ? 'ne' : 'en')}
            />
            <SidebarItem 
              icon={<Code className="w-4 h-4" />} 
              label={currentT.devProfile} 
              onClick={() => setShowDevProfile(true)}
            />
            <SidebarItem 
              icon={<Bot className="w-4 h-4" />} 
              label={currentT.whatCanIDo} 
              onClick={() => setShowCapabilities(true)}
            />
            <SidebarItem 
              icon={<Settings className="w-4 h-4" />} 
              label={currentT.localSetup.title} 
              onClick={() => setShowLocalSetup(true)}
            />
          </div>

          <div className="space-y-2">
            <p className="px-4 text-[10px] font-bold text-zinc-600 uppercase tracking-[0.2em]">{currentT.history}</p>
            <div className="space-y-1 max-h-48 overflow-y-auto custom-scrollbar px-2">
              {chatHistory.length === 0 ? (
                <p className="px-4 py-2 text-xs text-zinc-600 italic">{currentT.noHistory}</p>
              ) : (
                chatHistory.map(session => (
                  <div 
                    key={session.id}
                    onClick={() => {
                      setCurrentSessionId(session.id);
                      if (window.innerWidth < 768) setIsSidebarOpen(false);
                    }}
                    className={cn(
                      "group flex items-center justify-between px-3 py-2 rounded-lg cursor-pointer transition-all",
                      currentSessionId === session.id ? "bg-white/10 text-white" : "text-zinc-500 hover:bg-white/5 hover:text-zinc-300"
                    )}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <MessageSquare className="w-3 h-3 shrink-0" />
                      <span className="text-xs truncate">{session.title}</span>
                    </div>
                    <button 
                      onClick={(e) => deleteSession(e, session.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 hover:text-uml-red transition-all"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </nav>

        <div className="p-4 mt-auto border-t border-white/5">
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-zinc-700 transition-colors">
              <Info className="w-4 h-4 text-zinc-400" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{currentT.dataSource}</p>
              <p className="text-xs text-zinc-500 truncate">{currentT.official}</p>
            </div>
            <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative min-w-0 h-full">
        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-4 md:px-8 glass z-10 shrink-0">
          <div className="flex items-center gap-3 md:gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="md:hidden p-2 -ml-2 text-zinc-400 hover:text-white transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2 text-zinc-400">
              <LayoutDashboard className="w-4 h-4 hidden sm:block" />
              <span className="text-sm font-medium truncate max-w-[120px] sm:max-w-none">{currentT.explorer}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
            <Sparkles className="w-3 h-3 text-uml-red" />
            <span className="text-[10px] font-bold text-zinc-300 uppercase tracking-wider">AI Assistant</span>
          </div>
        </header>

        {/* Messages */}
        <div 
          ref={scrollRef}
          className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 md:space-y-8 custom-scrollbar scroll-smooth"
        >
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center max-w-2xl mx-auto space-y-6 md:space-y-8">
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative"
              >
                <div className="absolute -inset-8 bg-uml-red/10 blur-3xl rounded-full" />
                <Logo className="w-20 h-20 md:w-24 md:h-24 rounded-2xl shadow-2xl relative z-10" />
              </motion.div>
              <div className="space-y-2 md:space-y-3 px-4">
                <h2 className="text-2xl md:text-4xl font-bold tracking-tight text-white font-display">
                  {currentT.welcome}
                </h2>
                <p className="text-zinc-400 text-sm md:text-lg">
                  {currentT.welcomeSub}
                </p>
              </div>
              
              <div className="flex flex-col sm:grid sm:grid-cols-2 gap-3 md:gap-4 w-full px-4">
                <SuggestionCard 
                  icon={<Scale className="w-5 h-5 text-rsp-blue" />}
                  title={currentT.compareEconomy}
                  description={lang === 'en' ? "UML vs RSP vs NC on economic growth." : "आर्थिक वृद्धिमा UML, RSP र NC बीचको तुलना।"}
                  onClick={() => handleSend("Compare the economic targets of all three parties.")}
                />
                <SuggestionCard 
                  icon={<Bot className="w-5 h-5 text-nc-green" />}
                  title={currentT.digitalPromises}
                  description={lang === 'en' ? "What are the tech promises for youth?" : "युवाहरूका लागि प्राविधिक प्रतिबद्धताहरू के हुन्?"}
                  onClick={() => handleSend("What are the digital and tech-related promises in the manifestos?")}
                />
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} lang={lang} />
            ))
          )}
          {isTyping && (
            <div className="flex gap-3 md:gap-4 max-w-4xl mx-auto px-4">
              <div className="w-8 h-8 rounded-lg bg-uml-red/20 flex items-center justify-center shrink-0 border border-uml-red/30">
                <Loader2 className="w-4 h-4 text-uml-red animate-spin" />
              </div>
              <div className="space-y-2 flex-1">
                <div className="h-3 bg-zinc-800 rounded w-1/4 animate-pulse" />
                <div className="h-3 bg-zinc-800 rounded w-3/4 animate-pulse" />
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-4 md:p-8 pt-0 shrink-0 bg-zinc-950/80 backdrop-blur-md">
          <div className="max-w-4xl mx-auto relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-uml-red to-rsp-blue rounded-2xl blur opacity-10 group-focus-within:opacity-30 transition duration-500" />
            <div className="relative flex items-end gap-2 md:gap-4 p-2 md:p-4 glass rounded-2xl border-white/10 shadow-xl">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={currentT.placeholder}
                className="flex-1 bg-transparent border-none focus:ring-0 resize-none py-3 px-2 text-zinc-100 placeholder:text-zinc-600 max-h-40 min-h-[48px] custom-scrollbar text-sm md:text-base leading-relaxed"
                rows={1}
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className={cn(
                  "p-3.5 rounded-xl transition-all duration-300 flex items-center justify-center shrink-0 shadow-lg",
                  input.trim() && !isTyping 
                    ? "bg-uml-red text-white shadow-uml-red/20 hover:scale-105 active:scale-95" 
                    : "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                )}
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Developer Profile Modal */}
      <AnimatePresence>
        {showDevProfile && (
          <div className="fixed inset-0 flex items-center justify-center z-[100] p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDevProfile(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="h-32 bg-gradient-to-br from-uml-red/40 to-rsp-blue/40 relative">
                <button 
                  onClick={() => setShowDevProfile(false)}
                  className="absolute top-4 right-4 p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="px-8 pb-8 -mt-12 relative">
                <div className="w-24 h-24 rounded-2xl bg-zinc-800 border-4 border-zinc-900 flex items-center justify-center shadow-xl mb-4 overflow-hidden">
                  <img 
                    src="https://nirmalgaihre.com.np/images/nirmal.jpg" 
                    alt="Nirmal Gaihre" 
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as any).src = 'https://ui-avatars.com/api/?name=Nirmal+Gaihre&background=ed1c24&color=fff';
                    }}
                  />
                </div>
                <h3 className="text-2xl font-bold text-white font-display">Nirmal Gaihre</h3>
                <p className="text-zinc-400 text-sm mb-6">Full Stack Developer & AI Enthusiast</p>
                
                <div className="space-y-4">
                  <a 
                    href="https://facebook.com/nirmalgaihre.com.np" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors group"
                  >
                    <Facebook className="w-5 h-5 text-[#1877F2]" />
                    <span className="text-sm font-medium flex-1">Facebook</span>
                    <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                  </a>
                  <a 
                    href="https://tiktok.com/@nir_mal04" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors group"
                  >
                    <TikTokIcon className="w-5 h-5 text-white" />
                    <span className="text-sm font-medium flex-1">TikTok</span>
                    <ExternalLink className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
                  </a>
                </div>
                
                <div className="mt-8 pt-6 border-t border-white/5">
                  <p className="text-xs text-zinc-500 leading-relaxed">
                    Dedicated to building tools that empower citizens through information and technology. 
                    Election AI Nepal is a project aimed at making political manifestos accessible to everyone.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Capabilities Modal */}
      <AnimatePresence>
        {showCapabilities && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 md:p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowCapabilities(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-zinc-900 border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-4 md:p-8 border-b border-white/5 flex items-center justify-between bg-zinc-900/50">
                <div className="flex items-center gap-3 md:gap-4">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-uml-red/20 flex items-center justify-center border border-uml-red/30">
                    <Bot className="w-5 h-5 md:w-6 md:h-6 text-uml-red" />
                  </div>
                  <div>
                    <h3 className="text-lg md:text-2xl font-bold font-display">{currentT.capabilities.title}</h3>
                    <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono">Platform Features</p>
                  </div>
                </div>
                <button 
                  onClick={() => setShowCapabilities(false)}
                  className="p-2 rounded-full hover:bg-white/5 transition-colors text-zinc-400"
                >
                  <X className="w-5 h-5 md:w-6 md:h-6" />
                </button>
              </div>
              
              <div className="p-4 md:p-8 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6 max-h-[60vh] overflow-y-auto custom-scrollbar">
                <CapabilityItem 
                  icon={<Scale className="w-5 h-5 text-rsp-blue" />}
                  title={lang === 'en' ? "Compare Manifestos" : "घोषणापत्र तुलना"}
                  description={currentT.capabilities.compare}
                />
                <CapabilityItem 
                  icon={<Search className="w-5 h-5 text-nc-green" />}
                  title={lang === 'en' ? "Smart Search" : "स्मार्ट खोज"}
                  description={currentT.capabilities.search}
                />
                <CapabilityItem 
                  icon={<MessageSquare className="w-5 h-5 text-uml-red" />}
                  title={lang === 'en' ? "Detailed Explanations" : "विस्तृत व्याख्या"}
                  description={currentT.capabilities.explain}
                />
                <CapabilityItem 
                  icon={<Globe className="w-5 h-5 text-rsp-blue" />}
                  title={lang === 'en' ? "Bilingual Support" : "द्विभाषिक समर्थन"}
                  description={currentT.capabilities.bilingual}
                />
                <CapabilityItem 
                  icon={<ShieldCheck className="w-5 h-5 text-nc-green" />}
                  title={lang === 'en' ? "Grounded Accuracy" : "आधारित शुद्धता"}
                  description={currentT.capabilities.grounded}
                />
                <CapabilityItem 
                  icon={<History className="w-5 h-5 text-uml-red" />}
                  title={lang === 'en' ? "Session Persistence" : "सत्र निरन्तरता"}
                  description={lang === 'en' ? "Your chat history and preferences are saved automatically." : "तपाईंको च्याट इतिहास र प्राथमिकताहरू स्वचालित रूपमा सुरक्षित हुन्छन्।"}
                />
              </div>
              
              <div className="p-6 md:p-8 bg-zinc-950/50 border-t border-white/5 flex justify-end">
                <button 
                  onClick={() => setShowCapabilities(false)}
                  className="px-6 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-colors text-sm font-medium"
                >
                  Got it!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Local Setup Modal */}
      <AnimatePresence>
        {showLocalSetup && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLocalSetup(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-md bg-zinc-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
            >
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Settings className="w-5 h-5 text-uml-red" />
                  <h3 className="text-lg font-bold font-display">{currentT.localSetup.title}</h3>
                </div>
                <button onClick={() => setShowLocalSetup(false)} className="text-zinc-500 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold shrink-0">1</div>
                    <p className="text-sm text-zinc-400">{currentT.localSetup.step1}</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold shrink-0">2</div>
                    <p className="text-sm text-zinc-400">{currentT.localSetup.step2}</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold shrink-0">3</div>
                    <p className="text-sm text-zinc-400">{currentT.localSetup.step3}</p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-6 h-6 rounded-full bg-zinc-800 flex items-center justify-center text-[10px] font-bold shrink-0">4</div>
                    <p className="text-sm text-zinc-400">{currentT.localSetup.step4}</p>
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-uml-red/10 border border-uml-red/20">
                  <p className="text-xs text-uml-red font-medium">{currentT.localSetup.note}</p>
                </div>
              </div>
              <div className="p-6 bg-zinc-950/50 border-t border-white/5 flex justify-end">
                <button 
                  onClick={() => setShowLocalSetup(false)}
                  className="px-6 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 transition-colors text-sm font-medium"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CapabilityItem({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors group">
      <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h4 className="font-bold mb-1 text-zinc-100">{title}</h4>
      <p className="text-xs text-zinc-500 leading-relaxed">{description}</p>
    </div>
  );
}

function SidebarItem({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-zinc-500 hover:text-zinc-300 hover:bg-white/5 group"
    >
      <div className="transition-transform duration-300 group-hover:scale-110">
        {icon}
      </div>
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}

function SuggestionCard({ icon, title, description, onClick }: { icon: React.ReactNode, title: string, description: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="p-4 rounded-2xl glass border-white/5 hover:border-white/10 hover:bg-white/5 transition-all duration-300 text-left group"
    >
      <div className="w-10 h-10 rounded-xl bg-zinc-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="font-semibold text-sm mb-1 text-zinc-200">{title}</h3>
      <p className="text-xs text-zinc-500 leading-relaxed">{description}</p>
    </button>
  );
}

function SocialLink({ icon, href }: { icon: React.ReactNode, href: string }) {
  return (
    <a 
      href={href} 
      target="_blank" 
      rel="noopener noreferrer"
      className="w-11 h-11 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
    >
      {icon}
    </a>
  );
}

function MessageBubble({ message, lang }: { message: Message, lang: 'en' | 'ne' }) {
  const isBot = message.role === 'model';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "flex gap-3 md:gap-6 max-w-4xl mx-auto group",
        !isBot && "flex-row-reverse"
      )}
    >
      <div className={cn(
        "w-8 h-8 md:w-10 md:h-10 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300",
        isBot 
          ? "bg-uml-red/10 border-uml-red/20 text-uml-red" 
          : "bg-zinc-800 border-white/5 text-zinc-400"
      )}>
        {isBot ? <Bot className="w-4 h-4 md:w-5 md:h-5" /> : <User className="w-4 h-4 md:w-5 md:h-5" />}
      </div>
      
      <div className={cn(
        "flex-1 space-y-2 min-w-0",
        !isBot && "text-right"
      )}>
        <div className="flex items-center gap-2 mb-1">
          <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-zinc-500">
            {isBot ? (lang === 'en' ? 'Election AI' : 'निर्वाचन AI') : (lang === 'en' ? 'You' : 'तपाईं')}
          </span>
          <span className="text-[9px] md:text-[10px] text-zinc-700 font-mono">
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
        
        <div className={cn(
          "prose prose-invert prose-sm md:prose-base max-w-none text-zinc-300 leading-relaxed",
          isBot ? "text-left" : "text-right"
        )}>
          <div className={cn(
            "inline-block rounded-2xl px-3 py-2 md:px-4 md:py-2",
            !isBot && "bg-uml-red/10 border border-uml-red/20 text-zinc-200"
          )}>
            <ReactMarkdown>
              {message.content}
            </ReactMarkdown>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
