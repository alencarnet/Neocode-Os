
import React, { useState, useEffect, useMemo } from 'react';
import { Task, ActivityLog, CalendarEvent, User, Client } from '../types';
import { geminiService } from '../services/geminiService';
import { 
  Sparkles as SparklesIcon, Clock as ClockIcon, 
  TrendingUp as TrendingUpIcon, Volume2 as Volume2Icon, 
  Loader2 as Loader2Icon, BookOpen as BookOpenIcon, 
  FileCode as FileCodeIcon, Users as UsersIcon, Zap as ZapIcon, 
  ArrowRight as ArrowRightIcon, DollarSign as DollarSignIcon, 
  LayoutGrid as LayoutGridIcon, CheckCircle2 as CheckCircleIcon,
  AlertTriangle as AlertIcon, Target as TargetIcon,
  Trophy as TrophyIcon, Activity as ActivityIcon,
  Video as VideoIcon, BarChart3, PieChart as PieIcon
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface DashboardProps {
  tasks: Task[];
  logs: ActivityLog[];
  events: CalendarEvent[];
  clients: Client[];
  welcomeMessage: string;
  currentUser: User;
  onNavigate: (tab: string) => void;
  users: User[];
}

const Dashboard: React.FC<DashboardProps> = ({ tasks, logs, events, clients, welcomeMessage, currentUser, onNavigate, users }) => {
  const [aiSummary, setAiSummary] = useState<string>('Sincronizando matriz de dados...');
  const [isSpeaking, setIsSpeaking] = useState(false);
  
  const stats = useMemo(() => {
    const total = tasks.length;
    const active = tasks.filter(t => t.status !== 'DONE').length;
    const done = tasks.filter(t => t.status === 'DONE').length;
    const highPriority = tasks.filter(t => t.priority === 'HIGH' && t.status !== 'DONE').length;
    const efficiency = total > 0 ? Math.round((done / total) * 100) : 0;
    return { total, active, done, highPriority, efficiency };
  }, [tasks]);

  const userRanking = useMemo(() => {
    return users.map(user => {
      const completed = tasks.filter(t => t.assigneeId === user.id && t.status === 'DONE').length;
      const total = tasks.filter(t => t.assigneeId === user.id).length;
      const productivity = total > 0 ? Math.round((completed / total) * 100) : 0;
      return { ...user, completed, productivity };
    }).sort((a, b) => b.completed - a.completed);
  }, [tasks, users]);

  useEffect(() => {
    const fetchSummary = async () => {
      const summary = await geminiService.summarizeOperationStatus(tasks, logs);
      setAiSummary(summary);
    };
    fetchSummary();
  }, [tasks, logs]);

  const handleHearBriefing = async () => {
    if (isSpeaking) return;
    setIsSpeaking(true);
    await geminiService.generateSpeech(aiSummary);
    const duration = Math.max(3000, aiSummary.length * 60);
    setTimeout(() => setIsSpeaking(false), duration);
  };

  const nextEvent = useMemo(() => {
    return events
      .filter(e => new Date(e.start) > new Date())
      .sort((a, b) => new Date(a.start).getTime() - new Date(b.start).getTime())[0];
  }, [events]);

  const totalRevenue = clients.reduce((sum, c) => sum + (c.projectValue || 0), 0);

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-16">
      <div className="bg-slate-900 border border-slate-800 p-10 lg:p-12 rounded-[56px] shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="flex-1 space-y-6">
            <h2 className="text-4xl lg:text-5xl font-black text-white italic tracking-tighter uppercase leading-none">{welcomeMessage}</h2>
            <div className="bg-slate-950/60 backdrop-blur-3xl p-8 rounded-[40px] border border-blue-500/20 shadow-xl flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 text-lg font-medium text-blue-100 italic">"{aiSummary}"</div>
              <button onClick={handleHearBriefing} disabled={isSpeaking} className="whitespace-nowrap bg-blue-600 text-white hover:bg-blue-500 px-8 py-5 rounded-3xl transition-all flex items-center gap-3 font-black text-[11px] uppercase tracking-widest shadow-xl disabled:opacity-50 active:scale-95">{isSpeaking ? <Loader2Icon className="w-4 h-4 animate-spin" /> : <Volume2Icon className="w-4 h-4" />}<span>Ouvir Jarvis</span></button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 w-full lg:w-auto">
            <div className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 shadow-xl text-center flex flex-col justify-center">
              <DollarSignIcon className="w-5 h-5 text-emerald-500 mx-auto mb-3" />
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Receita OS</p>
              <p className="text-2xl font-black text-white italic tracking-tighter">R$ {(totalRevenue/1000).toFixed(0)}k</p>
            </div>
            <div className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 shadow-xl text-center flex flex-col justify-center">
              <ActivityIcon className="w-5 h-5 text-blue-500 mx-auto mb-3" />
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Status OS</p>
              <p className="text-2xl font-black text-emerald-500 italic tracking-tighter uppercase">Online</p>
            </div>
            <div className="col-span-2 lg:col-span-1 bg-slate-950 p-6 rounded-[32px] border border-blue-500/30 shadow-xl text-center flex flex-col justify-center animate-pulse hover:animate-none transition-all">
              <VideoIcon className="w-5 h-5 text-blue-400 mx-auto mb-3" />
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1 italic">Próxima Call</p>
              <p className="text-lg font-black text-white italic tracking-tighter leading-tight truncate">{nextEvent ? nextEvent.title : 'Stand-by OS'}</p>
              {nextEvent && <p className="text-[10px] font-black text-blue-400 mt-1">{new Date(nextEvent.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Demandas Totais', val: stats.total, icon: TargetIcon, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Tasks Ativas', val: stats.active, icon: ZapIcon, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
          { label: 'Eficiência OS', val: `${stats.efficiency}%`, icon: BarChart3, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
          { label: 'Críticos', val: stats.highPriority, icon: AlertIcon, color: 'text-red-500', bg: 'bg-red-500/10' },
        ].map((kpi, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] shadow-xl group hover:border-slate-700 transition-all">
            <div className={`w-12 h-12 rounded-2xl ${kpi.bg} ${kpi.color} flex items-center justify-center mb-6 shadow-inner`}><kpi.icon className="w-6 h-6" /></div>
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">{kpi.label}</p>
            <p className="text-5xl font-black text-white italic tracking-tighter">{kpi.val}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="bg-slate-900 border border-slate-800 p-10 rounded-[56px] shadow-2xl">
            <div className="flex items-center justify-between mb-10 px-2"><h3 className="text-xl font-black text-white italic uppercase tracking-[0.3em] flex items-center gap-4"><TrendingUpIcon className="w-6 h-6 text-blue-500" /> Saúde do Fluxo OS</h3></div>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={[{ name: 'BACKLOG', count: tasks.filter(t => t.status === 'TODO').length }, { name: 'EXECUÇÃO', count: tasks.filter(t => t.status === 'IN_PROGRESS').length }, { name: 'REVISÃO', count: tasks.filter(t => t.status === 'REVIEW').length || 0 }, { name: 'ENTREGUE', count: tasks.filter(t => t.status === 'DONE').length }]}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                  <XAxis dataKey="name" stroke="#64748b" axisLine={false} tickLine={false} style={{ fontSize: '9px', fontWeights: '900' }} />
                  <YAxis stroke="#64748b" axisLine={false} tickLine={false} style={{ fontSize: '10px' }} />
                  <Tooltip cursor={{ fill: 'transparent' }} contentStyle={{ backgroundColor: '#020617', border: '1px solid #1e293b', borderRadius: '16px' }} />
                  <Bar dataKey="count" radius={[10, 10, 0, 0]} barSize={40}><Cell fill="#3b82f6" /><Cell fill="#8b5cf6" /><Cell fill="#f59e0b" /><Cell fill="#10b981" /></Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-10 rounded-[56px] shadow-2xl">
            <div className="flex items-center justify-between mb-8 px-2"><h3 className="text-xl font-black text-white italic uppercase tracking-[0.3em] flex items-center gap-4"><TrophyIcon className="w-6 h-6 text-yellow-500" /> Ranking de Colaboradores OS</h3><p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Base: Atividades Auditadas</p></div>
            <div className="space-y-6">
              {userRanking.map((user, index) => (
                <div key={user.id} className="bg-slate-950 p-6 rounded-[32px] border border-slate-800 flex items-center gap-8 group hover:border-blue-500/30 transition-all">
                  <div className="flex-shrink-0 relative"><img src={user.avatar} className="w-16 h-16 rounded-2xl border-2 border-slate-800 object-cover shadow-xl" /><div className="absolute -top-3 -left-3 w-8 h-8 bg-slate-900 border border-slate-800 rounded-full flex items-center justify-center font-black text-xs text-white italic">#{index + 1}</div></div>
                  <div className="flex-1 min-w-0"><div className="flex justify-between items-center mb-3"><p className="text-sm font-black text-white uppercase italic tracking-tighter group-hover:text-blue-400 transition-colors">{user.fullName}</p><span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{user.completed} ENTREGAS</span></div><div className="w-full bg-slate-900 h-2.5 rounded-full border border-slate-800 overflow-hidden"><div className="h-full bg-blue-600 shadow-[0_0_10px_blue]" style={{ width: `${user.productivity}%` }}></div></div></div>
                  <div className="text-right"><p className="text-xl font-black text-white italic">{user.productivity}%</p><p className="text-[8px] font-black text-slate-600 uppercase tracking-widest italic">Score Eficiência</p></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-[48px] shadow-2xl">
             <div className="flex items-center justify-between mb-8 px-2"><h3 className="text-lg font-black text-white italic uppercase tracking-widest flex items-center gap-3"><ClockIcon className="w-5 h-5 text-purple-500" /> Agenda NEOCODE OS</h3><button onClick={() => onNavigate('calendar')} className="text-slate-700 hover:text-blue-500"><ArrowRightIcon className="w-4 h-4" /></button></div>
             <div className="space-y-4">
                {events.filter(e => new Date(e.start) > new Date()).slice(0, 4).map(event => (
                  <div key={event.id} onClick={() => onNavigate('calendar')} className="bg-slate-950 p-5 rounded-[28px] border border-slate-800 hover:border-purple-500/30 transition-all cursor-pointer group">
                    <div className="flex justify-between items-start mb-2"><p className="text-[9px] font-black text-purple-500 uppercase tracking-widest">{new Date(event.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p><div className={`w-1.5 h-1.5 rounded-full ${event.status === 'ACCEPTED' ? 'bg-emerald-500' : 'bg-yellow-500 animate-pulse'}`}></div></div>
                    <h4 className="text-xs font-black text-white uppercase italic tracking-tight line-clamp-1 group-hover:text-purple-400">{event.title}</h4>
                  </div>
                ))}
             </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-8 rounded-[48px] shadow-2xl">
             <div className="flex items-center justify-between mb-8 px-2"><h3 className="text-lg font-black text-white italic uppercase tracking-widest flex items-center gap-3"><PieIcon className="w-5 h-5 text-blue-500" /> Métricas OS</h3></div>
             <div className="space-y-6">
                <div className="flex justify-between items-center"><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">Tempo Médio Conclusão</p><p className="text-sm font-black text-white italic">4.2 Dias</p></div>
                <div className="flex justify-between items-center"><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">Taxa de Subtasks</p><p className="text-sm font-black text-emerald-500 italic">92.4%</p></div>
                <div className="flex justify-between items-center"><p className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">NPS Parceiros</p><p className="text-sm font-black text-blue-500 italic">9.8</p></div>
             </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 p-8 rounded-[48px] shadow-2xl">
             <div className="flex items-center justify-between mb-8 px-2"><h3 className="text-lg font-black text-white italic uppercase tracking-widest flex items-center gap-3"><ActivityIcon className="w-5 h-5 text-emerald-500" /> Fluxo de Logs OS</h3></div>
             <div className="space-y-5 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {logs.slice(0, 8).map((log, i) => {
                  const user = users.find(u => u.id === log.userId);
                  return (
                    <div key={log.id} className="flex gap-4 group animate-in slide-in-from-right-2">
                       <img src={user?.avatar} className="w-8 h-8 rounded-lg border border-slate-800 flex-shrink-0" />
                       <div className="min-w-0">
                          <p className="text-[9px] text-slate-300 leading-tight italic">
                            <span className="font-black text-blue-500 uppercase mr-1">{user?.name}:</span>
                            {log.action}
                          </p>
                       </div>
                    </div>
                  );
                })}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
