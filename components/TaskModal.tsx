
import React, { useState } from 'react';
import { Task, User, TaskType } from '../types';
import { X, AlertCircle, ShieldQuestion, UserCheck } from 'lucide-react';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Partial<Task>) => void;
  users: User[];
  currentUser: User;
  defaultType?: TaskType;
}

const TaskModal: React.FC<TaskModalProps> = ({ isOpen, onClose, onSave, users, currentUser, defaultType = 'INTERNAL' }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Task['priority']>('MEDIUM');
  const [assigneeId, setAssigneeId] = useState(users[0]?.id || '2');
  const [ownerId, setOwnerId] = useState(currentUser.id);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      title,
      description,
      priority,
      assigneeId,
      ownerId,
      status: 'TODO',
      type: defaultType,
      dueDate: new Date(Date.now() + 86400000).toISOString(),
    });
    setTitle('');
    setDescription('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-xl rounded-[48px] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex justify-between items-center p-10 border-b border-slate-800 bg-slate-950/40">
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">Injetar Demanda Operacional</h3>
            <p className="text-[9px] text-blue-500 font-black uppercase tracking-widest">Protocolo de Registro: {defaultType}</p>
          </div>
          <button onClick={onClose} className="text-slate-500 hover:text-white p-3 bg-slate-900 rounded-2xl"><X className="w-6 h-6" /></button>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-6">
          <div>
            <label className="text-[10px] font-black text-slate-500 uppercase block mb-2 tracking-widest">Identificador da Task</label>
            <input autoFocus required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-white outline-none focus:border-blue-500 italic font-bold" placeholder="Título da diretriz técnica..." />
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-500 uppercase block mb-2 tracking-widest">Briefing Detalhado</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-white h-24 outline-none focus:border-blue-500 italic font-bold" placeholder="Quais os requisitos para esta operação?" />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase block mb-2 flex items-center gap-2"><AlertCircle className="w-3.5 h-3.5" /> Prioridade</label>
              <select value={priority} onChange={(e) => setPriority(e.target.value as any)} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-white outline-none font-bold">
                <option value="LOW">Baixa</option>
                <option value="MEDIUM">Média</option>
                <option value="HIGH">Alta</option>
              </select>
            </div>
            <div>
              <label className="text-[10px] font-black text-slate-500 uppercase block mb-2 flex items-center gap-2"><UserCheck className="w-3.5 h-3.5" /> Responsável</label>
              <select value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-white outline-none font-bold">
                {users.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-500 uppercase block mb-2 flex items-center gap-2"><ShieldQuestion className="w-3.5 h-3.5 text-blue-500" /> Proprietário (Dono da Demanda)</label>
            <select value={ownerId} onChange={(e) => setOwnerId(e.target.value)} className="w-full bg-slate-950 border border-slate-800 rounded-2xl p-5 text-white outline-none font-bold">
              {users.map(u => <option key={u.id} value={u.id}>{u.fullName}</option>)}
            </select>
          </div>

          <div className="pt-4 flex gap-4">
            <button type="button" onClick={onClose} className="flex-1 py-5 bg-slate-800 text-white font-black text-[10px] uppercase rounded-3xl">Abortar</button>
            <button type="submit" className="flex-1 py-5 bg-blue-600 text-white font-black text-[10px] uppercase rounded-3xl shadow-xl border-b-4 border-blue-800">Confirmar Injeção</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
