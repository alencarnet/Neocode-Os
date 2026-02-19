
import React from 'react';
import { Task, User } from '../types';
import { CheckCircle2, Circle, Clock, AlertTriangle, Plus, ListChecks, MessageSquare, History, ArrowUpRight, Tag, Hourglass } from 'lucide-react';

interface TasksViewProps {
  tasks: Task[];
  users: User[];
  onToggleComplete: (taskId: string) => void;
  onAddTask: () => void;
  onTaskClick: (task: Task) => void;
  currentUser: User;
}

const TasksView: React.FC<TasksViewProps> = ({ tasks, users, onToggleComplete, onAddTask, onTaskClick, currentUser }) => {
  // SEGREGAÇÃO TÁTICA E PRIVACIDADE:
  // 1. Apenas INTERNAL
  // 2. Apenas se o usuário for Assignee ou Owner
  const internalTasks = tasks.filter(t => 
    t.type === 'INTERNAL' && 
    (t.assigneeId === currentUser.id || t.ownerId === currentUser.id)
  );

  const getAssignee = (id: string) => users.find(u => u.id === id);

  const calculateProgress = (task: Task) => {
    if (!task.subtasks || task.subtasks.length === 0) return task.status === 'DONE' ? 100 : 0;
    const completed = task.subtasks.filter(s => s.completed).length;
    return Math.round((completed / task.subtasks.length) * 100);
  };

  const completedCount = internalTasks.filter(t => t.status === 'DONE').length;
  const pendingCount = internalTasks.length - completedCount;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase leading-none mb-1">Central de Tarefas</h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] px-1 flex items-center gap-2">
            <History className="w-3.5 h-3.5 text-blue-500" /> Meu Backlog de Auditoria Interna
          </p>
        </div>
        <button onClick={onAddTask} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-2xl transition-all shadow-[0_20px_40px_rgba(37,99,235,0.2)] font-black text-xs uppercase tracking-[0.2em] active:scale-95 border-b-4 border-blue-800 flex items-center gap-3 group">
          <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" /> Nova Task Operacional
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center gap-4 mb-2">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-slate-900 px-4 py-2 rounded-full border border-slate-800">
              Minhas Atividades: {internalTasks.length}
            </span>
            <div className="h-[1px] flex-1 bg-slate-800"></div>
          </div>

          <div className="space-y-4">
            {internalTasks.map((task) => {
              const isCompleted = task.status === 'DONE';
              const progress = calculateProgress(task);
              const lastComment = task.comments?.[task.comments.length - 1];
              
              return (
                <div 
                  key={task.id}
                  onClick={() => onTaskClick(task)}
                  className={`relative overflow-hidden p-6 rounded-[32px] border transition-all cursor-pointer group shadow-xl ${
                    isCompleted ? 'bg-emerald-500/5 border-emerald-500/20 opacity-70' : 'bg-slate-900 border-slate-800 hover:border-blue-500/40 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="flex items-start gap-6">
                    <button 
                      onClick={(e) => { e.stopPropagation(); onToggleComplete(task.id); }}
                      className={`flex-shrink-0 mt-1 transition-all transform active:scale-75 ${isCompleted ? 'text-emerald-500' : 'text-slate-700 hover:text-blue-500'}`}
                    >
                      {isCompleted ? <CheckCircle2 className="w-8 h-8" /> : <Circle className="w-8 h-8" />}
                    </button>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex flex-col gap-1">
                          <h4 className={`text-lg font-black uppercase italic tracking-tighter leading-none transition-all ${
                            isCompleted ? 'text-slate-500 line-through' : 'text-white group-hover:text-blue-400'
                          }`}>
                            {task.title}
                          </h4>
                          <div className="flex gap-2 mt-1">
                            {task.tags?.map(tag => (
                              <span key={tag} className="text-[8px] font-black text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-md border border-blue-400/20 uppercase">#{tag}</span>
                            ))}
                          </div>
                        </div>
                        <span className={`text-[9px] font-black px-3 py-1 rounded-lg border uppercase tracking-widest ${
                          task.priority === 'HIGH' ? 'text-red-400 border-red-400/20 bg-red-400/10' : 'text-slate-500 border-slate-800 bg-slate-950'
                        }`}>
                          {task.priority}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-6 mb-4 mt-3">
                        <div className="flex items-center gap-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">
                          <Clock className="w-4 h-4" /> {new Date(task.dueDate).toLocaleDateString()}
                        </div>
                        {task.estimatedHours && (
                          <div className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest">
                            <Hourglass className="w-4 h-4 text-orange-500" /> {task.timeSpent || 0}/{task.estimatedHours}h
                          </div>
                        )}
                        {task.subtasks && task.subtasks.length > 0 && (
                          <div className="flex items-center gap-2 text-[10px] font-black text-blue-500 uppercase tracking-widest">
                            <ListChecks className="w-4 h-4" /> {task.subtasks.filter(s => s.completed).length}/{task.subtasks.length} Checkpoints
                          </div>
                        )}
                      </div>

                      <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden mb-4 border border-slate-800">
                        <div 
                          className={`h-full transition-all duration-700 ${isCompleted ? 'bg-emerald-500' : 'bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]'}`} 
                          style={{ width: `${progress}%` }}
                        ></div>
                      </div>

                      {lastComment && (
                        <div className="bg-slate-950/40 p-3 rounded-2xl border border-slate-800 flex items-start gap-3">
                           <History className="w-3.5 h-3.5 text-slate-700 mt-1" />
                           <p className="text-[10px] text-slate-500 font-medium italic line-clamp-1">
                             <span className="font-black text-slate-400 uppercase mr-2">{getAssignee(lastComment.userId)?.name}:</span>
                             {lastComment.text}
                           </p>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-3 self-center">
                       <img src={getAssignee(task.assigneeId)?.avatar} className="w-12 h-12 rounded-2xl border-2 border-slate-800 shadow-2xl object-cover transition-transform group-hover:scale-110" />
                       <ArrowUpRight className="w-5 h-5 text-slate-800 group-hover:text-blue-500 transition-colors" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
           <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 to-emerald-500"></div>
              <h3 className="text-xl font-black text-white italic tracking-tighter uppercase mb-8 flex items-center gap-3">
                <ArrowUpRight className="w-6 h-6 text-blue-500" /> Meu Status Real
              </h3>
              
              <div className="space-y-6">
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Sob Minha Responsabilidade</span>
                  <span className="text-3xl font-black text-white italic tracking-tighter">{pendingCount}</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Concluídas por Mim</span>
                  <span className="text-3xl font-black text-emerald-500 italic tracking-tighter">{completedCount}</span>
                </div>
                
                <div className="pt-6 border-t border-slate-800">
                  <div className="flex justify-between mb-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Taxa de Execução Individual</span>
                    <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">
                      {internalTasks.length > 0 ? Math.round((completedCount / internalTasks.length) * 100) : 0}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full border border-slate-800">
                    <div 
                      className="h-full bg-blue-600 rounded-full" 
                      style={{ width: `${internalTasks.length > 0 ? (completedCount / internalTasks.length) * 100 : 0}%` }}
                    ></div>
                  </div>
                </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default TasksView;
