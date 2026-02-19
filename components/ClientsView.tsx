
import React from 'react';
import { Client } from '../types';
import { UserPlus, Search, MoreHorizontal, DollarSign, Target, CheckCircle2, Link as LinkIcon, Share2 } from 'lucide-react';

const INITIAL_CLIENTS: Client[] = [
  { id: 'c1', name: 'João Silva', company: 'Tech Hub', email: 'joao@techhub.com', status: 'ACTIVE', projectValue: 15000, portalToken: 'token-techhub-77' },
  { id: 'c2', name: 'Maria Souza', company: 'Digital Art', email: 'maria@dart.io', status: 'LEAD', projectValue: 8000, portalToken: 'token-digital-01' },
  { id: 'c3', name: 'Carlos Lima', company: 'Logix Co', email: 'carlos@logix.com', status: 'PAUSED', projectValue: 22000, portalToken: 'token-logix-99' },
];

const ClientsView: React.FC = () => {
  const copyPortalLink = (token: string) => {
    const url = `${window.location.origin}${window.location.pathname}?clientToken=${token}`;
    navigator.clipboard.writeText(url);
    alert("Link do Portal do Parceiro copiado com sucesso, senhor.");
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black text-white italic uppercase tracking-tighter">Gestão de Clientes (CRM)</h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] px-1">Faturamento e Protocolos de Transparência</p>
        </div>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center gap-3 shadow-xl border-b-4 border-blue-800 transition-all active:scale-95">
          <UserPlus className="w-5 h-5" /> Novo Cliente
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] shadow-2xl group hover:border-emerald-500/20 transition-all">
          <div className="flex items-center gap-3 text-emerald-400 mb-4">
            <DollarSign className="w-6 h-6" />
            <span className="text-[10px] font-black uppercase tracking-widest">Receita Sob Gestão</span>
          </div>
          <p className="text-4xl font-black text-white italic tracking-tighter">R$ 45.000</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] shadow-2xl group hover:border-blue-500/20 transition-all">
          <div className="flex items-center gap-3 text-blue-400 mb-4">
            <Target className="w-6 h-6" />
            <span className="text-[10px] font-black uppercase tracking-widest">Leads Qualificados</span>
          </div>
          <p className="text-4xl font-black text-white italic tracking-tighter">08</p>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-8 rounded-[40px] shadow-2xl group hover:border-purple-500/20 transition-all">
          <div className="flex items-center gap-3 text-purple-400 mb-4">
            <CheckCircle2 className="w-6 h-6" />
            <span className="text-[10px] font-black uppercase tracking-widest">Milestones Batidos</span>
          </div>
          <p className="text-4xl font-black text-white italic tracking-tighter">14</p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-[48px] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-slate-800 flex items-center gap-6 bg-slate-950/40">
          <div className="relative flex-1">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" />
            <input className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-14 pr-6 py-4 text-xs font-black text-white outline-none focus:ring-4 focus:ring-blue-500/5 placeholder:text-slate-800 italic uppercase" placeholder="Rastrear contrato ou parceiro..." />
          </div>
        </div>
        <table className="w-full text-left">
          <thead className="bg-slate-800/30">
            <tr>
              <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Ecossistema Parceiro</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Status Protocolo</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest">Valor do Projeto</th>
              <th className="px-8 py-6 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Portal Externo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {INITIAL_CLIENTS.map(client => (
              <tr key={client.id} className="hover:bg-slate-800/30 transition-colors group">
                <td className="px-8 py-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-center text-blue-500 font-black text-lg italic shadow-inner">
                      {client.company[0]}
                    </div>
                    <div>
                      <p className="text-sm font-black text-white uppercase italic tracking-tighter leading-none mb-1 group-hover:text-blue-400 transition-colors">{client.name}</p>
                      <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest">{client.company}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-8">
                  <span className={`text-[9px] font-black px-3 py-1.5 rounded-lg border uppercase tracking-widest ${
                    client.status === 'ACTIVE' ? 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20' :
                    client.status === 'LEAD' ? 'text-blue-400 bg-blue-400/10 border-blue-400/20' :
                    'text-orange-400 bg-orange-400/10 border-orange-400/20'
                  }`}>
                    {client.status}
                  </span>
                </td>
                <td className="px-8 py-8 text-sm font-black text-slate-300 italic tracking-tighter">
                  {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(client.projectValue)}
                </td>
                <td className="px-8 py-8 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button 
                      onClick={() => copyPortalLink(client.portalToken || client.id)}
                      className="p-4 bg-blue-600/10 text-blue-400 border border-blue-500/20 rounded-2xl hover:bg-blue-600 hover:text-white transition-all shadow-xl group/btn active:scale-90"
                      title="Copiar Link de Acesso Direto"
                    >
                      <Share2 className="w-5 h-5 group-hover/btn:rotate-12 transition-transform" />
                    </button>
                    <button className="p-4 text-slate-600 hover:text-white transition-colors bg-slate-900 border border-slate-800 rounded-2xl">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ClientsView;
