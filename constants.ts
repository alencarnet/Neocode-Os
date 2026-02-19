
import { User, Task, CalendarEvent, KanbanColumn, Client, Pipeline } from './types';

export const SOCIOS: User[] = [
  { 
    id: '2', 
    name: 'Illan', 
    fullName: 'Illan Negreiros', 
    email: 'illan@neocode.com', 
    role: 'SUPER_ADMIN', 
    position: 'CEO & Co-fundador', 
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&q=80' 
  },
  { 
    id: '3', 
    name: 'Felipe', 
    fullName: 'Felipe Borges', 
    email: 'felipe@neocode.com', 
    role: 'SUPER_ADMIN', 
    position: 'CTO & Co-fundador', 
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop'
  },
  { 
    id: '1', 
    name: 'Alencar', 
    fullName: 'Alencar Neto', 
    email: 'alencar@neocode.com', 
    role: 'SUPER_ADMIN', 
    position: 'CMO', 
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop'
  }
];

export const INITIAL_PIPELINES: Pipeline[] = [
  { id: 'trafego', name: 'Funil Tráfego Pago', description: 'Gestão de anúncios e performance.' },
  { id: 'prospeccao', name: 'Prospecção Ativa', description: 'Aquisição de novos clientes e parcerias.' },
  { id: 'desenvolvimento', name: 'Core Dev Ops', description: 'Ciclo de desenvolvimento de software.' }
];

export const INITIAL_COLUMNS: KanbanColumn[] = [
  { id: 'TODO', title: 'A Fazer', color: 'bg-slate-400' },
  { id: 'IN_PROGRESS', title: 'Em Andamento', color: 'bg-blue-500' },
  { id: 'DONE', title: 'Concluído', color: 'bg-emerald-500' },
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Análise de Infraestrutura HQ',
    description: 'Revisar logs de segurança e performance do sistema NeoCode OS.',
    status: 'IN_PROGRESS',
    priority: 'HIGH',
    assigneeId: '2',
    ownerId: '3', // Felipe é o dono, Illan é o responsável
    dueDate: new Date().toISOString(),
    createdAt: new Date().toISOString(),
    type: 'OPERATIONAL',
    pipelineId: 'desenvolvimento',
    tags: ['Infra', 'Segurança'],
    estimatedHours: 4,
    timeSpent: 2,
    comments: []
  },
  {
    id: 't2',
    title: 'Campanha Meta Ads - Q3',
    description: 'Ajustar criativos e público-alvo para o novo lançamento.',
    status: 'TODO',
    priority: 'MEDIUM',
    assigneeId: '1',
    ownerId: '2', // Illan é o dono, Alencar é o responsável
    dueDate: new Date(Date.now() + 86400000).toISOString(),
    createdAt: new Date().toISOString(),
    type: 'OPERATIONAL',
    pipelineId: 'trafego',
    tags: ['Marketing', 'Ads'],
    estimatedHours: 10,
    comments: []
  }
];

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'e1',
    title: 'Board Meeting - NeoCode',
    start: new Date().toISOString(),
    end: new Date(Date.now() + 3600000).toISOString(),
    description: 'Reunião mensal de alinhamento estratégico.'
  }
];

export const INITIAL_CLIENTS: Client[] = [
  { id: 'c1', name: 'João Silva', company: 'Tech Hub', email: 'joao@techhub.com', status: 'ACTIVE', projectValue: 15000, portalToken: 'token-techhub-77' },
  { id: 'c2', name: 'Maria Souza', company: 'Digital Art', email: 'maria@dart.io', status: 'LEAD', projectValue: 8000, portalToken: 'token-digital-01' },
  { id: 'c3', name: 'Carlos Lima', company: 'Logix Co', email: 'carlos@logix.com', status: 'PAUSED', projectValue: 22000, portalToken: 'token-logix-99' },
];
