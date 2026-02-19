
import React, { useState } from 'react';
import { Task, TaskStatus, User, KanbanColumn, Pipeline } from '../types';
import { Plus, Clock, LayoutGrid, List, Target, ChevronDown, UserCheck, ShieldQuestion } from 'lucide-react';

interface KanbanBoardProps {
  tasks: Task[];
  users: User[];
  columns: KanbanColumn[];
  pipelines: Pipeline[];
  activePipelineId: string;
  onPipelineChange: (id: string) => void;
  onTaskMove: (taskId: string, newStatus: TaskStatus) => void;
  onAddTask: () => void;
  onTaskClick: (task: Task) => void;
  onAddColumn: (title: string) => void;
  onDeleteColumn: (columnId: string) => void;
  onUpdateColumn: (columnId: string, title: string) => void;
  currentUser: User;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ 
  tasks, 
  users, 
  columns, 
  pipelines,
  activePipelineId,
  onPipelineChange,
  onTaskMove, 
  onAddTask,
  onTaskClick,
  currentUser
}) => {
  const [filterAssignee, setFilterAssignee] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');

  // SEGREGAÇÃO TÁTICA E PRIVACIDADE: 
  // 1. Apenas OPERATIONAL
  // 2. Apenas se o usuário for Assignee ou Owner
  const filteredTasks = tasks.filter(task => {
    const isOperational = task.type === 'OPERATIONAL';
    const matchPipeline = task.pipelineId === activePipelineId;
    const isMine = task.assigneeId === currentUser.id || task.ownerId === currentUser.id;
    const matchAssignee = filterAssignee === 'all' || task.assigneeId === filterAssignee;
    const matchPriority = filterPriority === 'all' || task.priority === filterPriority;
    
    return isOperational && matchPipeline && isMine && matchAssignee && matchPriority;
  });

  const getAssignee = (id: string) => users.find(u => u.id === id);
  const getOwner = (id: string) => users.find(u => u.id === id);

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  const handleDrop = (e: React.DragEvent, status: TaskStatus) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    onTaskMove(taskId, status);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-12rem)]">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-black text-white italic tracking-tighter uppercase leading-none mb-1">
            {pipelines.find(p => p.id === activePipelineId)?.name}
          </h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest px-1">Minha Operação Comercial</p>
        </div>
        <button onClick={onAddTask} className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-2xl transition-all shadow-xl font-black text-[11px] uppercase tracking-widest active:scale-95 border-b-4 border-blue-800">
          <Plus className="w-5 h-5" /> Inserir Card Comercial
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-4 bg-slate-900/80 p-3 rounded-[24px] border border-slate-800/60 mb-8 shadow-xl backdrop-blur-md">
        <div className="flex items-center gap-4 pl-3 border-r border-slate-800 pr-4">
          <Target className="w-5 h-5 text-blue-500" />
          <div className="relative">
            <select 
              value={activePipelineId}
              onChange={(e) => onPipelineChange(e.target.value)}
              className="appearance-none bg-slate-950 text-white text-sm font-black uppercase px-6 py-2 rounded-xl border border-blue-500/30 outline-none cursor-pointer pr-10"
            >
              {pipelines.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-400 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="flex gap-6 flex-1 overflow-x-auto pb-6 custom-scrollbar min-h-0">
        {columns.map((col) => (
          <div 
            key={col.id} 
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => handleDrop(e, col.id)}
            className="flex flex-col min-w-[340px] w-[340px] bg-slate-900/40 rounded-[40px] border border-slate-800/60 p-6 shadow-xl"
          >
            <div className="flex items-center justify-between mb-6 px-2">
              <div className="flex items-center gap-3">
                <div className={`w-3 h-3 rounded-full ${col.color} shadow-lg`}></div>
                <h3 className="font-black text-white tracking-tighter uppercase italic">{col.title}</h3>
                <span className="bg-slate-800 text-slate-500 text-[10px] font-black px-2.5 py-1 rounded-full">
                  {filteredTasks.filter(t => t.status === col.id).length}
                </span>
              </div>
            </div>

            <div className="space-y-4 overflow-y-auto flex-1 pr-1 custom-scrollbar">
              {filteredTasks.filter(t => t.status === col.id).map((task) => {
                const assignee = getAssignee(task.assigneeId);
                const owner = getOwner(task.ownerId);
                return (
                  <div 
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    onClick={() => onTaskClick(task)}
                    className="bg-slate-950 border border-slate-800 p-6 rounded-[28px] hover:border-blue-500 transition-all cursor-pointer group relative overflow-hidden"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-[8px] font-black uppercase px-2.5 py-1 rounded-full border ${
                        task.priority === 'HIGH' ? 'bg-red-500/10 text-red-400 border-red-400/20' : 'bg-slate-800 text-slate-500 border-slate-700'
                      }`}>
                        {task.priority}
                      </span>
                      <Clock className="w-4 h-4 text-slate-700 group-hover:text-blue-500 transition-colors" />
                    </div>
                    <h4 className="text-sm font-black text-white mb-2 uppercase italic group-hover:text-blue-400">{task.title}</h4>
                    <p className="text-[10px] text-slate-500 font-bold line-clamp-2 mb-6 uppercase tracking-tight">{task.description}</p>
                    
                    <div className="flex items-center justify-between pt-5 border-t border-slate-800/50">
                      <div className="flex flex-col gap-1">
                        <div className="flex items-center gap-2">
                          <UserCheck className="w-3 h-3 text-emerald-500" />
                          <span className="text-[8px] font-black text-slate-400 uppercase">RESP: {assignee?.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <ShieldQuestion className="w-3 h-3 text-blue-500" />
                          <span className="text-[8px] font-black text-slate-600 uppercase">DONO: {owner?.name}</span>
                        </div>
                      </div>
                      <div className="flex -space-x-3">
                        <img title={`Responsável: ${assignee?.name}`} src={assignee?.avatar} className="w-9 h-9 rounded-xl border-2 border-slate-950 shadow-xl object-cover" />
                        <img title={`Proprietário: ${owner?.name}`} src={owner?.avatar} className="w-9 h-9 rounded-xl border-2 border-slate-950 shadow-xl object-cover" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
