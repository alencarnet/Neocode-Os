
export type UserRole = 'SUPER_ADMIN' | 'ADMIN' | 'CLIENT';
export type Theme = 'dark' | 'light';
export type EventStatus = 'PENDING' | 'ACCEPTED' | 'DECLINED';

export interface User {
  id: string;
  name: string;
  fullName: string;
  email: string;
  role: UserRole;
  position: string;
  avatar: string;
  hourlyRate?: number;
}

export type TaskStatus = string;
export type TaskType = 'OPERATIONAL' | 'INTERNAL';

// Added Comment interface for task discussion logs
export interface Comment {
  id: string;
  userId: string;
  text: string;
  timestamp: string;
}

// Added SubTask interface for checklist management
export interface SubTask {
  id: string;
  text: string;
  completed: boolean;
  completedAt?: string;
}

export interface ActivityLog {
  id: string;
  userId: string;
  action: string;
  timestamp: string;
  type: 'TASK' | 'CALENDAR' | 'SYSTEM' | 'CLIENT' | 'CHAT' | 'FINANCIAL';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: 'LOW' | 'MEDIUM' | 'HIGH';
  assigneeId: string;
  ownerId: string;
  dueDate: string;
  createdAt: string;
  type: TaskType;
  pipelineId?: string;
  tags?: string[];
  estimatedHours?: number;
  timeSpent?: number;
  comments?: Comment[];
  subtasks?: SubTask[];
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  status: 'ACTIVE' | 'LEAD' | 'PAUSED';
  projectValue: number;
  portalToken?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: string;
  end: string;
  description?: string;
  location?: string;
  assigneeId?: string; // Agente Responsável (quem executa)
  ownerId?: string;    // Proprietário (quem demanda)
  status?: EventStatus;
}

export interface AppNotification {
  id: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  time: string;
  type: 'TASK' | 'CALENDAR' | 'CLIENT' | 'CHAT' | 'SYSTEM';
  actionTab?: string;
}

export interface ChatMessage {
  id: string;
  userId: string;
  text: string;
  timestamp: string;
  targetId?: string;
}

export interface ChatChannel {
  id: string;
  name: string;
  isPrivate: boolean;
}

export interface Pipeline {
  id: string;
  name: string;
  description: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
  color: string;
}

// Added OKR interface for strategic objective tracking
export interface OKR {
  id: string;
  title: string;
  objective: string;
  progress: number;
  status: 'ON_TRACK' | 'AT_RISK' | 'BEHIND';
  ownerId: string;
}

// Added AutomationRule interface for Trigger Protocol logic
export interface AutomationRule {
  id: string;
  name: string;
  triggerEvent: string;
  thresholdHours?: number;
  action: string;
  targetUserId: string;
  isActive: boolean;
}

// Added WikiEntry interface for internal SOP documentation
export interface WikiEntry {
  id: string;
  title: string;
  content: string;
  category: string;
  lastUpdated: string;
  updatedBy: string;
}
