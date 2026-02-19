
import React, { useState, useRef, useEffect } from 'react';
import { Task, User, Comment, SubTask } from '../types';
import { X, Calendar, User as UserIcon, MessageSquare, Send, CheckCircle2, Clock, AtSign, ShieldCheck, RotateCcw, ListChecks, Plus, Trash2, CheckSquare, Square, Tag, Hourglass, Edit2, Save, ShieldQuestion, UserCheck, AlertTriangle } from 'lucide-react';

interface TaskDetailModalProps {
  task: Task;
  isOpen: boolean;
  onClose: () => void;
  onUpdate: (taskId: string, updates: Partial<Task>) => void;
  onAddComment: (taskId: string, text: string) => void;
  users: User[];
  currentUser: User;
}

const TaskDetailModal: React.FC<TaskDetailModalProps> = ({ 
  task, isOpen, onClose, onUpdate, onAddComment, users, currentUser 
}) => {
  const [commentText, setCommentText] = useState('');
  const [newSubtaskText, setNewSubtaskText] = useState('');
  const [newTagText, setNewTagText] = useState('');
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [isEditingDesc, setIsEditingDesc] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDesc, setEditedDesc] = useState(task.description);

  useEffect(() => {
    setEditedTitle(task.title);
    setEditedDesc(task.description);
  }, [task]);

  if (!isOpen) return null;

  const isCompleted = task.status === 'DONE';

  const handleUpdateField = (field: keyof Task, value: any) => {
    onUpdate(task.id, { [field]: value });
  };

  const handleAddComment = () => {
    if (!commentText.trim()) return;
    onAddComment(task.id, commentText);
    setCommentText('');
  };

  const handleToggleComplete = () => {
    const newStatus = isCompleted ? 'TODO' : 'DONE';
    onUpdate(task.id, { status: newStatus });
  };

  const handleAddSubtask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubtaskText.trim()) return;
    const newSubtask: SubTask = {
      id: Math.random().toString(36).substr(2, 9),
      text: newSubtaskText,
      completed: false
    };
    handleUpdateField('subtasks', [...(task.subtasks || []), newSubtask]);
    setNewSubtaskText('');
  };

  const toggleSubtask = (subtaskId: string) => {
    const updatedSubtasks = task.subtasks?.map(s => 
      s.id === subtaskId ? { ...s, completed: !s.completed, completedAt: !s.completed ? new Date().toISOString() : undefined } : s
    );
    handleUpdateField('subtasks', updatedSubtasks);
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && newTagText.trim()) {
      e.preventDefault();
      if (!task.tags?.includes(newTagText.trim())) {
        handleUpdateField('tags', [...(task.tags || []), newTagText.trim()]);
      }
      setNewTagText('');
    }
  };

  const removeTag = (tag: string) => {
    handleUpdateField('tags', task.tags?.filter(t => t !== tag));
  };

  const updateTime = (val: number) => {
    handleUpdateField('timeSpent', (task.timeSpent || 0) + val);
  };

  const progress = task.subtasks && task.subtasks.length > 0
    ? Math.round((task.subtasks.filter(s => s.completed).length / task.subtasks.length) * 100)
    : (isCompleted ? 100 : 0);

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in duration-300">
      <div className={`bg-slate-900 border ${isCompleted ? 'border-emerald-500/30' : 'border-slate-800'} w-full max-w-4xl rounded-[40px] shadow-2xl overflow-hidden flex flex-col h-[92vh] animate-in zoom-in-95 duration-500`}>
        {/* Header Detalhado e Editável */}
        <div className={`p-8 border-b ${isCompleted ? 'border-emerald-500/20' : 'border-slate-800'} flex justify-between items-start ${isCompleted ? 'bg-emerald-950/10' : 'bg-slate-950/40'}`}>
          <div className="space-y-3 flex-1">
             <div className="flex items-center gap-3">
               <select 
                 value={task.priority} 
                 onChange={(e) => handleUpdateField('priority', e.target.value)}
                 className={`text-[9px] font-black uppercase px-3 py-1 rounded-full tracking-widest border outline-none cursor-pointer ${
                   task.priority === 'HIGH' ? 'bg-red-500/10 text-red-400 border-red-400/20' : 'bg-slate-800 text-slate-500 border-slate-700'
                 }`}
               >
                 <option value="LOW">BAIXA</option>
                 <option value="MEDIUM">MÉDIA</option>
                 <option value="HIGH">ALTA</option>
               </select>
               <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${isCompleted ? 'bg-emerald-500 text-white' : 'bg-slate-800 text-slate-500'}`}>
                 {isCompleted ? 'CONCLUÍDO' : 'EM EXECUÇÃO'}
               </span>
               <div className="h-1 flex-1 max-w-[150px] bg-slate-800 rounded-full overflow-hidden">
                 <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${progress}%` }}></div>
               </div>
             </div>
             
             <div className="flex items-center gap-4 group">
                {isEditingTitle ? (
                  <div className="flex-1 flex gap-3">
                    <input 
                      autoFocus
                      value={editedTitle} 
                      onChange={(e) => setEditedTitle(e.target.value)}
                      className="flex-1 bg-slate-950 border border-blue-500 rounded-2xl px-6 py-3 text-2xl font-black text-white outline-none italic uppercase tracking-tighter" 
                    />
                    <button onClick={() => { handleUpdateField('title', editedTitle); setIsEditingTitle(false); }} className="bg-emerald-600 text-white p-4 rounded-2xl shadow-lg"><Save className="w-5 h-5" /></button>
                  </div>
                ) : (
                  <>
                    <h2 className={`text-4xl font-black italic tracking-tighter uppercase leading-none ${isCompleted ? 'text-emerald-400' : 'text-white'}`}>
                      {task.title}
                    </h2>
                    <button onClick={() => setIsEditingTitle(true)} className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-blue-500 transition-all"><Edit2 className="w-4 h-4" /></button>
                  </>
                )}
             </div>

             <div className="flex gap-2">
                {task.tags?.map(t => (
                  <span key={t} className="flex items-center gap-1.5 px-3 py-1 bg-slate-950 border border-slate-800 rounded-lg text-[9px] font-black text-slate-400 uppercase tracking-widest">
                    <Tag className="w-3 h-3 text-blue-500" /> {t}
                    <button onClick={() => removeTag(t)} className="hover:text-red-500 ml-1">×</button>
                  </span>
                ))}
                <input 
                  value={newTagText}
                  onChange={(e) => setNewTagText(e.target.value)}
                  onKeyDown={handleAddTag}
                  placeholder="+ Tag"
                  className="bg-transparent text-[9px] font-black uppercase tracking-widest outline-none border-b border-dashed border-slate-700 w-20 px-2 text-slate-600 focus:border-blue-500"
                />
             </div>
          </div>
          <div className="flex gap-3">
            <button onClick={handleToggleComplete} className={`p-4 rounded-2xl transition-all shadow-xl flex items-center gap-3 border ${isCompleted ? 'bg-slate-800 text-emerald-400 border-emerald-500/30' : 'bg-emerald-600 text-white border-emerald-500 hover:bg-emerald-500 active:scale-95'}`}>
              {isCompleted ? <RotateCcw className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
              <span className="text-[10px] font-black uppercase tracking-widest">{isCompleted ? 'Reabrir' : 'Concluir'}</span>
            </button>
            <button onClick={onClose} className="p-4 bg-slate-800 rounded-2xl text-slate-400 hover:text-white border border-slate-700 active:scale-90 transition-all"><X className="w-6 h-6" /></button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-10 custom-scrollbar space-y-10">
          {/* Seção de Atribuição e Gestão de Horas */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="p-6 bg-slate-950/60 rounded-[32px] border border-slate-800 shadow-inner group">
              <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-3 block italic flex items-center gap-2">
                <UserCheck className="w-3 h-3 text-emerald-500" /> Colaborador Responsável
              </label>
              <select 
                value={task.assigneeId} 
                onChange={(e) => handleUpdateField('assigneeId', e.target.value)}
                className="w-full bg-transparent text-xs font-black text-white uppercase italic outline-none cursor-pointer"
              >
                {users.map(u => <option key={u.id} value={u.id} className="bg-slate-900">{u.name}</option>)}
              </select>
            </div>
            <div className="p-6 bg-slate-950/60 rounded-[32px] border border-slate-800 shadow-inner group">
              <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-3 block italic flex items-center gap-2">
                <ShieldQuestion className="w-3 h-3 text-blue-500" /> Proprietário (Sócio Dono)
              </label>
              <select 
                value={task.ownerId} 
                onChange={(e) => handleUpdateField('ownerId', e.target.value)}
                className="w-full bg-transparent text-xs font-black text-white uppercase italic outline-none cursor-pointer"
              >
                {users.map(u => <option key={u.id} value={u.id} className="bg-slate-900">{u.fullName}</option>)}
              </select>
            </div>
            <div className="p-6 bg-slate-950/60 rounded-[32px] border border-slate-800 shadow-inner">
              <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-3 block italic">Audit de Horas Gastas</label>
              <div className="flex items-center justify-between">
                 <div className="flex items-center gap-3">
                   <Hourglass className="w-4 h-4 text-orange-500" />
                   <span className="text-xl font-black text-white italic tracking-tighter">{(task.timeSpent || 0)}h</span>
                 </div>
                 <div className="flex gap-1">
                    <button onClick={() => updateTime(0.5)} className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-[10px] font-black hover:bg-blue-600 transition-all">+</button>
                    <button onClick={() => updateTime(-0.5)} className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-center text-[10px] font-black hover:bg-red-600 transition-all">-</button>
                 </div>
              </div>
            </div>
            <div className="p-6 bg-slate-950/60 rounded-[32px] border border-slate-800 shadow-inner">
              <label className="text-[9px] font-black text-slate-600 uppercase tracking-widest mb-3 block italic">Carga Estimada (v3.0)</label>
              <input 
                type="number" 
                value={task.estimatedHours || 0} 
                onChange={(e) => handleUpdateField('estimatedHours', parseInt(e.target.value))}
                className="w-full bg-transparent text-xl font-black text-white italic tracking-tighter outline-none" 
              />
            </div>
          </div>

          <div className="space-y-4 group">
            <div className="flex items-center justify-between px-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] italic">Briefing de Requisitos Operacionais</label>
              <button onClick={() => setIsEditingDesc(!isEditingDesc)} className="opacity-0 group-hover:opacity-100 p-2 text-slate-500 hover:text-blue-500 transition-all">
                {isEditingDesc ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
              </button>
            </div>
            {isEditingDesc ? (
              <textarea 
                autoFocus
                value={editedDesc} 
                onChange={(e) => setEditedDesc(e.target.value)}
                onBlur={() => { handleUpdateField('description', editedDesc); setIsEditingDesc(false); }}
                className="w-full p-8 bg-slate-950 border border-blue-500 rounded-[36px] text-slate-300 text-sm leading-relaxed italic outline-none h-40"
              />
            ) : (
              <div 
                onClick={() => setIsEditingDesc(true)}
                className="p-8 bg-slate-950/40 rounded-[36px] border border-slate-800 text-slate-300 text-sm leading-relaxed italic shadow-inner cursor-pointer hover:border-slate-600 transition-all"
              >
                {task.description || "Nenhum briefing fornecido para este protocolo."}
              </div>
            )}
          </div>

          <div className="space-y-6">
             <div className="flex items-center justify-between px-2">
                <h3 className="text-xl font-black text-white italic tracking-tighter uppercase flex items-center gap-3">
                  <ListChecks className="w-6 h-6 text-blue-500" /> Checkpoints de Validação
                </h3>
             </div>

             <div className="space-y-3 bg-slate-950/30 p-8 rounded-[40px] border border-slate-800 shadow-xl">
                {task.subtasks?.map(sub => (
                  <div key={sub.id} className="flex items-center gap-4 p-5 bg-slate-900 border border-slate-800 rounded-2xl group hover:bg-slate-800/40 transition-all">
                    <button onClick={() => toggleSubtask(sub.id)} className={`transition-all ${sub.completed ? 'text-emerald-500' : 'text-slate-700 hover:text-white'}`}>
                      {sub.completed ? <CheckSquare className="w-7 h-7 shadow-[0_0_10px_rgba(16,185,129,0.3)]" /> : <Square className="w-7 h-7" />}
                    </button>
                    <div className="flex-1">
                      <p className={`text-sm font-bold italic uppercase tracking-tight transition-all ${sub.completed ? 'text-slate-600 line-through' : 'text-slate-300'}`}>
                        {sub.text}
                      </p>
                    </div>
                    <button onClick={() => handleUpdateField('subtasks', task.subtasks?.filter(s => s.id !== sub.id))} className="opacity-0 group-hover:opacity-100 p-2 text-slate-700 hover:text-red-500 transition-all"><Trash2 className="w-4 h-4" /></button>
                  </div>
                ))}
                <form onSubmit={handleAddSubtask} className="relative mt-6">
                  <input 
                    value={newSubtaskText}
                    onChange={(e) => setNewSubtaskText(e.target.value)}
                    placeholder="Adicionar nova etapa crítica..."
                    className="w-full bg-slate-950 border border-slate-800 rounded-2xl pl-6 pr-16 py-5 text-xs font-black text-white italic uppercase outline-none focus:border-blue-500/50 shadow-inner"
                  />
                  <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-blue-600 text-white rounded-xl shadow-lg">
                    <Plus className="w-5 h-5" />
                  </button>
                </form>
             </div>
          </div>

          <div className="space-y-8 pt-8 border-t border-slate-800">
             <div className="flex items-center justify-between px-2">
                <h3 className="text-xl font-black text-white italic tracking-tighter uppercase flex items-center gap-3">
                  <MessageSquare className="w-6 h-6 text-purple-500" /> Protocolo de Logs e Mensagens
                </h3>
             </div>
             <div className="space-y-6">
                {(task.comments || []).sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).map(comment => {
                  const author = users.find(u => u.id === comment.userId);
                  const isSystemLog = comment.text.startsWith('[LOG SISTEMA OS]');
                  return (
                    <div key={comment.id} className={`flex gap-5 animate-in fade-in slide-in-from-left-4 ${isSystemLog ? 'opacity-80 scale-[0.98]' : ''}`}>
                       <div className="flex-shrink-0">
                         {isSystemLog ? (
                            <div className="w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center">
                              <ShieldCheck className="w-5 h-5 text-blue-500" />
                            </div>
                         ) : (
                            <img src={author?.avatar} className="w-10 h-10 rounded-xl border border-slate-800 object-cover shadow-lg" />
                         )}
                       </div>
                       <div className="flex-1 space-y-2">
                          <div className="flex justify-between items-center">
                            <span className={`text-[11px] font-black uppercase italic tracking-widest ${isSystemLog ? 'text-blue-500' : 'text-white'}`}>
                              {isSystemLog ? 'SISTEMA OPERACIONAL' : `COLABORADOR: ${author?.name?.toUpperCase()}`}
                            </span>
                            <span className="text-[9px] text-slate-600 font-bold uppercase">{new Date(comment.timestamp).toLocaleString()}</span>
                          </div>
                          <div className={`p-5 border rounded-3xl rounded-tl-none text-[13px] leading-relaxed italic ${
                            isSystemLog 
                            ? 'bg-slate-950 border-blue-900/40 text-blue-300 font-mono text-[11px] shadow-[inset_0_0_20px_rgba(30,58,138,0.2)]' 
                            : 'bg-slate-950 border-slate-800 text-slate-400'
                          }`}>
                            {comment.text}
                          </div>
                       </div>
                    </div>
                  );
                })}
             </div>
          </div>
        </div>

        <div className="p-8 bg-slate-950 border-t border-slate-800">
           <div className="relative group max-w-5xl mx-auto">
              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddComment()}
                placeholder="Injetar log tático ou comentário... (@ para marcar)"
                className="w-full bg-slate-900 border border-slate-800 rounded-3xl pl-8 pr-24 py-6 text-sm text-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 font-bold italic"
              />
              <button onClick={handleAddComment} className="absolute right-3 top-1/2 -translate-y-1/2 p-4 bg-blue-600 text-white rounded-2xl shadow-xl hover:bg-blue-500 active:scale-90 transition-all">
                <Send className="w-5 h-5" />
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailModal;
