import React, { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, 
  MessageCircle, 
  LayoutGrid, 
  Settings as SettingsIcon, 
  Mic, 
  Send, 
  ChevronRight,
  RotateCcw,
  Check,
  PlayCircle,
  TrendingUp,
  Award,
  ChevronLeft,
  Sparkles,
  Share,
  PlusSquare
} from 'lucide-react';
import { 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  ResponsiveContainer
} from 'recharts';
import { Difficulty, Tab, Scenario, ChatMessage } from './types';
import { MOCK_WORDS, MOCK_SENTENCES, MOCK_SCENARIOS } from './constants';
import { generateAIResponse } from './services/geminiService';

// --- Onboarding Component ---
const Onboarding: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="h-full bg-white flex flex-col items-center justify-center p-8 text-center space-y-8 animate-in fade-in duration-700 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-[-10%] left-[-10%] w-64 h-64 bg-blue-100 rounded-full blur-3xl opacity-50"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-64 h-64 bg-orange-100 rounded-full blur-3xl opacity-50"></div>

      <div className="relative z-10 flex flex-col items-center">
        <div className="w-28 h-28 bg-gradient-to-br from-blue-500 to-blue-600 rounded-[2rem] shadow-2xl shadow-blue-200/80 flex items-center justify-center mb-6 transform rotate-3">
          <span className="text-5xl drop-shadow-md">🦉</span>
        </div>
        
        <h1 className="text-3xl font-bold text-slate-900 mb-2 tracking-tight">Bobo English</h1>
        <p className="text-[17px] text-slate-500 max-w-[260px] leading-relaxed">
          Your personal AI tutor for reaching B2 fluency.
        </p>
      </div>
      
      <div className="space-y-3 w-full max-w-xs relative z-10">
         <div className="flex items-center gap-3 text-left bg-slate-50/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="bg-green-100 p-2 rounded-full text-green-600">
              <Check size={18} strokeWidth={3} />
            </div>
            <span className="text-[15px] font-medium text-slate-700">5,000+ Core Words</span>
         </div>
         <div className="flex items-center gap-3 text-left bg-slate-50/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-100 shadow-sm">
            <div className="bg-orange-100 p-2 rounded-full text-orange-600">
              <Check size={18} strokeWidth={3} />
            </div>
            <span className="text-[15px] font-medium text-slate-700">Real-time AI Roleplay</span>
         </div>
      </div>

      <button 
        onClick={onStart}
        className="w-full max-w-xs bg-[#007AFF] text-white text-[17px] font-semibold py-4 rounded-2xl shadow-lg shadow-blue-300/50 active:scale-95 transition-transform duration-200 flex items-center justify-center gap-2"
      >
        Start Day 1
        <ChevronRight size={20} />
      </button>
      
      <p className="text-xs text-gray-400 mt-4 max-w-[200px] leading-relaxed">
        Tip: Tap "Share" and "Add to Home Screen" for full screen mode.
      </p>
    </div>
  );
};

