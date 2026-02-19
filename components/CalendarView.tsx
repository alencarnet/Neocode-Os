
import React, { useState } from 'react';
import { CalendarEvent, User, EventStatus } from '../types';
import { 
  Calendar as CalendarIcon, RefreshCw, X, MapPin, Clock, Plus, Trash2, 
  Users, FileText, ChevronRight, Zap, UserCheck, ShieldCheck, 
  ShieldQuestion, Check, XCircle, Edit3, Save 
} from 'lucide-react';

interface CalendarViewProps {
  events: CalendarEvent[];
  users: User[];
  onAddExternalEvents: (events: CalendarEvent[]) => void;
  onAddLocalEvent?: (event: CalendarEvent) => void;
  onDeleteEvent?: (id: string) => void;
  onUpdateEvent?: (id: string, updates: Partial<CalendarEvent>) => void;
  currentUser: User;
}

const CalendarView: React.FC<CalendarViewProps> = ({ 
  events, users, onAddExternalEvents, onAddLocalEvent, onDeleteEvent, onUpdateEvent, currentUser 
}) => {
  const [isSyncing, setIsSyncing] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  
  const [editForm, setEditForm] = useState<Partial<CalendarEvent>>({});

  const [newEvent, setNewEvent] = useState({ 
    title: '', 
    description: '', 
    location: '', 
    start: '', 
    end: '', 
    assigneeId: users[0]?.id || '',
    ownerId: users[0]?.id || '',
    status: 'PENDING' as EventStatus
  });

  const handleConfirmAuth = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setIsConnected(true);
      const mockGoogleEvents: CalendarEvent[] = [
        { id: 'g1', title: '[Google] Alinhamento Operacional OS', start: new Date(Date.now() + 172800000).toISOString(), end: new Date(Date.now() + 176400000).toISOString(), location: 'Google Meet', description: 'Revisão técnica trimestral.' },
      ];
      onAddExternalEvents(mockGoogleEvents);
    }, 1500);
  };

  const handleCreateEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (onAddLocalEvent && newEvent.title && newEvent.start) {
      onAddLocalEvent({
        id: Math.random().toString(36).substr(2, 9),
        ...newEvent,
        end: newEvent.end || new Date(new Date(newEvent.start).getTime() + 3600000).toISOString()
      });
      setShowAddModal(false);
      setNewEvent({ title: '', description: '', location: '', start: '', end: '', assigneeId: users[0]?.id || '', ownerId: users[0]?.id || '', status: 'PENDING' });
    }
  };

  const handleUpdate = () => {
    if (selectedEvent && onUpdateEvent) {
      onUpdateEvent(selectedEvent.id, editForm);
      setSelectedEvent({ ...selectedEvent, ...editForm });
      setIsEditing(false);
    }
  };

  const handleAcceptDecline = (id: string, status: EventStatus) => {
    if (onUpdateEvent) {
      onUpdateEvent(id, { status });
      if (selectedEvent?.id === id) {
        setSelectedEvent({ ...selectedEvent, status });
      }
    }
  };

  const getUser = (id?: string) => users.find(u => u.id === id);

  return (
    <div className="space-y-12 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none mb-3">Linha do Tempo OS</h2>
          <p className="text-slate-500 text-[11px] font-black uppercase tracking-[0.5em] px-1 flex items-center gap-3">
            <Zap className="w-4 h-4 text-blue-500" /> Sincronização Temporal NeoCode
          </p>
        </div>
        <div className="flex gap-4">
           <button 
             type="button"
             onClick={() => setShowAddModal(true)} 
             className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-5 rounded-[32px] font-black text-[11px] uppercase tracking-widest shadow-2xl transition-all active:scale-95 border-b-4 border-blue-800 flex items-center gap-3"
           >
             <Plus className="w-5 h-5" /> Injetar Evento
           </button>
           <button onClick={handleConfirmAuth} disabled={isSyncing} className={`px-10 py-5 rounded-[32px] font-black text-[11px] uppercase tracking-widest shadow-2xl transition-all border-b-4 flex items-center gap-3 ${isConnected ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 border-b-emerald-800' : 'bg-white text-slate-950 hover:bg-slate-100 border-b-slate-400'}`}>
              {isSyncing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <CalendarIcon className="w-5 h-5" />}
              {isConnected ? 'Sincronizado' : 'Google Agenda'}
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 bg-slate-900 border border-slate-800 rounded-[64px] overflow-hidden shadow-2xl">
           <div className="grid grid-cols-7 border-b border-slate-800 bg-slate-950/40 p-8">
             {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
               <div key={day} className="text-center text-[10px] font-black text-slate-600 uppercase tracking-[0.4em] italic">{day}</div>
             ))}
           </div>
           <div className="grid grid-cols-7 h-[650px] overflow-y-auto bg-slate-900/40 custom-scrollbar">
              {Array.from({ length: 35 }).map((_, i) => {
                const dayNum = (i % 31) + 1;
                const isToday = dayNum === new Date().getDate() && i < 31;
                const dayEvents = events.filter(e => new Date(e.start).getDate() === dayNum);
                return (
                  <div key={i} className={`border-r border-b border-slate-800/40 p-5 min-h-[140px] hover:bg-slate-800/40 transition-colors`}>
                    <div className="mb-4">
                      <span className={`text-[12px] font-black ${isToday ? 'bg-blue-600 text-white w-8 h-8 flex items-center justify-center rounded-2xl shadow-xl' : 'text-slate-700'}`}>{dayNum}</span>
                    </div>
                    <div className="space-y-2">
                       {dayEvents.map(ev => {
                         const assignee = getUser(ev.assigneeId);
                         return (
                           <div key={ev.id} onClick={() => { setSelectedEvent(ev); setEditForm(ev); setIsEditing(false); }} className={`p-3 rounded-2xl border-l-4 text-[9px] font-black uppercase italic truncate cursor-pointer transition-all hover:scale-105 flex items-center justify-between ${ev.status === 'ACCEPTED' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500' : 'bg-blue-600/5 text-blue-400 border-blue-600'}`}>
                             <span className="truncate">{ev.title}</span>
                             {assignee && <img src={assignee.avatar} className="w-4 h-4 rounded-md border border-slate-800 ml-1" alt={assignee.name} />}
                           </div>
                         );
                       })}
                    </div>
                  </div>
                )
              })}
           </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <h3 className="text-xl font-black text-white italic tracking-tighter uppercase px-4 flex items-center gap-3 mb-2">
              <Clock className="w-6 h-6 text-blue-500" /> Agenda NEOCODE
           </h3>
           <div className="space-y-4">
              {events.sort((a,b) => new Date(a.start).getTime() - new Date(b.start).getTime()).slice(0, 5).map(ev => {
                const assignee = getUser(ev.assigneeId);
                const isMyEvent = ev.assigneeId === currentUser.id;
                return (
                  <div key={ev.id} onClick={() => { setSelectedEvent(ev); setEditForm(ev); setIsEditing(false); }} className={`bg-slate-900 border ${ev.status === 'PENDING' && isMyEvent ? 'border-yellow-500/50 animate-pulse' : 'border-slate-800'} p-8 rounded-[48px] hover:border-blue-500 transition-all cursor-pointer group shadow-xl`}>
                    <div className="flex justify-between items-start mb-6">
                        <div className="flex items-center gap-3">
                          <div className={`w-2.5 h-2.5 rounded-full ${ev.status === 'ACCEPTED' ? 'bg-emerald-500 shadow-[0_0_8px_emerald]' : 'bg-blue-500 shadow-[0_0_8px_blue]'}`}></div>
                          <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">{new Date(ev.start).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          {ev.status === 'PENDING' && isMyEvent && (
                            <div className="flex gap-2">
                              <button onClick={(e) => { e.stopPropagation(); handleAcceptDecline(ev.id, 'ACCEPTED'); }} className="p-2 bg-emerald-600 rounded-lg text-white hover:bg-emerald-500"><Check className="w-3.5 h-3.5" /></button>
                              <button onClick={(e) => { e.stopPropagation(); handleAcceptDecline(ev.id, 'DECLINED'); }} className="p-2 bg-red-600 rounded-lg text-white hover:bg-red-500"><XCircle className="w-3.5 h-3.5" /></button>
                            </div>
                          )}
                          {assignee && <img src={assignee.avatar} className="w-7 h-7 rounded-xl border-2 border-slate-950 shadow-md object-cover" title={`Colaborador Responsável: ${assignee.name}`} />}
                        </div>
                    </div>
                    <h4 className="text-xl font-black text-white italic uppercase leading-none mb-4 group-hover:text-blue-400">{ev.title}</h4>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest italic">{ev.location || 'Terminal OS'}</p>
                  </div>
                );
              })}
           </div>
        </div>
      </div>

      {/* Modal Novo Evento */}
      {showAddModal && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 bg-slate-950/95 backdrop-blur-xl">
           <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-[48px] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
              <div className="p-10 border-b border-slate-800 flex justify-between items-center">
                 <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">Injetar Compromisso OS</h3>
                 <button onClick={() => setShowAddModal(false)} className="p-3 bg-slate-800 rounded-2xl text-slate-500 hover:text-white transition-all"><X className="w-6 h-6" /></button>
              </div>
              <form onSubmit={handleCreateEvent} className="p-10 space-y-6">
                 <div>
                    <label className="text-[10px] font-black text-slate-500 uppercase block mb-2 tracking-widest px-1">Título do Protocolo</label>
                    <input required value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-white outline-none focus:border-blue-500 italic font-bold" placeholder="Ex: Daily de Alinhamento" />
                 </div>
                 <div className="grid grid-cols-2 gap-6">
                    <div>
                       <label className="text-[10px] font-black text-slate-500 uppercase block mb-2 tracking-widest px-1">Início Operacional</label>
                       <input type="datetime-local" required value={newEvent.start} onChange={e => setNewEvent({...newEvent, start: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-white outline-none font-bold" />
                    </div>
                    <div>
                       <label className="text-[10px] font-black text-slate-500 uppercase block mb-2 tracking-widest px-1">Local/Link</label>
                       <input value={newEvent.location} onChange={e => setNewEvent({...newEvent, location: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-white outline-none font-bold italic" placeholder="Meet ou Presencial" />
                    </div>
                 </div>
                 <div className="grid grid-cols-2 gap-6">
                    <div>
                       <label className="text-[10px] font-black text-slate-500 uppercase block mb-2 tracking-widest px-1 flex items-center gap-2"><UserCheck className="w-3.5 h-3.5" /> Colaborador Responsável</label>
                       <select value={newEvent.assigneeId} onChange={e => setNewEvent({...newEvent, assigneeId: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-white outline-none font-bold italic uppercase tracking-wider">
                         {users.map(u => <option key={u.id} value={u.id} className="bg-slate-900">{u.name}</option>)}
                       </select>
                    </div>
                    <div>
                       <label className="text-[10px] font-black text-slate-500 uppercase block mb-2 tracking-widest px-1 flex items-center gap-2"><ShieldQuestion className="w-3.5 h-3.5" /> Proprietário</label>
                       <select value={newEvent.ownerId} onChange={e => setNewEvent({...newEvent, ownerId: e.target.value})} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-white outline-none font-bold italic uppercase tracking-wider">
                         {users.map(u => <option key={u.id} value={u.id} className="bg-slate-900">{u.fullName}</option>)}
                       </select>
                    </div>
                 </div>
                 <button type="submit" className="w-full bg-blue-600 py-6 rounded-3xl font-black text-xs uppercase tracking-widest text-white shadow-xl hover:bg-blue-500 transition-all active:scale-95 border-b-4 border-blue-800">Confirmar Registro</button>
              </form>
           </div>
        </div>
      )}

      {/* Detalhes/Edição do Evento */}
      {selectedEvent && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-slate-950/95 backdrop-blur-xl animate-in fade-in duration-300">
           <div className="bg-slate-900 border border-slate-800 w-full max-w-2xl rounded-[64px] shadow-2xl overflow-hidden border-t-8 border-blue-600 relative">
              <button onClick={() => { setSelectedEvent(null); setIsEditing(false); }} className="absolute top-10 right-10 p-4 bg-slate-800 rounded-3xl text-slate-500 hover:text-white"><X className="w-6 h-6" /></button>
              
              <div className="p-16 space-y-12">
                 <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <div className="p-5 bg-blue-600/10 rounded-3xl border border-blue-500/20">
                        <CalendarIcon className="w-10 h-10 text-blue-500" />
                      </div>
                      <div>
                        {isEditing ? (
                          <input value={editForm.title} onChange={e => setEditForm({...editForm, title: e.target.value})} className="bg-slate-950 border border-blue-500/30 rounded-xl p-3 text-2xl font-black text-white italic uppercase outline-none" />
                        ) : (
                          <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none">{selectedEvent.title}</h3>
                        )}
                        <p className="text-[10px] text-slate-600 font-black uppercase mt-3 tracking-[0.5em]">Compromisso Sincronizado OS</p>
                      </div>
                    </div>
                    {!isEditing && (
                      <button onClick={() => setIsEditing(true)} className="p-4 bg-blue-600/10 text-blue-400 border border-blue-500/20 rounded-2xl hover:bg-blue-600 hover:text-white transition-all"><Edit3 className="w-6 h-6" /></button>
                    )}
                 </div>

                 <div className="grid grid-cols-2 gap-8">
                    <div className="p-8 bg-slate-950/60 rounded-[40px] border border-slate-800 flex items-center gap-6">
                       <Clock className="w-8 h-8 text-blue-500" />
                       <div className="flex-1">
                          <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">Início</p>
                          {isEditing ? (
                            <input type="datetime-local" value={editForm.start?.split('.')[0]} onChange={e => setEditForm({...editForm, start: new Date(e.target.value).toISOString()})} className="bg-transparent text-sm font-black text-white outline-none" />
                          ) : (
                            <span className="text-lg font-black text-white italic">{new Date(selectedEvent.start).toLocaleString()}</span>
                          )}
                       </div>
                    </div>
                    <div className="p-8 bg-slate-950/60 rounded-[40px] border border-slate-800 flex items-center gap-6">
                       <MapPin className="w-8 h-8 text-emerald-500" />
                       <div className="flex-1">
                          <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">Localização</p>
                          {isEditing ? (
                            <input value={editForm.location} onChange={e => setEditForm({...editForm, location: e.target.value})} className="bg-transparent text-sm font-black text-white outline-none w-full" />
                          ) : (
                            <span className="text-lg font-black text-white italic">{selectedEvent.location || 'Terminal OS'}</span>
                          )}
                       </div>
                    </div>
                 </div>

                 <div className="grid grid-cols-2 gap-6">
                    <div className="p-8 bg-slate-950/60 rounded-[40px] border border-slate-800 flex items-center gap-6">
                       <div className="relative">
                          <img src={getUser(selectedEvent.assigneeId)?.avatar} className="w-16 h-16 rounded-2xl border border-slate-800 shadow-xl object-cover" />
                          <div className={`absolute -bottom-1 -right-1 w-6 h-6 ${selectedEvent.status === 'ACCEPTED' ? 'bg-emerald-500' : 'bg-yellow-500'} rounded-full p-1 border-2 border-slate-950 flex items-center justify-center`}>
                            {selectedEvent.status === 'ACCEPTED' ? <Check className="w-3 h-3 text-white" /> : <Clock className="w-3 h-3 text-white" />}
                          </div>
                       </div>
                       <div className="flex-1">
                          <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">Colaborador Responsável</p>
                          {isEditing ? (
                            <select value={editForm.assigneeId} onChange={e => setEditForm({...editForm, assigneeId: e.target.value})} className="bg-transparent text-xs font-black text-white uppercase outline-none w-full">
                              {users.map(u => <option key={u.id} value={u.id} className="bg-slate-900">{u.name}</option>)}
                            </select>
                          ) : (
                            <span className="text-xl font-black text-white italic tracking-tighter uppercase">{getUser(selectedEvent.assigneeId)?.fullName.split(' ')[0]}</span>
                          )}
                       </div>
                    </div>
                    <div className="p-8 bg-slate-950/60 rounded-[40px] border border-slate-800 flex items-center gap-6">
                       <div className="relative">
                          <img src={getUser(selectedEvent.ownerId)?.avatar} className="w-16 h-16 rounded-2xl border-2 border-slate-800 shadow-xl object-cover" />
                          <ShieldQuestion className="absolute -bottom-1 -right-1 w-6 h-6 text-blue-500 bg-slate-950 rounded-full p-1 border-2 border-slate-950" />
                       </div>
                       <div className="flex-1">
                          <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-1">Proprietário</p>
                          {isEditing ? (
                             <select value={editForm.ownerId} onChange={e => setEditForm({...editForm, ownerId: e.target.value})} className="bg-transparent text-xs font-black text-white uppercase outline-none w-full">
                               {users.map(u => <option key={u.id} value={u.id} className="bg-slate-900">{u.fullName}</option>)}
                             </select>
                          ) : (
                            <span className="text-xl font-black text-white italic tracking-tighter uppercase">{getUser(selectedEvent.ownerId)?.fullName.split(' ')[0]}</span>
                          )}
                       </div>
                    </div>
                 </div>

                 {selectedEvent.assigneeId === currentUser.id && selectedEvent.status === 'PENDING' && (
                    <div className="p-8 bg-yellow-500/10 border border-yellow-500/30 rounded-[40px] flex items-center justify-between">
                       <p className="text-sm font-black text-yellow-500 uppercase italic">Confirmar participação nesta missão?</p>
                       <div className="flex gap-4">
                          <button onClick={() => handleAcceptDecline(selectedEvent.id, 'ACCEPTED')} className="px-8 py-3 bg-emerald-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest">Aceitar</button>
                          <button onClick={() => handleAcceptDecline(selectedEvent.id, 'DECLINED')} className="px-8 py-3 bg-red-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest">Recusar</button>
                       </div>
                    </div>
                 )}

                 <div className="space-y-4">
                    <label className="text-[10px] font-black text-slate-500 uppercase px-2 italic">Briefing Estratégico OS</label>
                    {isEditing ? (
                      <textarea value={editForm.description} onChange={e => setEditForm({...editForm, description: e.target.value})} className="w-full p-10 bg-slate-950 border border-blue-500 rounded-[48px] text-slate-400 text-lg leading-relaxed italic shadow-inner h-40 outline-none" />
                    ) : (
                      <div className="p-10 bg-slate-950/40 rounded-[48px] border border-slate-800 text-slate-400 text-lg leading-relaxed italic shadow-inner">
                         {selectedEvent.description || "Sem detalhes definidos."}
                      </div>
                    )}
                 </div>

                 <div className="flex gap-6">
                    {isEditing ? (
                       <button onClick={handleUpdate} className="flex-1 bg-emerald-600 text-white py-6 rounded-[32px] font-black text-xs uppercase tracking-widest hover:bg-emerald-500 transition-all shadow-xl flex items-center justify-center gap-3">
                         <Save className="w-5 h-5" /> Salvar Protocolo
                       </button>
                    ) : (
                       <button onClick={() => setSelectedEvent(null)} className="flex-1 bg-slate-800 text-white py-6 rounded-[32px] font-black text-xs uppercase tracking-widest hover:bg-slate-700 transition-all">Fechar Radar</button>
                    )}
                    <button onClick={() => { if(confirm("Remover compromisso permanentemente?")) { onDeleteEvent?.(selectedEvent.id); setSelectedEvent(null); } }} className="p-6 bg-red-500/10 text-red-500 border border-red-500/20 rounded-[32px] hover:bg-red-500 hover:text-white transition-all shadow-lg">
                      <Trash2 className="w-7 h-7" />
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default CalendarView;
