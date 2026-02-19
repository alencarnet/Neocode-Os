
import React, { useState } from 'react';
import { WikiEntry } from '../types';
import { BookOpen, Search, Plus, ChevronRight, FileText, Shield, Edit3, X, Save } from 'lucide-react';

const INITIAL_WIKI: WikiEntry[] = [
  { id: 'w1', title: 'Onboarding Cliente Enterprise', content: 'Protocolos de segurança e integração para novos grandes contratos baseados em compliance internacional.', category: 'SOP', lastUpdated: '2023-11-20', updatedBy: 'Illan' },
  { id: 'w2', title: 'Guia de Marca v2.5', content: 'Manual de identidade visual NeoCode para campanhas de alto impacto.', category: 'BRAND', lastUpdated: '2023-11-22', updatedBy: 'Alencar' },
  { id: 'w3', title: 'Arquitetura Core Dev', content: 'Documentação do boilerplate e CI/CD interno.', category: 'TECH', lastUpdated: '2023-11-25', updatedBy: 'Felipe' },
];

const NeoCodeWiki: React.FC = () => {
  const [entries, setEntries] = useState(INITIAL_WIKI);
  const [selectedEntry, setSelectedEntry] = useState<WikiEntry | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = entries.filter(e => e.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-8 animate-in fade-in duration-1000 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div><h2 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none mb-3">Wiki OS</h2><p className="text-slate-500 text-[11px] font-black uppercase tracking-[0.5em] px-1 flex items-center gap-3"><BookOpen className="w-4 h-4 text-blue-500" /> Protocolos e SOPs</p></div>
        <button onClick={() => { const t = prompt("Título:"); if(t) setEntries([{ id: Math.random().toString(), title: t, content: '', category: 'SOP', lastUpdated: 'Hoje', updatedBy: 'Admin' }, ...entries]) }} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-3xl font-black text-[10px] uppercase shadow-2xl border-b-4 border-blue-800 flex items-center gap-3"><Plus className="w-5 h-5" /> Novo Documento</button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-4">
           <div className="relative"><Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" /><input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-12 pr-4 py-4 text-xs font-bold text-white outline-none" placeholder="Buscar SOP..." /></div>
           <div className="p-8 bg-slate-900 border border-slate-800 rounded-[40px] space-y-3 shadow-xl"><h4 className="text-[10px] font-black text-slate-700 uppercase italic px-2 mb-6">Categorias</h4>{['SOPs Técnicos', 'Branding', 'Diretoria'].map(cat => (<button key={cat} className="w-full text-left px-6 py-4 rounded-2xl hover:bg-slate-800 text-[12px] font-black uppercase text-slate-500 hover:text-blue-400 transition-all italic">{cat}</button>))}</div>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
           {filtered.map(entry => (
             <div key={entry.id} onClick={() => { setSelectedEntry(entry); setIsEditing(false); }} className="bg-slate-900 border border-slate-800 p-10 rounded-[56px] hover:border-blue-500 transition-all cursor-pointer group shadow-2xl relative">
                <div className="flex justify-between items-start mb-12"><div className={`p-5 rounded-2xl border ${entry.category === 'TECH' ? 'bg-blue-500/10 text-blue-400' : 'bg-emerald-500/10 text-emerald-400'}`}>{entry.category === 'TECH' ? <Shield className="w-8 h-8" /> : <FileText className="w-8 h-8" />}</div><Edit3 className="w-6 h-6 text-slate-800 group-hover:text-blue-500" /></div>
                <h3 className="text-2xl font-black text-white italic uppercase tracking-tighter mb-5 leading-none group-hover:text-blue-400">{entry.title}</h3>
                <p className="text-sm text-slate-500 italic mb-12 line-clamp-3">{entry.content}</p>
                <div className="flex justify-between items-center pt-10 border-t border-slate-800"><div className="flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center text-[12px] font-black text-slate-500 uppercase italic">{entry.updatedBy[0]}</div><div><p className="text-[10px] font-black text-slate-400 uppercase italic">{entry.updatedBy}</p><span className="text-[8px] font-bold text-slate-700 uppercase">{entry.lastUpdated}</span></div></div><ChevronRight className="w-6 h-6 text-slate-800 group-hover:translate-x-2" /></div>
             </div>
           ))}
        </div>
      </div>

      {selectedEntry && (
        <div className="fixed inset-0 z-[100] bg-[#020617]/95 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in"><div className="bg-slate-900 border border-slate-800 w-full max-w-5xl h-[85vh] rounded-[64px] flex flex-col shadow-2xl overflow-hidden">
           <div className="p-10 border-b border-slate-800 bg-slate-950/40 flex justify-between items-center"><div className="flex items-center gap-6"><div className="p-4 bg-blue-600/10 rounded-2xl"><FileText className="w-8 h-8 text-blue-500" /></div><div><h2 className="text-2xl font-black text-white italic uppercase tracking-tighter leading-none">{selectedEntry.title}</h2><p className="text-[10px] text-slate-600 font-black uppercase mt-2">NeoCode Wiki Framework</p></div></div><div className="flex gap-4">{isEditing ? (<button onClick={() => { setEntries(entries.map(e => e.id === selectedEntry.id ? selectedEntry : e)); setIsEditing(false); }} className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase shadow-xl hover:bg-emerald-500"><Save className="w-5 h-5 inline mr-2" /> Salvar</button>) : (<button onClick={() => setIsEditing(true)} className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-black text-[10px] uppercase shadow-xl hover:bg-blue-500"><Edit3 className="w-5 h-5 inline mr-2" /> Editar</button>)}<button onClick={() => setSelectedEntry(null)} className="p-4 bg-slate-800 text-slate-500 hover:text-white rounded-2xl border border-slate-700"><X className="w-6 h-6" /></button></div></div>
           <div className="flex-1 p-16 overflow-y-auto custom-scrollbar">{isEditing ? (<textarea value={selectedEntry.content} onChange={(e) => setSelectedEntry({...selectedEntry, content: e.target.value})} className="w-full h-full bg-transparent text-slate-200 text-xl font-medium italic leading-relaxed outline-none resize-none" autoFocus />) : (<div className="prose prose-invert max-w-none"><p className="text-2xl text-slate-300 font-medium italic leading-relaxed whitespace-pre-wrap">{selectedEntry.content}</p></div>)}</div>
        </div></div>
      )}
    </div>
  );
};

export default NeoCodeWiki;
