
import React, { useState, useEffect, useRef } from 'react';
import { User } from '../types';
import { Camera, Shield, Save, UserPlus, Trash2, RefreshCw, Link as LinkIcon } from 'lucide-react';

interface SettingsViewProps {
  currentUser: User;
  onUpdateUser: (updatedUser: Partial<User>) => void;
  users: User[];
  onAddUser: (user: User) => void;
}

const SettingsView: React.FC<SettingsViewProps> = ({ currentUser, onUpdateUser, users, onAddUser }) => {
  const [avatarUrl, setAvatarUrl] = useState(currentUser.avatar);
  const [fullName, setFullName] = useState(currentUser.fullName);
  const [position, setPosition] = useState(currentUser.position);
  const [newUserData, setNewUserData] = useState({ name: '', email: '', position: '', fullName: '' });
  const [isUpdating, setIsUpdating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setAvatarUrl(currentUser.avatar);
    setFullName(currentUser.fullName);
    setPosition(currentUser.position);
  }, [currentUser]);

  const handleSaveProfile = () => {
    setIsUpdating(true);
    setTimeout(() => {
        onUpdateUser({ avatar: avatarUrl, fullName, position });
        setIsUpdating(false);
        alert("Perfil de Colaborador atualizado no OS. Identidade sincronizada.");
    }, 800);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  const handleCreateUser = () => {
    if (!newUserData.name || !newUserData.email) return;
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: newUserData.name,
      fullName: newUserData.fullName || newUserData.name,
      email: newUserData.email,
      role: 'ADMIN',
      position: newUserData.position || 'Colaborador Operacional',
      avatar: `https://api.dicebear.com/9.x/avataaars/svg?seed=${newUserData.name}&backgroundColor=f1f5f9`
    };
    onAddUser(user);
    setNewUserData({ name: '', email: '', position: '', fullName: '' });
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in slide-in-from-right duration-500 pb-20 lg:pb-0">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-slate-800 pb-8 gap-4">
        <div>
          <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase leading-none">Painel de Controle OS</h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.4em] mt-3">Sincronização de Identidade NeoCode</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Perfil Atual */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-10 flex flex-col items-center text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
            
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleFileChange} 
              className="hidden" 
              accept="image/*" 
            />

            <div className="relative mb-8 group cursor-pointer" onClick={triggerFileInput}>
              <div className="w-48 h-48 rounded-[52px] border-4 border-slate-800 shadow-[0_30px_60px_rgba(0,0,0,0.6)] overflow-hidden bg-slate-950 flex items-center justify-center transition-all duration-500 group-hover:scale-105 group-hover:border-blue-500/50">
                <img 
                  src={avatarUrl} 
                  className="w-full h-full object-cover" 
                  alt="Avatar Colaborador"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://api.dicebear.com/9.x/initials/svg?seed=${fullName}`;
                  }}
                />
              </div>
              <div className="absolute -bottom-3 -right-3 bg-blue-600 p-4 rounded-2xl border-4 border-slate-900 shadow-xl group-hover:rotate-6 group-hover:scale-110 transition-all">
                <Camera className="w-6 h-6 text-white" />
              </div>
            </div>

            <div className="w-full space-y-6 text-left">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase block tracking-[0.3em] px-1">Identidade Completa</label>
                <input 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl px-6 py-4 text-sm font-bold text-white outline-none focus:ring-4 focus:ring-blue-500/10 transition-all hover:border-slate-600" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase block tracking-[0.3em] px-1">Cargo / Posição</label>
                <input 
                  value={position}
                  onChange={(e) => setPosition(e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl px-6 py-4 text-sm font-bold text-white outline-none focus:ring-4 focus:ring-blue-500/10 transition-all hover:border-slate-600" 
                />
              </div>
              
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase block tracking-[0.3em] px-1">Link Direto da Foto (Avatar)</label>
                <div className="relative">
                  <LinkIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-600" />
                  <input 
                    value={avatarUrl.startsWith('data:') ? 'Imagem carregada localmente' : avatarUrl}
                    onChange={(e) => setAvatarUrl(e.target.value)}
                    readOnly={avatarUrl.startsWith('data:')}
                    className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl pl-12 pr-6 py-4 text-[10px] text-slate-500 font-mono outline-none focus:ring-4 focus:ring-blue-500/10 transition-all" 
                    placeholder="https://..."
                  />
                  {avatarUrl.startsWith('data:') && (
                    <button 
                      onClick={() => setAvatarUrl(currentUser.avatar)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-black text-red-500 uppercase tracking-widest bg-red-500/10 px-2 py-1 rounded"
                    >
                      Resetar
                    </button>
                  )}
                </div>
              </div>

              <button 
                onClick={handleSaveProfile} 
                disabled={isUpdating}
                className="w-full bg-blue-600 hover:bg-blue-700 py-6 rounded-3xl font-black text-xs uppercase tracking-[0.3em] flex items-center justify-center gap-4 transition-all shadow-2xl shadow-blue-600/20 active:scale-[0.97] disabled:opacity-50"
              >
                {isUpdating ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                Autenticar Alterações
              </button>
            </div>
          </div>
        </div>

        {/* Gestão de Equipe */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-slate-900 border border-slate-800 rounded-[40px] p-8 lg:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-emerald-500 to-emerald-700"></div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4">
              <div>
                 <h3 className="text-xl font-black text-white flex items-center gap-3 italic uppercase tracking-tighter leading-none">
                    <Shield className="w-7 h-7 text-emerald-500" /> Rede de Colaboradores
                 </h3>
                 <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2 px-1">Colaboradores ativos no terminal OS</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
              {users.map(u => (
                <div key={u.id} className="flex items-center justify-between p-5 bg-slate-950/60 rounded-[28px] border border-slate-800 hover:border-blue-500/30 transition-all group hover:bg-slate-900/80">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                       <img src={u.avatar} className="w-12 h-12 rounded-2xl border border-slate-800 shadow-xl object-cover" />
                       <div className="absolute -bottom-1 -right-1 w-3.5 h-3.5 bg-emerald-500 border-2 border-slate-950 rounded-full online-pulse"></div>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-black text-white uppercase tracking-tight leading-none mb-1.5 group-hover:text-blue-400 transition-colors truncate">{u.name}</p>
                      <p className="text-[8px] text-slate-600 font-black uppercase tracking-[0.2em] truncate">{u.position}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#020617] p-8 lg:p-10 rounded-[36px] border border-slate-800/60 shadow-inner">
               <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-blue-600/10 rounded-2xl border border-blue-500/10"><UserPlus className="w-6 h-6 text-blue-500" /></div>
                  <div>
                    <h4 className="text-sm font-black uppercase text-white tracking-[0.3em] italic leading-none">Integrar Novo Colaborador</h4>
                    <p className="text-[9px] text-slate-600 font-bold uppercase mt-1.5 tracking-widest">Gerar credenciais de acesso OS</p>
                  </div>
               </div>
               
               <div className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input 
                        value={newUserData.name}
                        onChange={(e) => setNewUserData({...newUserData, name: e.target.value})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-5 text-xs font-bold text-white outline-none focus:ring-4 focus:ring-blue-500/5 transition-all" 
                        placeholder="Nome Operacional" 
                    />
                    <input 
                        value={newUserData.email}
                        onChange={(e) => setNewUserData({...newUserData, email: e.target.value})}
                        className="w-full bg-slate-900 border border-slate-800 rounded-2xl p-5 text-xs font-bold text-white outline-none focus:ring-4 focus:ring-blue-500/5 transition-all" 
                        placeholder="colaborador@neocode.com" 
                    />
                  </div>
                  
                  <button onClick={handleCreateUser} className="w-full bg-slate-800 hover:bg-slate-700 text-white py-5 rounded-[28px] text-[10px] font-black uppercase tracking-[0.4em] transition-all border border-slate-700 shadow-2xl active:scale-95 group">
                    Habilitar Credencial <span className="text-blue-500 group-hover:pl-2 transition-all">+</span>
                  </button>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;
