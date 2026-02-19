
import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, X, Send, Bot, Loader2, Volume2, VolumeX, Terminal, Cpu, Zap } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { Task, ActivityLog, CalendarEvent, Client, User } from '../types';

interface AIAssistantProps {
  tasks: Task[];
  logs: ActivityLog[];
  events: CalendarEvent[];
  clients: Client[];
  users: User[];
  currentUser: User;
  onExecuteCommand?: (cmd: string, args: any) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ tasks, logs, events, clients, users, currentUser, onExecuteCommand }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(true);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; text: string; isCommand?: boolean }[]>([
    { role: 'ai', text: `Sistemas online, Colaborador ${currentUser.name.split(' ')[0]}. Todos os núcleos operacionais reportando parâmetros normais. Como posso auxiliá-lo nesta operação?` }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;
    
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setIsTyping(true);

    try {
      const resultPromise = geminiService.getChatResponse(userMsg, { 
        tasks, logs, events, clients, users, currentUser 
      });
      
      const timeoutPromise = new Promise<{text: string, functionCalls?: any[]}>((_, reject) => 
        setTimeout(() => reject(new Error("NeoCode Intelligence Timeout")), 25000)
      );

      const result = await Promise.race([resultPromise, timeoutPromise]) as {text: string, functionCalls?: any[]};
      
      setMessages(prev => [...prev, { role: 'ai', text: result.text }]);

      if (isVoiceEnabled && result.text) {
        setIsSpeaking(true);
        try {
          await geminiService.generateSpeech(result.text);
          const duration = Math.max(3000, result.text.length * 60);
          setTimeout(() => setIsSpeaking(false), duration);
        } catch (e) {
          setIsSpeaking(false);
        }
      }

      if (result.functionCalls && onExecuteCommand) {
        result.functionCalls.forEach(fc => {
          setMessages(prev => [...prev, { role: 'ai', text: `Executando protocolo: ${fc.name}...`, isCommand: true }]);
          onExecuteCommand(fc.name, fc.args);
        });
      }

    } catch (error) {
      console.error("AI Assistant Error:", error);
      setMessages(prev => [...prev, { role: 'ai', text: 'Senhor, detectei uma instabilidade nos meus núcleos de processamento. Por favor, reinicie a transmissão ou tente novamente em alguns instantes.' }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 w-16 h-16 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-[0_0_30px_rgba(37,99,235,0.6)] flex items-center justify-center transition-all hover:scale-110 z-40 group border-2 border-blue-400/30"
      >
        <div className={`absolute inset-0 bg-blue-400/20 rounded-full animate-ping ${isSpeaking ? 'opacity-100' : 'opacity-0'}`}></div>
        <Zap className={`w-7 h-7 ${isSpeaking ? 'animate-pulse text-yellow-300' : 'group-hover:rotate-12'}`} />
      </button>

      <div className={`fixed inset-y-0 right-0 w-full max-w-md bg-[#020617] border-l border-blue-900/30 shadow-[0_0_100px_rgba(0,0,0,0.9)] z-50 transition-transform duration-500 ease-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full bg-[radial-gradient(circle_at_top_right,_rgba(30,58,138,0.1)_0%,_transparent_60%)]">
          <div className="p-6 border-b border-blue-900/30 flex justify-between items-center bg-slate-950/80 backdrop-blur-xl">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className={`absolute -inset-2 bg-blue-500/20 rounded-full blur-xl ${isSpeaking ? 'animate-pulse' : ''}`}></div>
                <div className="bg-slate-900 p-2.5 rounded-2xl border border-blue-500/30 relative">
                  <Bot className="w-6 h-6 text-blue-400" />
                </div>
              </div>
              <div>
                <h3 className="font-black text-white italic tracking-tighter text-lg uppercase leading-none">NeoCode Intelligence</h3>
                <p className="text-[9px] text-blue-500 font-black uppercase tracking-[0.3em] mt-1">Sistemas Operacionais: Nominais</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
                className={`p-2 rounded-xl transition-all ${isVoiceEnabled ? 'bg-blue-600/10 text-blue-400 border border-blue-500/20' : 'text-slate-600 hover:text-white'}`}
              >
                {isVoiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </button>
              <button onClick={() => setIsOpen(false)} className="text-slate-500 hover:text-white transition-all bg-slate-900 p-2 rounded-xl border border-slate-800">
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth bg-transparent custom-scrollbar">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
                <div className={`max-w-[85%] p-5 rounded-[28px] text-sm leading-relaxed transition-all ${
                  msg.isCommand 
                  ? 'bg-slate-900/50 border border-blue-500/20 text-blue-400 font-mono text-[10px] uppercase italic'
                  : msg.role === 'user' 
                  ? 'bg-blue-600 text-white rounded-tr-none shadow-[0_10px_30px_rgba(37,99,235,0.2)] border border-blue-400/30' 
                  : 'bg-slate-900/80 border border-slate-800 text-slate-200 rounded-tl-none shadow-xl backdrop-blur-sm'
                }`}>
                  {msg.isCommand && <Terminal className="w-3 h-3 inline mr-2" />}
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-slate-900/80 p-5 rounded-3xl rounded-tl-none border border-slate-800 flex items-center gap-3">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                    <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                  </div>
                  <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest italic">Analisando...</span>
                </div>
              </div>
            )}
          </div>

          <div className="p-8 border-t border-blue-900/20 bg-slate-950/80 backdrop-blur-md">
            {isSpeaking && (
              <div className="flex justify-center gap-1 mb-6 h-8 items-center">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="w-1 bg-blue-500 rounded-full animate-pulse" style={{ height: `${Math.random() * 100}%`, animationDuration: `${0.5 + Math.random()}s` }}></div>
                ))}
              </div>
            )}

            <div className="relative group">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                disabled={isTyping}
                placeholder="Consultar OS..."
                className="w-full bg-slate-900 border border-blue-900/30 rounded-2xl pl-6 pr-16 py-5 text-sm text-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-700 font-bold italic shadow-inner disabled:opacity-50"
              />
              <button 
                onClick={handleSend}
                disabled={isTyping}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg active:scale-90 shadow-blue-600/30 disabled:opacity-50"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-4 flex justify-between items-center opacity-40">
               <p className="text-[9px] text-slate-600 font-black uppercase tracking-[0.4em]">NeoCode Intelligence Protocol</p>
               <div className="flex gap-2">
                  <Cpu className="w-3 h-3 text-blue-400" />
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
               </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AIAssistant;
