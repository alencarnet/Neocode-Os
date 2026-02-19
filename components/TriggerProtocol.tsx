
import React, { useState } from 'react';
import { AutomationRule, User } from '../types';
import { Zap, Plus, Trash2, Power, Bell, Clock, ShieldAlert } from 'lucide-react';

interface TriggerProtocolProps {
  users: User[];
}

const TriggerProtocol: React.FC<TriggerProtocolProps> = ({ users }) => {
  const [rules, setRules] = useState<AutomationRule[]>([
    { id: 'r1', name: 'Alerta de Estagnação', triggerEvent: 'STAGNANT', thresholdHours: 48, action: 'NOTIFY', targetUserId: '1', isActive: true },
    { id: 'r2', name: 'Escalação Crítica', triggerEvent: 'PRIORITY_UP', action: 'ALERT', targetUserId: '2', isActive: false },
    { id: 'r3', name: 'Protocolo de Conclusão', triggerEvent: 'STATUS_CHANGE', action: 'NOTIFY', targetUserId: '3', isActive: true },
  ]);

  const toggleRule = (id: string) => setRules(rules.map(r => r.id === id ? { ...r, isActive: !r.isActive } : r));

  return (
    <div className="space-y-8 animate-in slide-in-from-right duration-700 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div><h2 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none mb-3">Trigger Protocol OS</h2><p className="text-slate-500 text-[11px] font-black uppercase tracking-[0.5em] px-1 flex items-center gap-3"><Zap className="w-4 h-4 text-yellow-400" /> Automação de Fluxo Proativa</p></div>
        <button onClick={() => { const n = prompt("Nome:"); if(n) setRules([...rules, { id: Math.random().toString(), name: n, triggerEvent: 'STATUS', action: 'NOTIFY', targetUserId: users[0].id, isActive: true }]) }} className="bg-yellow-500 hover:bg-yellow-600 text-slate-950 px-10 py-6 rounded-[32px] font-black text-[12px] uppercase transition-all shadow-2xl border-b-4 border-yellow-700 flex items-center gap-4"><Plus className="w-6 h-6" /> Criar Trigger</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {rules.map((rule) => (
          <div key={rule.id} className={`p-12 rounded-[64px] border transition-all relative overflow-hidden group ${rule.isActive ? 'bg-slate-900 border-yellow-500/20 shadow-2xl' : 'bg-slate-900/40 border-slate-800 opacity-50 grayscale'}`}>
            <div className="flex justify-between items-start mb-14 relative z-10"><div className={`p-6 rounded-[28px] border ${rule.isActive ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400' : 'bg-slate-800 border-slate-700 text-slate-600'}`}><Zap className="w-10 h-10" /></div><div className="flex gap-4"><button onClick={() => toggleRule(rule.id)} className={`p-5 rounded-2xl transition-all border ${rule.isActive ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-xl' : 'bg-slate-800 text-slate-600 border-slate-700'}`}><Power className="w-6 h-6" /></button><button onClick={() => setRules(rules.filter(r => r.id !== rule.id))} className="p-5 bg-red-500/10 text-red-500 border border-red-500/20 rounded-2xl"><Trash2 className="w-6 h-6" /></button></div></div>
            <h3 className="text-3xl font-black text-white italic uppercase mb-6 relative z-10">{rule.name}</h3>
            <div className="space-y-6 p-10 bg-slate-950/80 rounded-[40px] border border-slate-800/60 relative z-10"><div className="flex items-center gap-6"><div className="text-[11px] font-black text-slate-600 uppercase italic min-w-[100px]">Gatilho</div><div className="flex items-center gap-3 bg-slate-900 px-6 py-2.5 rounded-2xl border border-slate-800"><Clock className="w-4 h-4 text-blue-500" /><span className="text-[11px] font-black text-blue-400 uppercase italic">{rule.triggerEvent} {rule.thresholdHours ? `(${rule.thresholdHours}h)` : ''}</span></div></div><div className="flex items-center gap-6"><div className="text-[11px] font-black text-slate-600 uppercase italic min-w-[100px]">Ação</div><div className="flex items-center gap-3 bg-slate-900 px-6 py-2.5 rounded-2xl border border-slate-800"><Bell className="w-4 h-4 text-yellow-500" /><span className="text-[11px] font-black text-yellow-400 uppercase italic">{rule.action}</span></div></div></div>
            <div className="absolute bottom-0 right-0 p-12 opacity-0 group-hover:opacity-5 transition-all duration-1000 -rotate-12 translate-x-4 translate-y-4"><ShieldAlert className="w-48 h-48 text-yellow-500" /></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TriggerProtocol;
