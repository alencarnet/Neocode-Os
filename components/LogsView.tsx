
import React from 'react';
import { ActivityLog, User } from '../types';
import { Search, Filter, Terminal, ShieldAlert, Cpu } from 'lucide-react';

interface LogsViewProps {
  logs: ActivityLog[];
  users: User[];
}

const LogsView: React.FC<LogsViewProps> = ({ logs, users }) => {
  const getUser = (id: string) => users.find(u => u.id === id);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-white">Logs de Auditoria</h2>
          <p className="text-slate-400 text-sm">Rastreabilidade completa de todas as ações no NeoCode OS</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Pesquisar logs..." 
              className="bg-slate-900 border border-slate-800 text-slate-200 pl-10 pr-4 py-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 w-64"
            />
          </div>
          <button className="bg-slate-800 border border-slate-700 text-slate-300 p-2 rounded-xl hover:bg-slate-700">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-800/50 border-b border-slate-800">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Usuário</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Ação</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Tipo</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {logs.map((log) => {
              const user = getUser(log.userId);
              return (
                <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={user?.avatar} alt={user?.name} className="w-8 h-8 rounded-full border border-slate-700" />
                      <div>
                        <p className="text-sm font-medium text-white">{user?.name}</p>
                        <p className="text-xs text-slate-500">{user?.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-300">{log.action}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      log.type === 'TASK' ? 'bg-blue-500/10 text-blue-400' :
                      log.type === 'CALENDAR' ? 'bg-purple-500/10 text-purple-400' :
                      'bg-slate-500/10 text-slate-400'
                    }`}>
                      {log.type === 'TASK' && <Terminal className="w-3 h-3" />}
                      {log.type === 'CALENDAR' && <Cpu className="w-3 h-3" />}
                      {log.type === 'SYSTEM' && <ShieldAlert className="w-3 h-3" />}
                      {log.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-sm text-slate-500">
                      {new Date(log.timestamp).toLocaleString('pt-BR')}
                    </p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {logs.length === 0 && (
          <div className="py-20 text-center text-slate-600">
            Nenhum log registrado ainda.
          </div>
        )}
      </div>
    </div>
  );
};

export default LogsView;
