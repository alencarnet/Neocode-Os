
import React, { useState } from 'react';
import { FileCode, Search, Plus, FileText, Image as ImageIcon, Link as LinkIcon, Download, Trash2 } from 'lucide-react';

const INITIAL_ASSETS = [
  { id: 'a1', name: 'Contrato_Master_Enterprise.pdf', type: 'PDF', size: '1.2MB', uploadedBy: 'Illan', createdAt: '2023-10-12', category: 'Legal' },
  { id: 'a2', name: 'Logotipo_Vetor_HighRes.svg', type: 'IMAGE', size: '450KB', uploadedBy: 'Felipe', createdAt: '2023-10-14', category: 'Brand' },
  { id: 'a3', name: 'Briefing_Estrategico_Meta.docx', type: 'DOC', size: '890KB', uploadedBy: 'Alencar', createdAt: '2023-10-15', category: 'Marketing' },
  { id: 'a4', name: 'Acesso_Repositorio_Core.link', type: 'LINK', url: 'https://github.com/neocode', uploadedBy: 'Felipe', createdAt: '2023-10-16', category: 'Dev' },
];

const AssetVault: React.FC = () => {
  const [assets, setAssets] = useState(INITIAL_ASSETS);
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddAsset = () => {
    const name = prompt("Nome do Ativo:");
    if (!name) return;
    const newAsset = { id: Math.random().toString(36).substr(2, 9), name, type: 'DOC' as any, size: '0KB', uploadedBy: 'Alencar', createdAt: new Date().toISOString().split('T')[0], category: 'Geral' };
    setAssets([...assets, newAsset]);
  };

  const filtered = assets.filter(a => (filter === 'ALL' || a.type === filter) && a.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-8 duration-700 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div><h2 className="text-5xl font-black text-white italic tracking-tighter uppercase leading-none mb-3">Asset Vault OS</h2><p className="text-slate-500 text-[11px] font-black uppercase tracking-[0.5em] px-1 flex items-center gap-3"><FileCode className="w-4 h-4 text-blue-500" /> Repositório Central de Ativos</p></div>
        <button onClick={handleAddAsset} className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-3xl font-black text-[10px] uppercase transition-all shadow-2xl border-b-4 border-blue-800 flex items-center gap-3"><Plus className="w-5 h-5" /> Upload</button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-[56px] overflow-hidden shadow-2xl">
        <div className="p-8 border-b border-slate-800 flex flex-wrap items-center justify-between gap-6 bg-slate-950/40">
           <div className="relative flex-1 max-w-md"><Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600" /><input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-14 pr-6 py-4 text-xs font-black text-white outline-none" placeholder="Buscar Ativos..." /></div>
           <div className="flex gap-2">{['ALL', 'PDF', 'IMAGE', 'DOC', 'LINK'].map(t => (<button key={t} onClick={() => setFilter(t)} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border ${filter === t ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-950 text-slate-500 border-slate-800'}`}>{t === 'ALL' ? 'Todos' : t}</button>))}</div>
        </div>

        <div className="p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {filtered.map(asset => (
            <div key={asset.id} className="bg-slate-950 border border-slate-800 rounded-[48px] p-10 group hover:border-blue-500/40 transition-all relative overflow-hidden shadow-xl">
              <div className="flex justify-between items-start mb-8"><div className="p-5 bg-slate-900 rounded-3xl border border-slate-800 group-hover:bg-blue-600/10">{asset.type === 'PDF' && <FileText className="w-8 h-8 text-red-500" />}{asset.type === 'IMAGE' && <ImageIcon className="w-8 h-8 text-emerald-500" />}{asset.type === 'DOC' && <FileText className="w-8 h-8 text-blue-500" />}{asset.type === 'LINK' && <LinkIcon className="w-8 h-8 text-purple-500" />}</div><button onClick={() => setAssets(assets.filter(a => a.id !== asset.id))} className="p-3 text-slate-800 hover:text-red-500 bg-slate-900 border border-slate-800 rounded-xl"><Trash2 className="w-4 h-4" /></button></div>
              <h4 className="text-[15px] font-black text-white italic uppercase tracking-tighter line-clamp-2 leading-tight mb-3">{asset.name}</h4>
              <p className="text-[10px] text-slate-600 font-black uppercase mb-10">{asset.category} • {asset.size}</p>
              <div className="flex items-center justify-between pt-8 border-t border-slate-900"><div className="flex items-center gap-4"><div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-[12px] font-black text-slate-500 uppercase italic">{asset.uploadedBy[0]}</div><div><p className="text-[9px] text-slate-400 font-black uppercase italic">{asset.uploadedBy}</p><p className="text-[8px] text-slate-600 font-bold uppercase">{asset.createdAt}</p></div></div><button className="p-4 bg-slate-900 rounded-2xl hover:bg-blue-600 text-slate-500 hover:text-white transition-all"><Download className="w-5 h-5" /></button></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AssetVault;