// --- Dashboard Component (Day 1) ---
const Dashboard: React.FC = () => {
  // Day 1: Low stats to encourage growth
  const radarData = [
    { subject: 'Vocab', A: 20, fullMark: 150 },
    { subject: 'Grammar', A: 30, fullMark: 150 },
    { subject: 'Speaking', A: 20, fullMark: 150 },
    { subject: 'Logic', A: 10, fullMark: 150 },
    { subject: 'Daily', A: 40, fullMark: 150 },
    { subject: 'Biz', A: 10, fullMark: 150 },
  ];

  return (
    <div className="pb-28 page-enter">
      {/* iOS Large Header */}
      <div className="pt-14 px-5 pb-2 bg-[#F2F2F7]">
        <div className="flex justify-between items-end mb-1">
          <p className="text-gray-500 text-xs font-semibold uppercase tracking-wide">Monday, Day 1</p>
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-gray-200 to-gray-300 border-2 border-white shadow-sm flex items-center justify-center overflow-hidden">
             <span className="text-xs font-bold text-gray-500">ME</span>
          </div>
        </div>
        <h1 className="text-[34px] font-bold text-black leading-tight tracking-tight">Today</h1>
      </div>

      <div className="px-4 space-y-6 mt-4">
        {/* Daily Goals - Apple Fitness Ring Style */}
        <div className="ios-card p-5">
          <h3 className="font-semibold text-[17px] text-black mb-4 flex items-center">
            Daily Goals
          </h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                 <BookOpen size={20} />
               </div>
               <div className="flex-1">
                 <div className="flex justify-between text-[15px] mb-1">
                   <span className="font-medium text-gray-900">Learn 5 B2 Words</span>
                   <span className="text-gray-400 font-medium">0/5</span>
                 </div>
                 <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                   <div className="h-full bg-blue-500 rounded-full w-[5%]"></div>
                 </div>
               </div>
            </div>
            
            <div className="w-full h-[1px] bg-gray-100/80 ml-14"></div>

            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                 <MessageCircle size={20} />
               </div>
               <div className="flex-1">
                 <div className="flex justify-between text-[15px] mb-1">
                   <span className="font-medium text-gray-900">Complete 1 Scenario</span>
                   <span className="text-gray-400 font-medium">0/1</span>
                 </div>
                 <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                   <div className="h-full bg-green-500 rounded-full w-[0%]"></div>
                 </div>
               </div>
            </div>
          </div>
        </div>

        {/* Start Button */}
        <button className="w-full bg-[#007AFF] active:bg-blue-600 text-white font-semibold py-4 rounded-[18px] shadow-lg shadow-blue-200/50 flex items-center justify-center gap-2 transition-transform active:scale-[0.97]">
           <PlayCircle fill="white" className="text-blue-600 w-6 h-6" />
           <span className="text-[17px]">Start Training</span>
        </button>

        {/* Current Level Radar */}
        <div className="ios-card p-5">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-[17px] text-black">Current Level</h3>
            <span className="text-[11px] font-bold text-gray-400 bg-gray-100 px-2 py-1 rounded-md uppercase tracking-wide">Beginner</span>
          </div>
          <div className="h-48 w-full -ml-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="#E5E7EB" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9CA3AF', fontSize: 10, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar
                  name="My Skill"
                  dataKey="A"
                  stroke="#007AFF"
                  strokeWidth={2}
                  fill="#007AFF"
                  fillOpacity={0.2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-[13px] text-gray-400 mt-2 font-medium">Complete tasks to expand your chart!</p>
        </div>
      </div>
    </div>
  );
};

// --- Vocabulary Component (iOS Settings List Style) ---
const VocabList: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="pb-28 bg-[#F2F2F7] min-h-screen page-enter">
      <div className="pt-14 px-5 pb-4 bg-[#F2F2F7] sticky top-0 z-10 backdrop-blur-xl bg-[#F2F2F7]/90 border-b border-gray-200/50">
        <h1 className="text-[34px] font-bold text-black tracking-tight">Vocabulary</h1>
        <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {['All', 'Daily', 'Business', 'Academic'].map((tag, i) => (
            <button key={tag} className={`px-4 py-1.5 rounded-full text-[15px] font-medium transition-all ${i === 0 ? 'bg-black text-white shadow-md' : 'bg-white text-gray-900 shadow-sm border border-gray-100'}`}>
              {tag}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 space-y-3 mt-4">
        {MOCK_WORDS.map((word) => (
          <div 
            key={word.id} 
            onClick={() => setExpandedId(expandedId === word.id ? null : word.id)}
            className={`ios-card overflow-hidden transition-all duration-300 ${expandedId === word.id ? 'shadow-lg ring-1 ring-black/5' : 'active:scale-[0.99]'}`}
          >
            <div className="p-4 flex justify-between items-center cursor-pointer bg-white">
              <div>
                <div className="flex items-baseline gap-2.5">
                   <h3 className="text-[19px] font-semibold text-gray-900">{word.term}</h3>
                   <span className="text-[15px] text-gray-400 font-normal font-serif italic">{word.phonetic}</span>
                </div>
                <p className="text-[15px] text-gray-500 mt-0.5">{word.meaning}</p>
              </div>
              <ChevronRight className={`w-5 h-5 text-gray-300 transition-transform duration-300 ${expandedId === word.id ? 'rotate-90 text-blue-500' : ''}`} />
            </div>
            
            {expandedId === word.id && (
              <div className="bg-gray-50/50 px-4 pb-5 pt-2 border-t border-gray-100">
                {/* Collocations */}
                <div className="mb-4">
                  <p className="text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-2">B2 Collocations</p>
                  <div className="flex flex-wrap gap-2">
                    {word.collocations.map((c, i) => (
                      <span key={i} className="text-[14px] bg-white text-gray-700 px-3 py-1.5 rounded-[10px] border border-gray-200 shadow-sm">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Comparison */}
                <div className="space-y-3">
                  <div className="bg-white p-3.5 rounded-2xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-1.5">
                       <span className="w-1.5 h-1.5 rounded-full bg-orange-400"></span>
                       <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wide">Basic (A2)</span>
                    </div>
                    <p className="text-[16px] text-gray-600 leading-snug">{word.exampleBasic}</p>
                  </div>
                  <div className="bg-blue-50/60 p-3.5 rounded-2xl border border-blue-100/50">
                    <div className="flex items-center gap-2 mb-1.5">
                       <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                       <span className="text-[11px] font-bold text-blue-600 uppercase tracking-wide">Advanced (B2)</span>
                    </div>
                    <p className="text-[16px] text-gray-900 leading-snug font-medium">{word.exampleB2}</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
        <div className="h-8"></div>
      </div>
    </div>
  );
};

// --- Sentence Component (Card Deck) ---
const SentenceWorkshop: React.FC = () => {
  return (
    <div className="pb-28 bg-[#F2F2F7] min-h-screen page-enter">
       <div className="pt-14 px-5 pb-4 sticky top-0 z-10 backdrop-blur-xl bg-[#F2F2F7]/90 border-b border-gray-200/50">
        <h1 className="text-[34px] font-bold text-black tracking-tight">Patterns</h1>
        <p className="text-gray-500 text-[15px] mt-1 font-medium">Master B2 sentence structures</p>
      </div>
      
      <div className="px-4 grid gap-4 mt-4">
        {MOCK_SENTENCES.map((sent) => (
          <div key={sent.id} className="ios-card p-5 border-l-[6px] border-l-[#007AFF] shadow-sm">
             <div className="flex justify-between items-start mb-3">
                <span className="text-[10px] font-bold tracking-wider text-blue-600 bg-blue-50 px-2 py-1 rounded-[6px] uppercase">{sent.function}</span>
             </div>
             <p className="text-[20px] font-semibold text-gray-900 mb-2 leading-snug font-serif italic text-[#1C1C1E]">
               "{sent.pattern}"
             </p>
             <p className="text-[15px] text-gray-500 leading-relaxed mb-4">{sent.explanation}</p>
             
             <div className="bg-gray-100/70 rounded-xl p-3.5 border border-gray-100">
               <div className="flex gap-2">
                 <div className="mt-1 w-0.5 h-full bg-gray-300 rounded-full"></div>
                 <p className="text-[15px] text-gray-800 italic leading-snug">
                   {sent.example}
                 </p>
               </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Roleplay Chat Component (iMessage Style) ---
const RoleplayChat: React.FC = () => {
  const [activeScenario, setActiveScenario] = useState<Scenario | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading, activeScenario]);

  const startScenario = (scenario: Scenario) => {
    setActiveScenario(scenario);
    setMessages([
      {
        id: 'init',
        role: 'model',
        text: scenario.initialPrompt
      }
    ]);
  };

  const handleSend = async () => {
    if (!inputText.trim() || isLoading || !activeScenario) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: inputText
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsLoading(true);

    try {
      const aiResponseText = await generateAIResponse([...messages, userMsg], activeScenario.description);
      
      const aiMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: aiResponseText
      };
      
      setMessages(prev => [...prev, aiMsg]);
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  if (!activeScenario) {
    return (
      <div className="pb-28 bg-[#F2F2F7] min-h-screen page-enter">
         <div className="pt-14 px-5 pb-4 sticky top-0 z-10 backdrop-blur-xl bg-[#F2F2F7]/90 border-b border-gray-200/50">
          <h1 className="text-[34px] font-bold text-black tracking-tight">Practice</h1>
          <p className="text-gray-500 text-[15px] mt-1 font-medium">Real-world AI Roleplay</p>
        </div>
        <div className="px-4 grid gap-4 mt-4">
          {MOCK_SCENARIOS.map((scene) => (
            <div 
              key={scene.id} 
              onClick={() => startScenario(scene)}
              className="ios-card p-5 active:scale-[0.97] transition-all duration-200 cursor-pointer shadow-sm"
            >
              <div className="flex justify-between items-start mb-2.5">
                <div className={`px-2.5 py-1 rounded-[6px] text-[11px] font-bold uppercase tracking-wide ${
                  scene.category === 'Business' ? 'bg-indigo-50 text-indigo-600' : 
                  scene.category === 'Academic' ? 'bg-orange-50 text-orange-600' : 
                  'bg-green-50 text-green-600'
                }`}>
                  {scene.category}
                </div>
                <div className="flex gap-1">
                   {[...Array(5)].map((_, i) => (
                     <div key={i} className={`w-1.5 h-1.5 rounded-full ${i < scene.difficulty ? 'bg-black' : 'bg-gray-200'}`} />
                   ))}
                </div>
              </div>
              <h3 className="text-[19px] font-semibold text-gray-900 mb-1.5">{scene.title}</h3>
              <p className="text-[15px] text-gray-500 leading-snug mb-4 line-clamp-2">{scene.description}</p>
              <div className="flex items-center text-[#007AFF] font-semibold text-[15px]">
                Start Conversation <ChevronRight className="w-4 h-4 ml-1" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-[100dvh] bg-white page-enter">
      {/* iOS Chat Header */}
      <div className="pt-safe-top bg-white/85 backdrop-blur-lg border-b border-gray-200 sticky top-0 z-20">
         <div className="h-12 flex items-center justify-between px-2">
            <button onClick={() => setActiveScenario(null)} className="flex items-center text-[#007AFF] px-2 py-2 -ml-1 active:opacity-50 transition-opacity">
              <ChevronLeft className="w-7 h-7" />
              <span className="text-[17px] font-medium -ml-0.5">Back</span>
            </button>
            <div className="flex flex-col items-center">
               <span className="text-[15px] text-black font-semibold">{activeScenario.role}</span>
               <span className="text-[10px] text-gray-400 font-medium -mt-0.5">Bobo English AI</span>
            </div>
            <div className="w-16"></div> {/* Spacer for alignment */}
         </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white" ref={scrollRef}>
        <div className="text-center py-4">
           <p className="text-xs text-gray-400 font-medium uppercase tracking-wide">Today {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
        </div>

        {messages.map((msg) => {
          const isCorrection = msg.text.includes('💡');
          return (
            <div key={msg.id} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div 
                className={`max-w-[85%] rounded-[20px] px-4 py-2.5 text-[17px] leading-snug shadow-sm relative ${
                msg.role === 'user' 
                  ? 'bg-[#007AFF] text-white rounded-br-sm' 
                  : 'bg-[#E9E9EB] text-black rounded-bl-sm'
              }`}>
                {/* Parse out correction if exists for styling */}
                {isCorrection ? (
                   <>
                     <span>{msg.text.split('💡')[0]}</span>
                     <div className="mt-2.5 pt-2.5 border-t border-gray-300/30">
                        <span className="text-[15px] text-gray-700 flex flex-col gap-1">
                           <span className="flex items-center gap-1.5 font-semibold text-orange-600 text-xs uppercase tracking-wide">
                             <Sparkles size={12} /> Suggestion
                           </span>
                           <span className="italic">{msg.text.split('💡')[1].replace('Feedback:', '').replace('Correction:', '').trim()}</span>
                        </span>
                     </div>
                   </>
                ) : (
                   msg.text
                )}
              </div>
              {msg.role === 'user' && <span className="text-[10px] text-gray-400 mt-1 mr-1 font-medium">Delivered</span>}
            </div>
          );
        })}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-[#E9E9EB] rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5 items-center">
               <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
               <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100"></div>
               <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200"></div>
             </div>
          </div>
        )}
        <div className="h-4"></div>
      </div>

      {/* Input Area */}
      <div className="bg-white/80 backdrop-blur-xl border-t border-gray-200 px-4 py-3 safe-bottom">
        <div className="flex items-end gap-3">
          <button className="p-2 text-gray-400 hover:text-gray-600 mb-0.5 active:scale-90 transition-transform">
            <Mic className="w-6 h-6" />
          </button>
          <div className="flex-1 bg-white border border-gray-300 rounded-[20px] px-4 py-2 focus-within:ring-2 focus-within:ring-[#007AFF] focus-within:border-transparent transition-all">
            <textarea 
              rows={1}
              className="w-full bg-transparent text-[17px] focus:outline-none resize-none pt-0.5 max-h-24 placeholder-gray-400"
              placeholder="iMessage"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                 if (e.key === 'Enter' && !e.shiftKey) {
                   e.preventDefault();
                   handleSend();
                 }
              }}
            />
          </div>
          <button 
            onClick={handleSend}
            disabled={!inputText.trim() || isLoading}
            className={`p-2 mb-0.5 rounded-full transition-all duration-200 ${!inputText.trim() ? 'bg-gray-200 text-gray-400' : 'bg-[#007AFF] text-white active:scale-90 shadow-md shadow-blue-200'}`}
          >
            <div className="w-6 h-6 flex items-center justify-center">
               <Send className="w-4 h-4 fill-current ml-0.5" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

// --- Main App Layout ---

const App: React.FC = () => {
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Dashboard);

  // Tab Item Helper
  const TabItem = ({ tab, label, icon: Icon }: { tab: Tab, label: string, icon: any }) => {
     const isActive = activeTab === tab;
     return (
       <button 
          onClick={() => setActiveTab(tab)}
          className="flex-1 flex flex-col items-center justify-center pt-2 pb-1 active:opacity-70 transition-opacity"
       >
         <Icon 
           size={24} 
           strokeWidth={isActive ? 2.5 : 2} 
           className={`${isActive ? 'text-[#007AFF]' : 'text-gray-400'} mb-0.5`} 
         />
         <span className={`text-[10px] font-medium ${isActive ? 'text-[#007AFF]' : 'text-gray-400'}`}>
           {label}
         </span>
       </button>
     );
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Dashboard: return <Dashboard />;
      case Tab.Vocab: return <VocabList />;
      case Tab.Sentences: return <SentenceWorkshop />;
      case Tab.Scenarios: return <RoleplayChat />;
      case Tab.Profile: return (
         <div className="flex flex-col items-center justify-center h-full text-gray-400 bg-[#F2F2F7] page-enter p-6 text-center">
            <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mb-6 shadow-inner">
              <SettingsIcon size={40} className="text-gray-400" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Bobo English</h2>
            <p className="text-sm text-gray-400 mb-8">Version 1.0.0 (Day 1)</p>
            
            <div className="ios-card w-full p-5 text-left mb-6">
               <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                 <Share size={18} className="text-blue-500"/>
                 Install App on iPhone
               </h3>
               <ol className="text-sm text-gray-600 space-y-3 pl-1">
                 <li className="flex gap-3">
                   <span className="bg-gray-100 w-5 h-5 flex items-center justify-center rounded-full text-xs font-bold shrink-0">1</span>
                   Tap the <Share size={14} className="inline mx-1"/> Share button in Safari.
                 </li>
                 <li className="flex gap-3">
                   <span className="bg-gray-100 w-5 h-5 flex items-center justify-center rounded-full text-xs font-bold shrink-0">2</span>
                   Scroll down and tap <span className="font-semibold text-black">"Add to Home Screen"</span> <PlusSquare size={14} className="inline mx-1"/>.
                 </li>
                 <li className="flex gap-3">
                   <span className="bg-gray-100 w-5 h-5 flex items-center justify-center rounded-full text-xs font-bold shrink-0">3</span>
                   Launch from your home screen for full screen experience.
                 </li>
               </ol>
            </div>
         </div>
      );
      default: return <Dashboard />;
    }
  };

  // Show Onboarding First
  if (!hasOnboarded) {
    return <Onboarding onStart={() => setHasOnboarded(true)} />;
  }

  return (
    <div className="h-[100dvh] w-full bg-[#F2F2F7] relative flex flex-col overflow-hidden md:max-w-[500px] md:mx-auto md:shadow-2xl">
      
      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar relative z-0">
        {renderContent()}
      </main>

      {/* iOS Tab Bar */}
      <nav className="absolute bottom-0 w-full ios-glass border-t border-gray-300/50 safe-bottom z-50">
        <div className="flex justify-between items-center h-[52px] px-1 pb-1">
          <TabItem tab={Tab.Dashboard} label="Today" icon={LayoutGrid} />
          <TabItem tab={Tab.Vocab} label="Vocab" icon={BookOpen} />
          <TabItem tab={Tab.Scenarios} label="Practice" icon={MessageCircle} />
          <TabItem tab={Tab.Sentences} label="Patterns" icon={TrendingUp} />
          <TabItem tab={Tab.Profile} label="Profile" icon={SettingsIcon} />
        </div>
      </nav>
    </div>
  );
};

export default App;