
import React, { useState, useEffect, useCallback } from 'react';
import { User, Task, ActivityLog, CalendarEvent, AppNotification, ChatMessage, ChatChannel, Client, Comment, Pipeline, Theme, KanbanColumn, TaskType } from './types';
import { SOCIOS, INITIAL_TASKS, INITIAL_EVENTS, INITIAL_COLUMNS, INITIAL_CLIENTS, INITIAL_PIPELINES } from './constants';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import KanbanBoard from './components/KanbanBoard';
import CalendarView from './components/CalendarView';
import LogsView from './components/LogsView';
import ClientsView from './components/ClientsView';
import SettingsView from './components/SettingsView';
import InternalChat from './components/InternalChat';
import TaskModal from './components/TaskModal';
import TaskDetailModal from './components/TaskDetailModal';
import TasksView from './components/TasksView';
import AssetVault from './components/AssetVault';
import TriggerProtocol from './components/TriggerProtocol';
import AIAssistant from './components/AIAssistant';
import NeoCodeWiki from './components/NeoCodeWiki';
import { Code2, ArrowRight, ShieldCheck, Cpu, Bell, Zap, X, Terminal, CheckCircle2, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSyncing, setIsSyncing] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [theme, setTheme] = useState<Theme>('dark');
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [modalDefaultType, setModalDefaultType] = useState<TaskType>('INTERNAL');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [toast, setToast] = useState<{title: string, msg: string} | null>(null);
  const [welcomeMessage, setWelcomeMessage] = useState('');
  const [bootStep, setBootStep] = useState(0);

  // --- DATABASE ENGINE (LOCAL STORAGE SYNC) ---
  const [systemUsers, setSystemUsers] = useState<User[]>(() => {
    const saved = localStorage.getItem('neocode_users');
    return saved ? JSON.parse(saved) : SOCIOS;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('neocode_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    const saved = localStorage.getItem('neocode_notifications');
    return saved ? JSON.parse(saved) : [];
  });

  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(() => {
    const saved = localStorage.getItem('neocode_chat');
    return saved ? JSON.parse(saved) : [];
  });

  const [events, setEvents] = useState<CalendarEvent[]>(() => {
    const saved = localStorage.getItem('neocode_events');
    return saved ? JSON.parse(saved) : INITIAL_EVENTS;
  });

  const [logs, setLogs] = useState<ActivityLog[]>(() => {
    const saved = localStorage.getItem('neocode_logs');
    return saved ? JSON.parse(saved) : [];
  });

  // Sync state with LocalStorage
  useEffect(() => { localStorage.setItem('neocode_users', JSON.stringify(systemUsers)); }, [systemUsers]);
  useEffect(() => { localStorage.setItem('neocode_tasks', JSON.stringify(tasks)); }, [tasks]);
  useEffect(() => { localStorage.setItem('neocode_notifications', JSON.stringify(notifications)); }, [notifications]);
  useEffect(() => { localStorage.setItem('neocode_chat', JSON.stringify(chatMessages)); }, [chatMessages]);
  useEffect(() => { localStorage.setItem('neocode_events', JSON.stringify(events)); }, [events]);
  useEffect(() => { localStorage.setItem('neocode_logs', JSON.stringify(logs)); }, [logs]);

  // Global Storage Listener for Real-time Notifications across tabs
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'neocode_notifications' && e.newValue) {
        const newNotifs = JSON.parse(e.newValue);
        if (newNotifs.length > notifications.length) {
          const latest = newNotifs[0];
          if (currentUser && String(latest.userId) === String(currentUser.id)) {
            setToast({ title: latest.title, msg: latest.message });
            setTimeout(() => setToast(null), 5000);
          }
        }
        setNotifications(newNotifs);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [notifications.length, currentUser]);

  useEffect(() => {
    if (currentUser) {
      const hours = new Date().getHours();
      let g = 'BOM DIA';
      if (hours >= 12 && hours < 18) g = 'BOA TARDE';
      if (hours >= 18) g = 'BOA NOITE';
      setWelcomeMessage(`${g}, ${currentUser.name.toUpperCase()}! TERMINAL ATIVO.`);
    }
  }, [currentUser]);

  // MOTOR DE NOTIFICAÇÃO INTELIGENTE
  const addNotification = useCallback((targetUserId: string, title: string, message: string, type: AppNotification['type'], tab?: string) => {
    const isSelf = currentUser && String(targetUserId) === String(currentUser.id);
    const newN: AppNotification = { 
      id: Math.random().toString(36).substr(2, 9), 
      userId: String(targetUserId),
      title, message, read: false, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }), 
      type, actionTab: tab 
    };
    setNotifications(prev => [newN, ...prev]);
    if (!isSelf) {
      setToast({ title, msg: message });
      setTimeout(() => setToast(null), 5000);
    }
  }, [currentUser]);

  const addLog = (userId: string, action: string, type: ActivityLog['type']) => {
    const newLog: ActivityLog = { id: Math.random().toString(36).substr(2, 9), userId, action, type, timestamp: new Date().toISOString() };
    setLogs(prev => [newLog, ...prev]);
  };

  const handleLogin = (user: User) => {
    setIsSyncing(true);
    setBootStep(0);
    const interval = setInterval(() => setBootStep(s => (s < 100 ? s + 10 : 100)), 250);
    
    setTimeout(() => {
      clearInterval(interval);
      setCurrentUser(user);
      setIsSyncing(false);
      addLog(user.id, `Login realizado`, 'SYSTEM');
    }, 2800); // Carregamento mais longo para efeito visual
  };

  const handleLogout = () => {
    setIsLoggingOut(true);
    setBootStep(100);
    const interval = setInterval(() => setBootStep(s => (s > 0 ? s - 10 : 0)), 200);
    setShowNotifications(false);
    
    setTimeout(() => {
      clearInterval(interval);
      setCurrentUser(null);
      setIsLoggingOut(false);
      setActiveTab('dashboard');
    }, 2200); // Logout mais longo para efeito visual
  };

  const handleUpdateTask = (taskId: string, updates: Partial<Task>) => {
    const oldTask = tasks.find(t => t.id === taskId);
    if (!oldTask || !currentUser) return;
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, ...updates } : t));
    if (updates.status === 'DONE' && oldTask.status !== 'DONE') {
      if (String(oldTask.ownerId) !== String(currentUser.id)) {
        addNotification(oldTask.ownerId, 'Tarefa Concluída', `${currentUser.name} finalizou: ${oldTask.title}`, 'TASK', 'tasks');
      }
    } else if (updates.status && updates.status !== oldTask.status) {
      const targetId = String(currentUser.id) === String(oldTask.assigneeId) ? oldTask.ownerId : oldTask.assigneeId;
      if (String(targetId) !== String(currentUser.id)) {
        addNotification(targetId, 'Update Operacional', `Card "${oldTask.title}" movido para: ${updates.status}`, 'TASK', oldTask.type === 'OPERATIONAL' ? 'kanban' : 'tasks');
      }
    }
    addLog(currentUser.id, `Atualizou task: ${oldTask.title}`, 'TASK');
  };

  const handleAddTask = (taskData: Partial<Task>) => {
    if (!currentUser) return;
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: taskData.title || 'Sem Título',
      description: taskData.description || '',
      status: taskData.status || 'TODO',
      priority: taskData.priority || 'MEDIUM',
      assigneeId: String(taskData.assigneeId || '2'),
      ownerId: String(currentUser.id),
      dueDate: taskData.dueDate || new Date().toISOString(),
      createdAt: new Date().toISOString(),
      type: taskData.type || modalDefaultType, 
      pipelineId: taskData.pipelineId || INITIAL_PIPELINES[0].id,
      subtasks: [],
      tags: []
    };
    setTasks(prev => [newTask, ...prev]);
    if (String(newTask.assigneeId) !== String(currentUser.id)) {
      addNotification(newTask.assigneeId, 'Nova Demanda Atribuída', `${currentUser.name} enviou uma task: ${newTask.title}`, 'TASK', newTask.type === 'OPERATIONAL' ? 'kanban' : 'tasks');
    }
    addLog(currentUser.id, `Injetou nova tarefa: ${newTask.title}`, 'TASK');
    setIsTaskModalOpen(false);
  };

  const renderContent = () => {
    if (!currentUser) return null;
    switch (activeTab) {
      case 'dashboard': return <Dashboard tasks={tasks} logs={logs} events={events} clients={INITIAL_CLIENTS} welcomeMessage={welcomeMessage} currentUser={currentUser} onNavigate={setActiveTab} users={systemUsers} />;
      case 'kanban': return (
        <KanbanBoard 
          tasks={tasks} users={systemUsers} columns={INITIAL_COLUMNS} currentUser={currentUser}
          pipelines={INITIAL_PIPELINES} activePipelineId={INITIAL_PIPELINES[0].id} onPipelineChange={() => {}}
          onTaskMove={(id, s) => handleUpdateTask(id, { status: s })}
          onAddTask={() => { setModalDefaultType('OPERATIONAL'); setIsTaskModalOpen(true); }} 
          onTaskClick={setSelectedTask}
          onAddColumn={() => {}} onDeleteColumn={() => {}} onUpdateColumn={() => {}}
        />
      );
      case 'tasks': return (
        <TasksView 
          tasks={tasks} users={systemUsers} currentUser={currentUser}
          onToggleComplete={(id) => handleUpdateTask(id, { status: 'DONE' })} 
          onAddTask={() => { setModalDefaultType('INTERNAL'); setIsTaskModalOpen(true); }} 
          onTaskClick={setSelectedTask} 
        />
      );
      case 'calendar': return (
        <CalendarView 
          events={events} users={systemUsers} currentUser={currentUser}
          onAddExternalEvents={(evs) => setEvents([...events, ...evs])} 
          onAddLocalEvent={(ev) => {
            setEvents([...events, ev]);
            if (ev.assigneeId && String(ev.assigneeId) !== String(currentUser.id)) {
              addNotification(ev.assigneeId, 'Novo Agendamento', `${currentUser.name} marcou na agenda: ${ev.title}`, 'CALENDAR', 'calendar');
            }
          }} 
          onDeleteEvent={(id) => setEvents(events.filter(e => e.id !== id))} 
          onUpdateEvent={(id, updates) => {
            const old = events.find(e => e.id === id);
            setEvents(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
            if (updates.status && old?.ownerId && String(old.ownerId) !== String(currentUser.id)) {
              addNotification(old.ownerId, 'Resposta de Agenda', `${currentUser.name} respondeu ao convite: ${old.title}`, 'CALENDAR', 'calendar');
            }
          }}
        />
      );
      case 'chat': return (
        <InternalChat 
          currentUser={currentUser} users={systemUsers} messages={chatMessages} channels={[{id: 'geral', name: 'geral', isPrivate: false}]} 
          onSendMessage={(text, targetId) => {
            const newMsg: ChatMessage = { id: Math.random().toString(), userId: currentUser.id, text, timestamp: new Date().toISOString(), targetId };
            setChatMessages(prev => [...prev, newMsg]);
            const target = systemUsers.find(u => u.id === targetId);
            if (target && String(target.id) !== String(currentUser.id)) {
              addNotification(target.id, 'Mensagem Privada', `${currentUser.name} enviou uma DM`, 'CHAT', 'chat');
            }
          }} 
          onAddChannel={() => {}}
          onQuickTask={() => setIsTaskModalOpen(true)}
          onQuickEvent={() => setActiveTab('calendar')}
          onQuickVault={() => setActiveTab('vault')}
        />
      );
      case 'vault': return <AssetVault />;
      case 'wiki': return <NeoCodeWiki />;
      case 'logs': return <LogsView logs={logs} users={systemUsers} />;
      case 'settings': return <SettingsView currentUser={currentUser} users={systemUsers} onUpdateUser={(u) => { const newU = {...currentUser, ...u}; setCurrentUser(newU); setSystemUsers(prev => prev.map(usr => usr.id === newU.id ? newU : usr)); }} onAddUser={(u) => setSystemUsers([...systemUsers, u])} />;
      default: return <Dashboard tasks={tasks} logs={logs} events={events} clients={INITIAL_CLIENTS} welcomeMessage={welcomeMessage} currentUser={currentUser} onNavigate={setActiveTab} users={systemUsers} />;
    }
  };

  if (isSyncing || isLoggingOut) {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-8 animate-in fade-in duration-700">
        <div className="relative mb-12">
          <div className="absolute -inset-16 bg-blue-600/30 rounded-full blur-[120px] animate-pulse"></div>
          <div className="relative bg-slate-900 p-8 rounded-[40px] border-2 border-blue-500/30 shadow-[0_0_50px_rgba(37,99,235,0.3)]">
             {isLoggingOut ? <PowerOff className="w-20 h-20 text-red-500 animate-pulse" /> : <Cpu className="w-20 h-20 text-blue-500 animate-spin" />}
          </div>
        </div>
        
        <div className="text-center space-y-6 max-w-sm w-full">
           <h2 className="text-2xl font-black text-white italic uppercase tracking-[0.4em] animate-pulse">
             {isLoggingOut ? 'Finalizando Sessão...' : 'Iniciando Matriz...'}
           </h2>
           <div className="w-full bg-slate-900 h-2.5 rounded-full border border-slate-800 overflow-hidden p-0.5">
              <div 
                className={`h-full rounded-full transition-all duration-300 ${isLoggingOut ? 'bg-red-500 shadow-[0_0_15px_red]' : 'bg-blue-600 shadow-[0_0_15px_blue]'}`} 
                style={{ width: `${bootStep}%` }}
              ></div>
           </div>
           <p className="text-[10px] text-slate-600 font-black uppercase tracking-[0.6em] italic">
             {bootStep}% Processado
           </p>
           <div className="flex gap-2 justify-center opacity-30">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
           </div>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center animate-in zoom-in-95 duration-1000">
          <div className="inline-flex p-12 bg-blue-600 rounded-[56px] mb-12 shadow-[0_0_60px_rgba(37,99,235,0.5)] border-b-8 border-blue-800 animate-bounce cursor-pointer group">
            <Code2 className="text-white w-20 h-20 group-hover:scale-110 transition-transform" />
          </div>
          <h1 className="text-6xl font-black text-white italic tracking-tighter mb-4 uppercase leading-none">NeoCode OS</h1>
          <p className="text-slate-400 font-black uppercase tracking-[0.2em] mb-14 text-[13px] italic opacity-80">Bem vindo ao nosso sistema interno.</p>
          
          <div className="bg-slate-900/60 backdrop-blur-3xl border border-slate-800 p-12 rounded-[72px] space-y-5 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 to-transparent"></div>
            <p className="text-[10px] text-blue-500 font-black uppercase tracking-[0.4em] mb-8">Selecione seu Terminal de Acesso</p>
            {systemUsers.map((socio) => (
              <button 
                key={socio.id} 
                onClick={() => handleLogin(socio)} 
                className="w-full flex items-center gap-6 p-7 bg-slate-950 border border-slate-800 hover:border-blue-500 transition-all rounded-[40px] group active:scale-[0.96] shadow-xl"
              >
                <div className="relative">
                  <img src={socio.avatar} className="w-16 h-16 rounded-3xl border-2 border-slate-700 object-cover shadow-2xl group-hover:scale-105 transition-transform" />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-slate-950"></div>
                </div>
                <div className="flex-1 text-left min-w-0">
                  <p className="text-white font-black text-2xl italic uppercase group-hover:text-blue-400 transition-colors truncate">{socio.name}</p>
                  <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest truncate">{socio.position}</p>
                </div>
                <ArrowRight className="w-6 h-6 text-slate-800 group-hover:text-blue-500 group-hover:translate-x-2 transition-all" />
              </button>
            ))}
          </div>
          <div className="mt-16 text-slate-800 text-[10px] font-black uppercase tracking-[0.6em] animate-pulse">Kernel 5.12.0 • Secured Auth Protocol</div>
        </div>
      </div>
    );
  }

  return (
    <Layout 
      activeTab={activeTab} setActiveTab={setActiveTab} currentUser={currentUser} onLogout={handleLogout}
      notifications={notifications} showNotifications={showNotifications} setShowNotifications={setShowNotifications}
      onNotificationClick={(n) => {
        setNotifications(notifications.map(item => item.id === n.id ? {...item, read: true} : item));
        if (n.actionTab) setActiveTab(n.actionTab);
        setShowNotifications(false);
      }} 
      onDeleteNotification={(id) => setNotifications(prev => prev.filter(n => n.id !== id))}
      onClearAllNotifications={() => setNotifications(prev => prev.filter(n => String(n.userId) !== String(currentUser.id)))}
      theme={theme} toggleTheme={() => setTheme(prev => prev === 'dark' ? 'light' : 'dark')} onClientPortalLink={() => {}}
    >
      {renderContent()}
      
      {toast && (
        <div className="fixed bottom-12 left-12 z-[250] animate-in slide-in-from-left-20 duration-500">
           <div className="bg-slate-900 border border-blue-500/50 p-7 rounded-[48px] shadow-[0_30px_70px_rgba(37,99,235,0.4)] flex items-center gap-7 max-w-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <div className="p-5 bg-blue-600 rounded-[28px] animate-bounce shadow-2xl"><Bell className="text-white w-7 h-7" /></div>
              <div className="flex-1 min-w-0 relative z-10">
                 <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">Transmissão Recebida</p>
                 <p className="text-white font-black uppercase text-base italic truncate">{toast.title}</p>
                 <p className="text-slate-500 text-[12px] italic truncate">{toast.msg}</p>
              </div>
              <button onClick={() => setToast(null)} className="p-2 text-slate-700 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
           </div>
        </div>
      )}

      {currentUser && (
        <>
          <TaskModal isOpen={isTaskModalOpen} onClose={() => setIsTaskModalOpen(false)} onSave={handleAddTask} users={systemUsers} currentUser={currentUser} defaultType={modalDefaultType} />
          {selectedTask && (
            <TaskDetailModal 
              task={selectedTask} isOpen={!!selectedTask} onClose={() => setSelectedTask(null)} onUpdate={handleUpdateTask} 
              onAddComment={(tid, txt) => {
                const newC: Comment = { id: Math.random().toString(), userId: currentUser.id, text: txt, timestamp: new Date().toISOString() };
                const updatedTasks = tasks.map(t => t.id === tid ? { ...t, comments: [...(t.comments || []), newC] } : t);
                setTasks(updatedTasks);
                const task = updatedTasks.find(it => it.id === tid);
                if (task) {
                   const target = String(currentUser.id) === String(task.assigneeId) ? task.ownerId : task.assigneeId;
                   if (String(target) !== String(currentUser.id)) {
                      addNotification(target, 'Novo Feedback em Task', `${currentUser.name} comentou: ${task.title}`, 'TASK', task.type === 'OPERATIONAL' ? 'kanban' : 'tasks');
                   }
                }
              }} 
              users={systemUsers} currentUser={currentUser} 
            />
          )}
          <AIAssistant 
            tasks={tasks} logs={logs} events={events} clients={INITIAL_CLIENTS} users={systemUsers} currentUser={currentUser} 
            onExecuteCommand={(name, args) => name === 'createTask' && handleAddTask(args)} 
          />
        </>
      )}
    </div>
  );
};

// Extensão necessária para o ícone de logout/poweroff
const PowerOff: React.FC<any> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
    <line x1="12" y1="2" x2="12" y2="12" />
  </svg>
);

export default App;
