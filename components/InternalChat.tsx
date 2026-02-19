
import React, { useState, useRef, useEffect } from 'react';
import { User, ChatMessage, ChatChannel } from '../types';
import { Send, Hash, Plus, MoreVertical, Globe, Lock, User as UserIcon, Search as SearchIcon, AtSign, CheckSquare, Calendar, FileText } from 'lucide-react';

interface InternalChatProps {
  currentUser: User;
  users: User[];
  messages: ChatMessage[];
  channels: ChatChannel[];
  onSendMessage: (text: string, targetId: string) => void;
  onAddChannel: (name: string) => void;
  onQuickTask?: () => void;
  onQuickEvent?: () => void;
  onQuickVault?: () => void;
}

const InternalChat: React.FC<InternalChatProps> = ({ 
  currentUser, users, messages, channels, onSendMessage, onAddChannel, 
  onQuickTask, onQuickEvent, onQuickVault 
}) => {
  const [inputText, setInputText] = useState('');
  const [activeTargetId, setActiveTargetId] = useState<string>('geral');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, activeTargetId]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText, activeTargetId);
    setInputText('');
  };

  const getUser = (id: string) => users.find(u => u.id === id);
  const filteredMessages = messages.filter(m => m.targetId === activeTargetId);
  const currentTargetUser = users.find(u => u.id === activeTargetId);
  const currentTargetChannel = channels.find(c => c.id === activeTargetId);

  const renderMessageContent = (text: string) => {
    const parts = text.split(/(@\w+)/g);
    return parts.map((part, i) => {
      if (part.startsWith('@')) {
        const userName = part.substring(1).toLowerCase();
        const mentionedUser = users.find(u => u.name.toLowerCase().includes(userName));
        if (mentionedUser) {
          return (
            <span key={i} className="bg-blue-600/30 text-blue-300 px-2 py-0.5 rounded-md border border-blue-500/30 font-black uppercase text-[11px] italic mx-0.5">
              {part}
            </span>
          );
        }
      }
      return part;
    });
  };

  return (
    <div className="flex w-full h-[calc(100vh-80px)] bg-[#020617] animate-in fade-in duration-500 overflow-hidden">
      <div className="w-80 flex-shrink-0 border-r border-slate-800/60 bg-slate-950 flex flex-col">
        <div className="p-8 border-b border-slate-800/40">
           <div className="flex items-center gap-4 mb-8">
              <div className="w-10 h-10 bg-blue-600/10 rounded-2xl flex items-center justify-center border border-blue-500/20 shadow-2xl">
                 <Globe className="w-5 h-5 text-blue-500" />
              </div>
              <h2 className="text-xl font-black italic text-white uppercase tracking-tighter">Matriz Comms OS</h2>
           </div>
           <div className="relative group">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-700 group-focus-within:text-blue-500" />
              <input className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-[10px] text-white outline-none font-black uppercase tracking-widest" placeholder="Rastrear Agentes..." />
           </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-2 custom-scrollbar">
           <div className="px-4 py-3 flex justify-between items-center mb-4 text-[10px] font-black uppercase text-slate-700 tracking-[0.4em]">Canais de Comando <button onClick={() => { const n = prompt("Canal:"); if(n) onAddChannel(n); }}><Plus className="w-4 h-4" /></button></div>
           {channels.map(c => (
             <button key={c.id} onClick={() => setActiveTargetId(c.id)} className={`w-full flex items-center gap-4 px-6 py-4 rounded-3xl transition-all border font-black text-[10px] uppercase tracking-[0.2em] ${activeTargetId === c.id ? 'bg-blue-600/10 text-blue-400 border-blue-500/20' : 'text-slate-600 hover:bg-slate-900 border-transparent'}`}>
               {c.isPrivate ? <Lock className="w-4 h-4" /> : <Hash className="w-4 h-4" />} {c.name}
             </button>
           ))}
           <div className="px-4 py-3 mt-10 mb-4 border-t border-slate-800/40 pt-10 text-[10px] font-black uppercase text-slate-700 tracking-[0.4em]">Sócios</div>
           {users.map(u => (
             <button key={u.id} onClick={() => setActiveTargetId(u.id)} className={`w-full flex items-center gap-5 p-5 rounded-[32px] transition-all border group ${activeTargetId === u.id ? 'bg-blue-600/5 border-blue-500/20 shadow-lg' : 'hover:bg-slate-900 border-transparent'}`}>
                <div className="relative"><img src={u.avatar} className="w-12 h-12 rounded-2xl border border-slate-800 object-cover" /><div className={`absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-slate-950 online-pulse ${u.id === currentUser.id ? 'bg-blue-500' : 'bg-emerald-500'}`}></div></div>
                <div className="flex-1 text-left min-w-0"><p className={`text-[12px] font-black truncate uppercase italic tracking-tighter ${activeTargetId === u.id ? 'text-blue-400' : 'text-slate-400'}`}>{u.name}</p><p className="text-[8px] text-slate-600 font-black uppercase truncate">{u.position}</p></div>
             </button>
           ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col relative bg-slate-950">
        <div className="h-32 border-b border-slate-800/40 px-12 flex items-center justify-between bg-slate-950 backdrop-blur-3xl z-10">
           <div className="flex items-center gap-8">
              <div className="p-6 bg-blue-600/10 rounded-[28px] border border-blue-500/20">{currentTargetUser ? <UserIcon className="w-8 h-8 text-blue-500" /> : <Hash className="w-8 h-8 text-blue-500" />}</div>
              <div><h3 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none mb-2">{currentTargetUser ? currentTargetUser.fullName : (currentTargetChannel?.name || 'TERMINAL SEGURO')}</h3><p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.4em] flex items-center gap-3"><div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div> Conexão Criptografada NeoCode OS</p></div>
           </div>
           <div className="flex items-center gap-6"><button className="p-4 bg-slate-900 border border-slate-800 rounded-2xl text-slate-500"><SearchIcon className="w-5 h-5" /></button><button className="p-4 bg-slate-900 border border-slate-800 rounded-2xl text-slate-500"><MoreVertical className="w-5 h-5" /></button></div>
        </div>

        <div ref={scrollRef} className="flex-1 overflow-y-auto p-12 space-y-12 custom-scrollbar">
           {filteredMessages.map((msg) => {
             const user = getUser(msg.userId);
             const isMe = msg.userId === currentUser.id;
             return (
               <div key={msg.id} className={`flex gap-8 ${isMe ? 'flex-row-reverse' : ''} animate-in fade-in slide-in-from-bottom-8`}>
                  <img src={user?.avatar} className="w-16 h-16 rounded-[28px] border-2 border-slate-800 shadow-xl object-cover flex-shrink-0" />
                  <div className={`max-w-[70%] space-y-3 ${isMe ? 'text-right' : ''}`}>
                     <div className={`flex items-center gap-4 ${isMe ? 'flex-row-reverse' : ''}`}><span className="text-[12px] font-black text-white italic uppercase">{user?.name}</span><span className="text-[9px] text-slate-700 font-black px-3 py-1.5 rounded-xl border border-slate-800/60">{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span></div>
                     <div className={`p-8 rounded-[40px] text-sm leading-relaxed italic border backdrop-blur-3xl shadow-3xl ${isMe ? 'bg-blue-600 text-white rounded-tr-none border-blue-400' : 'bg-slate-900 text-slate-200 rounded-tl-none border-slate-800'}`}>{renderMessageContent(msg.text)}</div>
                  </div>
               </div>
             );
           })}
        </div>

        <div className="p-12 bg-slate-950 border-t border-slate-800/40">
          <div className="flex flex-wrap gap-4 mb-8">
             <button onClick={onQuickTask} className="px-6 py-4 bg-slate-900/50 border border-slate-800 rounded-2xl text-[9px] font-black uppercase text-blue-500 hover:bg-blue-600 hover:text-white transition-all flex items-center gap-3"><CheckSquare className="w-4 h-4" /> INJETAR TASK</button>
             <button onClick={onQuickEvent} className="px-6 py-4 bg-slate-900/50 border border-slate-800 rounded-2xl text-[9px] font-black uppercase text-emerald-500 hover:bg-emerald-600 hover:text-white transition-all flex items-center gap-3"><Calendar className="w-4 h-4" /> AGENDAR CALL</button>
             <button onClick={onQuickVault} className="px-6 py-4 bg-slate-900/50 border border-slate-800 rounded-2xl text-[9px] font-black uppercase text-purple-500 hover:bg-purple-600 hover:text-white transition-all flex items-center gap-3"><FileText className="w-4 h-4" /> LINK VAULT</button>
          </div>
          <div className="relative group max-w-6xl mx-auto">
             <input value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSend()} placeholder={`Transmitir comando em #${currentTargetChannel?.name || 'terminal'}... (@ para marcar)`} className="w-full bg-slate-900 border-2 border-slate-800 rounded-[48px] pl-10 pr-52 py-10 text-base text-white outline-none focus:border-blue-600/50 transition-all font-bold italic" />
             <div className="absolute right-10 top-1/2 -translate-y-1/2 flex items-center gap-8"><AtSign className="w-6 h-6 text-slate-700 hover:text-blue-500 cursor-pointer" /><button onClick={handleSend} className="bg-blue-600 p-8 rounded-3xl text-white shadow-3xl hover:scale-110 active:scale-95 transition-all border-b-4 border-blue-800"><Send className="w-6 h-6" /></button></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternalChat;
