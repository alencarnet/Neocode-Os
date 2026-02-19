
import React from 'react';
import { Task, Client, User } from '../types';
import { DollarSign, TrendingUp, ArrowDownRight, ArrowUpRight, Clock, PieChart as PieChartIcon } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';

interface CashflowHQProps {
  tasks: Task[];
  clients: Client[];
  users: User[];
}

const CashflowHQ: React.FC<CashflowHQProps> = ({ tasks, clients, users }) => {
  const totalContractedValue = clients.reduce((sum, c) => sum + c.projectValue, 0);
  
  // Cálculo de custo operacional baseado em horas gastas e hourlyRate dos sócios
  const operationalCost = tasks.reduce((sum, t) => {
    const user = users.find(u => u.id === t.assigneeId);
    const rate = user?.hourlyRate || 250; // default 250/h para sócios
    return sum + ((t.timeSpent || 0) * rate);
  }, 0);

  const profit = totalContractedValue - operationalCost;
  const margin = totalContractedValue > 0 ? (profit / totalContractedValue) * 100 : 0;

  const chartData = [
    { name: 'Custo Operacional', value: operationalCost, color: '#ef4444' },
    { name: 'Margem de Lucro', value: profit > 0 ? profit : 0, color: '#10b981' }
  ];

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none mb-3">Cashflow ROI</h2>
          <p className="text-slate-500 text-[11px] font-black uppercase tracking-[0.5em] flex items-center gap-3">
            <DollarSign className="w-4 h-4 text-emerald-500" /> Saúde Financeira e Rentabilidade Real
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[48px] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-all"><TrendingUp className="w-12 h-12" /></div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Receita Bruta HQ</p>
          <p className="text-4xl font-black text-white italic tracking-tighter">R$ {totalContractedValue.toLocaleString()}</p>
          <div className="mt-6 flex items-center gap-2 text-emerald-400 text-[10px] font-black uppercase">
            <ArrowUpRight className="w-4 h-4" /> +12% vs Mês Anterior
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[48px] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-all"><Clock className="w-12 h-12" /></div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Custo Operacional (Socios)</p>
          <p className="text-4xl font-black text-red-500 italic tracking-tighter">R$ {operationalCost.toLocaleString()}</p>
          <div className="mt-6 flex items-center gap-2 text-red-400 text-[10px] font-black uppercase">
            <ArrowDownRight className="w-4 h-4" /> Baseado em {tasks.reduce((s,t) => s+(t.timeSpent||0), 0)}h Registradas
          </div>
        </div>

        <div className="bg-slate-900 border border-emerald-500/30 p-8 rounded-[48px] shadow-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-all"><PieChartIcon className="w-12 h-12" /></div>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Margem de Contribuição</p>
          <p className="text-4xl font-black text-emerald-400 italic tracking-tighter">{margin.toFixed(1)}%</p>
          <div className="mt-6 flex items-center gap-2 text-emerald-400 text-[10px] font-black uppercase">
            Eficiência Máxima Detectada
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="bg-slate-950/40 border border-slate-800 p-12 rounded-[56px] shadow-2xl">
          <h3 className="text-xl font-black text-white italic uppercase tracking-widest mb-10 flex items-center gap-4">
             <PieChartIcon className="w-6 h-6 text-blue-500" /> Distribuição Financeira
          </h3>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={80}
                  outerRadius={120}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', borderRadius: '16px', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-8 mt-6">
            {chartData.map(c => (
              <div key={c.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }}></div>
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{c.name}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-950/40 border border-slate-800 p-12 rounded-[56px] shadow-2xl">
          <h3 className="text-xl font-black text-white italic uppercase tracking-widest mb-8 flex items-center gap-4">
             <TrendingUp className="w-6 h-6 text-emerald-500" /> ROI por Pipeline
          </h3>
          <div className="space-y-6">
             {['trafego', 'desenvolvimento', 'prospeccao'].map(pid => {
               const pTasks = tasks.filter(t => t.pipelineId === pid);
               const pCost = pTasks.reduce((s,t) => s+((t.timeSpent||0)*250), 0);
               return (
                 <div key={pid} className="p-6 bg-slate-900/50 rounded-3xl border border-slate-800">
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-[11px] font-black text-white uppercase italic">{pid}</p>
                      <p className="text-[10px] font-bold text-slate-500">Custo: R$ {pCost.toLocaleString()}</p>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full border border-slate-800 overflow-hidden">
                       <div className="h-full bg-blue-600" style={{ width: `${Math.min(100, (pCost/10000)*100)}%` }}></div>
                    </div>
                 </div>
               )
             })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CashflowHQ;
