// FIX: Import React to resolve 'Cannot find namespace React' error.
import React from 'react';

export type TaskStatus = 'pending' | 'in_progress' | 'completed';
export type TaskPriority = 'high' | 'medium' | 'low';
export type SyncStatus = 'idle' | 'syncing' | 'success' | 'error';
export type ProjectStatus = 'Completed' | 'In Progress' | 'Needs Review';
export type AppView = 'projects' | 'dashboard' | 'support' | 'templates' | 'agents' | 'settings' | 'integrations';


export interface Task {
  id: string;
  description: string;
  priority: TaskPriority;
  status: TaskStatus;
}

export interface SiteReport {
  date: string;
  crew_details: string[];
  tasks: Task[];
  issues_or_incidents: string;
  weather_conditions: string;
  summary: string;
}

export interface Project {
    id: string;
    name: string;
    lastUpdated: string;
    status: ProjectStatus;
    report: SiteReport | null;
}

export type AnalysisMode = 'fast' | 'standard' | 'deep';

export interface Template {
  id: string;
  name: string;
  description: string;
  icon: React.FC<{className?: string}>;
  content: string;
}

export interface Agent {
    id: string;
    name: string;
    specialty: string;
    avatarUrl: string;
    active: boolean;
}

export interface Integration {
    id: string;
    name: string;
    description: string;
    logoUrl: string;
    connected: boolean;
}