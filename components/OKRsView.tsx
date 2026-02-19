
import React from 'react';
import { OKR, User } from '../types';
import { Target, TrendingUp, AlertCircle, CheckCircle2, ArrowUpRight, Plus, ChevronRight } from 'lucide-react';

const MOCK_OKRS: OKR[] = [
  { id: 'okr1', title: 'Expansão de Receita Q3', objective: 'Atingir MRR de R$ 100k através de novos contratos Enterprise.', progress: 65, status: 'ON_TRACK', ownerId: '2' },
  { id: 'okr2', title: 'Eficiência Operacional', objective: 'Reduzir tempo de entrega de projetos em 20%.', progress: 40, status: 'AT_RISK', ownerId: '3' },
  { id: 'okr3', title: 'Branding NeoCode', objective: 'Alcançar 50k seguidores qualificados e 3 participações em eventos.', progress: 85, status: 'ON_TRACK', ownerId: '1' },
];

interface OKRsViewProps {
  users: User[];
}

const OKRsView: React.FC<OKRsViewProps> = ({ users }) => {
  const getOwner = (id: string) => users.find(u => u.id === id);

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none mb-3">Roadmap Estratégico</h2>
          <p className="text-slate-500 text-[11px] font-black uppercase tracking-[0.5em] px-1 flex items-center gap-3">
            <Target className="w-4 h-4 text-blue-500" /> Objetivos & Resultados Chave (OKRs)
          </p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-3xl transition-all shadow-2xl shadow-blue-600/20 font-black text-[10px] uppercase tracking-[0.3em] active:scale-95 border-b-4 border-blue-800 flex items-center gap-3">
          <Plus className="w-5 h-5" /> Definir Novo Objetivo
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {MOCK_OKRS.map((okr) => {
          const owner = getOwner(okr.ownerId);
          return (
            <div key={okr.id} className="bg-slate-900 border border-slate-800 rounded-[48px] p-10 shadow-2xl group hover:border-blue-500/30 transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 p-8">
                 <ArrowUpRight className="w-6 h-6 text-slate-800 group-hover:text-blue-500 transition-all" />
              </div>
              
              <div className={`w-fit px-4 py-2 rounded-2xl mb-8 border font-black text-[9px] uppercase tracking-widest ${
                okr.status === 'ON_TRACK' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-orange-500/10 text-orange-400 border-orange-500/20'
              }`}>
                {okr.status.replace('_', ' ')}
              </div>

              <h3 className="text-2xl font-black text-white italic tracking-tighter uppercase leading-none mb-4 group-hover:text-blue-400 transition-all">
                {okr.title}
              </h3>
              
              <p className="text-xs text-slate-400 font-medium italic mb-10 leading-relaxed opacity-70">
                "{okr.objective}"
              </p>

              <div className="space-y-4">
                 <div className="flex justify-between items-end">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Progresso Técnico</span>
                    <span className="text-xl font-black text-white italic">{okr.progress}%</span>
                 </div>
                 <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800 p-0.5">
                    <div 
                      className={`h-full rounded-full transition-all duration-1000 ${okr.status === 'ON_TRACK' ? 'bg-blue-600 shadow-[0_0_15px_rgba(37,99,235,0.4)]' : 'bg-orange-500'}`} 
                      style={{ width: `${okr.progress}%` }}
                    ></div>
                 </div>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-800 flex items-center justify-between">
                 <div className="flex items-center gap-3">
                    <img src={owner?.avatar} className="w-10 h-10 rounded-xl border border-slate-800 object-cover" />
                    <div>
                      <p className="text-[10px] font-black text-white uppercase italic">{owner?.name}</p>
                      <p className="text-[8px] text-slate-600 font-black uppercase tracking-widest">Sócio Responsável</p>
                    </div>
                 </div>
                 <ChevronRight className="w-5 h-5 text-slate-700" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Visão de Insights OKR */}
      <div className="bg-slate-900/40 border border-slate-800 rounded-[56px] p-12 shadow-2xl">
         <div className="flex items-center gap-6 mb-12">
            <div className="p-5 bg-purple-600/10 rounded-3xl border border-purple-500/20">
              <TrendingUp className="w-8 h-8 text-purple-500" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter">Projeção de Performance</h3>
              <p className="text-[10px] text-slate-600 font-black uppercase tracking-widest mt-1">Análise preditiva de metas baseada no fluxo de tarefas</p>
            </div>
         </div>
         
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { label: 'Confiança Q3', val: '88%', icon: CheckCircle2, color: 'text-emerald-500' },
              { label: 'Gargalos Críticos', val: '02', icon: AlertCircle, color: 'text-orange-500' },
              { label: 'Meta de MRR', val: 'R$ 72k', icon: TrendingUp, color: 'text-blue-500' },
              { label: 'Eficiência Time', val: '+12%', icon: TrendingUp, color: 'text-purple-500' }
            ].map((stat, i) => (
              <div key={i} className="bg-slate-950 p-8 rounded-[36px] border border-slate-800 shadow-inner group hover:scale-105 transition-all">
                <stat.icon className={`w-6 h-6 ${stat.color} mb-4`} />
                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest mb-2">{stat.label}</p>
                <p className="text-4xl font-black text-white italic tracking-tighter">{stat.val}</p>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
};

export default OKRsView;
