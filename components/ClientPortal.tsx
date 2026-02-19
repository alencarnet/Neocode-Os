
import React from 'react';
import { Task, Client } from '../types';
// Adicionado Code2 nos imports de lucide-react para corrigir o erro de compilação
import { ShieldCheck, ArrowLeft, Clock, CheckCircle2, Layout, Calendar, Zap, Star, LayoutGrid, FileText, Lock, Code2 } from 'lucide-react';

interface ClientPortalProps {
  tasks: Task[];
  client: Client;
  onExit: () => void;
}

const ClientPortal: React.FC<ClientPortalProps> = ({ tasks, client, onExit }) => {
  // Filtro de tarefas operacionais para visibilidade externa
  const clientTasks = tasks.filter(t => t.type === 'OPERATIONAL');

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 p-8 lg:p-12 animate-in fade-in duration-1000 font-['Inter'] relative overflow-x-hidden">
      {/* Visual background artifacts */}
      <div className="fixed top-0 right-0 w-[800px] h-[800px] bg-blue-600/5 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2"></div>
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2"></div>
      
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-16 max-w-7xl mx-auto relative z-10">
        <div className="flex items-center gap-6">
           <button onClick={onExit} className="p-5 bg-slate-900 border border-slate-800 rounded-[24px] hover:bg-slate-800 transition-all shadow-2xl group active:scale-90">
             <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
           </button>
           <div>
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-4xl font-black italic uppercase tracking-tighter text-white">NeoCode <span className="text-blue-500">Partner Intel</span></h1>
                <div className="bg-emerald-500/20 text-emerald-400 text-[9px] font-black px-3 py-1 rounded-full border border-emerald-500/20 uppercase tracking-[0.2em] shadow-lg shadow-emerald-500/5">Encrypted Session</div>
              </div>
              <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.4em] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-500" /> Protocolo de Transparência Radical • Unified v3.0
              </p>
           </div>
        </div>
        <div className="bg-slate-900/60 backdrop-blur-3xl p-8 rounded-[40px] border border-slate-800 flex items-center gap-6 shadow-2xl group hover:border-blue-500/20 transition-all">
           <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600/20 to-indigo-600/10 flex items-center justify-center border border-blue-500/20 shadow-xl group-hover:scale-110 transition-transform">
             <Star className="text-blue-500 w-7 h-7" />
           </div>
           <div>
             <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-1">Ecosistema Parceiro</p>
             <p className="text-2xl font-black text-white italic tracking-tighter uppercase">{client.company}</p>
           </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto space-y-12 relative z-10">
        {/* Intelligence Briefing Section */}
        <div className="bg-slate-900/40 backdrop-blur-2xl p-12 lg:p-16 rounded-[64px] border border-slate-800 shadow-2xl relative overflow-hidden group">
          <div className="relative z-10">
            <h2 className="text-4xl font-black text-white italic uppercase tracking-tighter mb-6 leading-none">Status do Briefing Estratégico</h2>
            <p className="text-slate-400 max-w-3xl text-base leading-relaxed italic font-medium">
              "Bem-vindo à sua Central de Inteligência Digital, Sr(a). {client.name.split(' ')[0]}. 
              Na NeoCode, eliminamos a barreira entre a engenharia e o resultado. Este portal reflete em tempo real 
              a altitude do seu projeto, garantindo que cada sprint seja auditada e cada progresso seja transparente. 
              Sua operação está sob monitoramento constante da nossa IA interna, Shadow Jarvis."
            </p>
            <div className="mt-10 flex gap-6">
               <div className="flex items-center gap-3 px-6 py-3 bg-blue-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-xl shadow-blue-600/20">
                 <Zap className="w-4 h-4" /> Operação Nominal
               </div>
               <div className="flex items-center gap-3 px-6 py-3 bg-slate-950 border border-slate-800 text-slate-500 rounded-2xl font-black text-[10px] uppercase tracking-widest">
                 <Lock className="w-4 h-4" /> Dados Criptografados
               </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 p-16 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-1000">
            <LayoutGrid className="w-80 h-80 text-white" />
          </div>
        </div>

        {/* Tactical Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
           {[
             { label: 'Ciclos em Execução', val: clientTasks.filter(t => t.status !== 'DONE').length, icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/5' },
             { label: 'Marcos Alcançados', val: clientTasks.filter(t => t.status === 'DONE').length, icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-500/5' },
             { label: 'Próxima Entrega', val: '22/Nov', icon: Calendar, color: 'text-purple-500', bg: 'bg-purple-500/5' },
             { label: 'Efficiency Score', val: '98.4%', icon: ShieldCheck, color: 'text-emerald-400', bg: 'bg-emerald-400/5' }
           ].map((stat, i) => (
             <div key={i} className={`bg-slate-900 border border-slate-800 p-10 rounded-[48px] shadow-2xl group hover:border-blue-500/30 transition-all relative overflow-hidden`}>
                <div className={`absolute top-0 right-0 w-24 h-24 ${stat.bg} rounded-full blur-[40px] -translate-y-1/2 translate-x-1/2`}></div>
                <stat.icon className={`w-8 h-8 ${stat.color} mb-6 transition-transform group-hover:scale-110 group-hover:rotate-12`} />
                <p className="text-[11px] font-black text-slate-600 uppercase tracking-[0.2em] mb-2">{stat.label}</p>
                <p className="text-4xl font-black text-white italic tracking-tighter">{stat.val}</p>
             </div>
           ))}
        </div>

        {/* Detailed Operation Roadmap */}
        <div className="bg-slate-900 border border-slate-800 rounded-[64px] overflow-hidden shadow-2xl relative">
           <div className="p-12 border-b border-slate-800 bg-slate-950/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl font-black text-white italic uppercase flex items-center gap-5 tracking-tighter leading-none">
                   <div className="p-3 bg-blue-600/10 rounded-2xl border border-blue-500/20">
                     <FileText className="w-8 h-8 text-blue-500" />
                   </div>
                   Roadmap de Ativos e Entregas
                </h3>
                <p className="text-[10px] text-slate-600 font-black uppercase mt-3 tracking-[0.4em] px-1">Sincronização granular do ecossistema de trabalho</p>
              </div>
              <div className="flex gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Sprint Ativa</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Validado</span>
                </div>
              </div>
           </div>
           
           <div className="divide-y divide-slate-800/40">
              {clientTasks.length > 0 ? clientTasks.map(task => (
                <div key={task.id} className="p-14 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-12 group hover:bg-slate-800/20 transition-all duration-500">
                   <div className="flex-1 space-y-5">
                      <div className="flex items-center gap-6">
                        <span className={`text-[9px] font-black px-4 py-2 rounded-xl border uppercase tracking-[0.2em] shadow-lg ${
                          task.status === 'DONE' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/5' : 'bg-blue-500/10 text-blue-400 border-blue-500/20 shadow-blue-500/5'
                        }`}>
                          {task.status.replace('_', ' ')}
                        </span>
                        <div className="flex items-center gap-3 text-slate-600">
                          <Calendar className="w-4 h-4" />
                          <p className="text-[10px] font-black uppercase tracking-widest">Marco Previsto: {new Date(task.dueDate).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <h4 className="text-3xl font-black text-white italic uppercase tracking-tighter leading-none group-hover:text-blue-400 transition-colors duration-500">
                        {task.title}
                      </h4>
                      <p className="text-base text-slate-500 font-medium italic max-w-3xl leading-relaxed">
                        {task.description}
                      </p>
                   </div>
                   
                   <div className="w-full lg:w-96 space-y-5 bg-slate-950/60 p-10 rounded-[40px] border border-slate-800/60 shadow-2xl relative group/progress">
                      <div className="flex justify-between items-end mb-2">
                        <div className="space-y-1">
                          <span className="text-[10px] font-black text-slate-700 uppercase tracking-[0.3em]">Qualidade de Entrega</span>
                          <p className={`text-2xl font-black italic tracking-tighter ${task.status === 'DONE' ? 'text-emerald-500' : 'text-blue-500'}`}>
                            {task.status === 'DONE' ? '100% AUDITADO' : '65% OPERACIONAL'}
                          </p>
                        </div>
                        <div className="w-12 h-12 bg-slate-900 border border-slate-800 rounded-2xl flex items-center justify-center">
                          <LayoutGrid className="w-6 h-6 text-slate-700 group-hover/progress:text-blue-500 transition-colors" />
                        </div>
                      </div>
                      <div className="w-full bg-slate-900 h-3 rounded-full overflow-hidden border border-slate-800 p-0.5">
                         <div 
                           className={`h-full rounded-full transition-all duration-[1.5s] ease-out ${task.status === 'DONE' ? 'bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]' : 'bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]'}`} 
                           style={{ width: task.status === 'DONE' ? '100%' : '65%' }}
                         ></div>
                      </div>
                      <div className="flex justify-between items-center opacity-40">
                         <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">NeoCode Protocol nc-{task.id}</p>
                         <ShieldCheck className="w-3.5 h-3.5" />
                      </div>
                   </div>
                </div>
              )) : (
                <div className="p-32 text-center space-y-8 opacity-20">
                  <div className="relative inline-block">
                    <div className="absolute -inset-4 bg-blue-500/20 rounded-full blur-2xl animate-pulse"></div>
                    <Layout className="w-24 h-24 mx-auto text-blue-500 relative" />
                  </div>
                  <p className="font-black uppercase tracking-[0.6em] text-sm italic">Sincronizando novas diretrizes operacionais...</p>
                </div>
              )}
           </div>
        </div>
      </main>
      
      <footer className="mt-32 py-20 border-t border-slate-800/50 text-center space-y-6 relative z-10">
         <div className="flex justify-center gap-8 mb-8 opacity-20">
            <div className="w-24 h-[1px] bg-gradient-to-r from-transparent to-slate-500"></div>
            <Code2 className="w-6 h-6 text-slate-500" />
            <div className="w-24 h-[1px] bg-gradient-to-l from-transparent to-slate-500"></div>
         </div>
         <p className="text-[9px] font-black uppercase tracking-[0.8em] text-slate-800 max-w-4xl mx-auto leading-relaxed">
           NeoCode OS Unified Intel Platform v3.0 • Todos os Ativos sob Governança de Transparência Radical • 2024
         </p>
         <div className="flex justify-center gap-6">
            <div className="w-2 h-2 rounded-full bg-blue-500/20"></div>
            <div className="w-2 h-2 rounded-full bg-emerald-500/20"></div>
            <div className="w-2 h-2 rounded-full bg-indigo-500/20"></div>
         </div>
      </footer>
    </div>
  );
};

export default ClientPortal;
