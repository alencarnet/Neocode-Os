
import React, { useState } from 'react';
import { User, AppNotification, Theme } from '../types';
import { 
  LayoutDashboard, Kanban, Calendar, History, LogOut, Code2, 
  Briefcase, MessageSquare, Settings, Bell, X, Menu, 
  CheckSquare, Target, FileCode, Zap, BookOpen, 
  Sun, Moon, ExternalLink, Archive, ShieldCheck, Trash2
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: User | null;
  onLogout: () => void;
  notifications: AppNotification[];
  showNotifications: boolean;
  setShowNotifications: (show: boolean) => void;
  onNotificationClick: (notification: AppNotification) => void;
  onDeleteNotification?: (id: string) => void;
  onClearAllNotifications?: () => void;
  theme: Theme;
  toggleTheme: () => void;
  onClientPortalLink: () => void;
}

const Layout: React.FC<LayoutProps> = ({ 
  children, activeTab, setActiveTab, currentUser, onLogout, 
  notifications, showNotifications, setShowNotifications,
  onNotificationClick, onDeleteNotification, onClearAllNotifications,
  theme, toggleTheme, onClientPortalLink
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!currentUser) return <div className="min-h-screen bg-[#020617]">{children}</div>;

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'kanban', label: 'Operação (funis)', icon: Kanban },
    { id: 'tasks', label: 'Tarefas', icon: CheckSquare },
    { id: 'calendar', label: 'Agenda', icon: Calendar },
    { id: 'chat', label: 'Chat Interno', icon: MessageSquare },
    { id: 'clients', label: 'Clientes', icon: Briefcase },
    { id: 'vault', label: 'Asset Vault', icon: FileCode },
    { id: 'wiki', label: 'Wiki / POPs', icon: BookOpen },
    { id: 'logs', label: 'Logs', icon: History },
    { id: 'settings', label: 'Config', icon: Settings },
  ];

  // FILTRO INTELIGENTE: Só mostra notificações destinadas ao usuário logado
  const myNotifications = notifications.filter(n => String(n.userId) === String(currentUser.id));
  const unreadNotifications = myNotifications.filter(n => !n.read);
  const readNotifications = myNotifications.filter(n => n.read);
  const unreadCount = unreadNotifications.length;

  return (
    <div className={`flex h-screen overflow-hidden relative font-['Inter'] ${theme === 'light' ? 'light-mode' : ''}`}>
      {theme === 'dark' && (
        <div className="fixed inset-0 pointer-events-none z-[100] opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-slate-900/80 backdrop-blur-xl border-r border-slate-800/50 transition-transform duration-500 lg:relative lg:translate-x-0 ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-3 rounded-2xl shadow-2xl border border-blue-400/30"><Code2 className="text-white w-6 h-6" /></div>
              <div>
                <h1 className="text-xl font-black tracking-tighter text-white italic leading-none uppercase">NEOCODE OS</h1>
                <p className={`text-[7px] font-black uppercase tracking-[0.5em] mt-1.5 opacity-70 ${theme === 'light' ? 'text-blue-700' : 'text-blue-500'}`}>SISTEMA OPERACIONAL</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 px-4 py-4 overflow-y-auto custom-scrollbar space-y-1">
            {menuItems.map((item) => (
              <button key={item.id} onClick={() => { setActiveTab(item.id); setIsMobileMenuOpen(false); }} className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all group relative border ${activeTab === item.id ? theme === 'light' ? 'bg-blue-600 text-white border-blue-600 shadow-xl shadow-blue-500/10' : 'bg-blue-600/10 text-blue-400 border-blue-500/20 shadow-lg' : theme === 'light' ? 'hover:bg-slate-100 text-slate-600 border-transparent' : 'hover:bg-slate-800/40 text-slate-500 border-transparent'}`}>
                {activeTab === item.id && theme === 'dark' && <div className="absolute left-0 w-1 h-6 bg-blue-500 rounded-r-full"></div>}
                <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${activeTab === item.id ? theme === 'light' ? 'text-white' : 'text-blue-400' : theme === 'light' ? 'text-slate-400' : 'text-slate-600 group-hover:text-slate-400'}`} />
                <span className="font-black text-[10px] uppercase tracking-[0.2em]">{item.label}</span>
              </button>
            ))}
          </nav>

          <div className={`p-6 border-t border-slate-800/50 backdrop-blur-md ${theme === 'light' ? 'bg-slate-50/80' : 'bg-slate-950/40'}`}>
            <button onClick={onClientPortalLink} className={`w-full flex items-center justify-between gap-3 px-5 py-4 mb-4 text-[9px] font-black uppercase tracking-[0.2em] rounded-2xl border transition-all ${theme === 'light' ? 'text-emerald-700 bg-emerald-50 border-emerald-200 hover:bg-emerald-100' : 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20 hover:bg-emerald-500/20'}`}>Portal Externo <ExternalLink className="w-4 h-4" /></button>
            <div className="flex items-center gap-4 mb-6 p-1 group cursor-pointer" onClick={() => setActiveTab('settings')}>
              <img src={currentUser.avatar} className="w-12 h-12 rounded-[20px] border-2 border-slate-800 object-cover shadow-2xl" />
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-black text-white truncate uppercase tracking-tighter">{currentUser.fullName}</p>
                <p className="text-[8px] text-slate-500 font-black uppercase truncate mt-0.5 tracking-widest">{currentUser.position}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={toggleTheme} className={`flex-1 p-4 rounded-2xl border transition-all flex items-center justify-center ${theme === 'light' ? 'bg-white border-slate-200 text-slate-400 hover:text-blue-600' : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-blue-400'}`}>{theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}</button>
              <button onClick={onLogout} className={`flex-[3] p-4 rounded-2xl font-black text-[10px] uppercase tracking-widest transition-all border ${theme === 'light' ? 'bg-red-50 text-red-600 border-red-100 hover:bg-red-100' : 'bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500/20'}`}>Logout</button>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 overflow-y-auto relative flex flex-col bg-[var(--bg-primary)]">
        <header className={`sticky top-0 z-[100] h-20 border-b flex items-center justify-between px-8 backdrop-blur-xl ${theme === 'light' ? 'bg-white/70 border-slate-200' : 'bg-slate-950/60 border-slate-800/40'}`}>
          <div className="flex items-center gap-6">
            <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 text-slate-400 hover:text-slate-900"><Menu className="w-6 h-6" /></button>
            <h2 className={`text-xs font-black uppercase tracking-[0.4em] italic flex items-center gap-3 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}>
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
              {activeTab.toUpperCase()} OS
            </h2>
          </div>
          
          <div className="flex items-center gap-6 relative">
            {/* SINO INTELIGENTE COM BADGE DINÂMICO */}
            <button 
              onClick={() => setShowNotifications(!showNotifications)} 
              className={`relative p-3 border rounded-2xl transition-all ${theme === 'light' ? 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-900' : 'bg-slate-900/50 border-slate-800 text-slate-500 hover:text-white'} ${unreadCount > 0 ? 'ring-2 ring-blue-500 animate-bounce' : ''}`}
            >
              <Bell className={`w-5 h-5 ${unreadCount > 0 ? 'text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.5)]' : ''}`} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 text-white text-[9px] font-black rounded-lg flex items-center justify-center border-2 border-slate-950 shadow-2xl animate-in zoom-in-50">{unreadCount}</span>
              )}
            </button>

            {showNotifications && (
              <div className={`absolute top-full right-0 mt-4 w-96 border rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-[200] overflow-hidden animate-in slide-in-from-top-4 duration-300 ${theme === 'light' ? 'bg-white border-slate-200' : 'bg-slate-900 border-slate-800'}`}>
                <div className={`p-6 border-b flex justify-between items-center ${theme === 'light' ? 'bg-slate-50 border-slate-100' : 'bg-slate-950/40 border-slate-800'}`}>
                  <h3 className={`text-xs font-black uppercase tracking-widest italic flex items-center gap-2 ${theme === 'light' ? 'text-slate-900' : 'text-white'}`}><ShieldCheck className="w-4 h-4 text-blue-500" /> Diretrizes para {currentUser.name.toUpperCase()}</h3>
                  <div className="flex items-center gap-2">
                    {myNotifications.length > 0 && <button onClick={onClearAllNotifications} className="text-[8px] font-black uppercase text-red-400 hover:text-red-300 transition-colors">Limpar Tudo</button>}
                    <button onClick={() => setShowNotifications(false)} className="text-slate-600 hover:text-slate-900"><X className="w-4 h-4" /></button>
                  </div>
                </div>
                
                <div className="max-h-[500px] overflow-y-auto custom-scrollbar p-2 space-y-4">
                  {unreadNotifications.length > 0 ? (
                    <div className="animate-in fade-in slide-in-from-top-2">
                      <p className="text-[9px] font-black uppercase text-blue-500 tracking-[0.3em] px-4 py-2 italic flex items-center gap-2"><Zap className="w-3 h-3" /> Transmissões Externas</p>
                      {unreadNotifications.map((n) => (
                        <div key={n.id} className={`p-5 rounded-2xl mb-1 cursor-pointer transition-all border shadow-lg group relative ${theme === 'light' ? 'bg-blue-50 border-blue-100 text-slate-900 hover:bg-blue-100' : 'bg-blue-600/5 border-blue-500/20 text-white hover:bg-blue-600/10'}`}>
                          <div onClick={() => onNotificationClick(n)}>
                            <div className="flex items-center gap-3 mb-1">
                              <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_5px_rgba(59,130,246,1)]"></div>
                              <p className="text-[10px] font-black uppercase tracking-widest group-hover:text-blue-400">{n.title}</p>
                            </div>
                            <p className="text-[11px] font-medium italic leading-relaxed mb-2 opacity-90 pr-6">{n.message}</p>
                            <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">{n.time}</p>
                          </div>
                          <button onClick={(e) => { e.stopPropagation(); onDeleteNotification?.(n.id); }} className="absolute top-4 right-4 text-slate-400 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="py-10 text-center opacity-30"><p className="text-[9px] font-black uppercase tracking-widest">Sem alertas na fila</p></div>
                  )}

                  {readNotifications.length > 0 && (
                    <div className={`border-t mt-2 pt-2 ${theme === 'light' ? 'border-slate-100' : 'border-slate-800'}`}>
                      <p className="text-[9px] font-black uppercase text-slate-400 tracking-[0.3em] px-4 py-2 italic flex items-center gap-2"><Archive className="w-3 h-3" /> Protocolo de Histórico</p>
                      {readNotifications.map((n) => (
                        <div key={n.id} className={`p-4 rounded-2xl mb-1 transition-all border border-transparent opacity-60 group relative ${theme === 'light' ? 'bg-slate-50 text-slate-600' : 'bg-slate-950/40 text-slate-500 hover:bg-slate-900/60'}`}>
                          <div onClick={() => onNotificationClick(n)} className="cursor-pointer">
                            <div className="flex items-center gap-2 mb-1"><div className="w-1 h-1 rounded-full bg-slate-700"></div><p className="text-[9px] font-black uppercase tracking-widest">{n.title}</p></div>
                            <p className="text-[10px] italic leading-tight mb-2 line-clamp-2 pr-6">{n.message}</p>
                            <p className="text-[7px] font-black uppercase tracking-widest">{n.time}</p>
                          </div>
                          <button onClick={(e) => { e.stopPropagation(); onDeleteNotification?.(n.id); }} className="absolute top-3 right-3 text-slate-700 hover:text-red-500 p-1 opacity-0 group-hover:opacity-100 transition-opacity"><Trash2 className="w-3.5 h-3" /></button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </header>

        <div className="flex-1 p-6 lg:p-12 relative overflow-x-hidden">{children}</div>
      </main>
    </div>
  );
};

export default Layout;
