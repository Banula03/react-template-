// src/types/index.ts
export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
}

export interface StatCard {
  label: string;
  value: string | number;
  change: string;
  trend: 'positive' | 'negative' | 'neutral';
  icon: string;
  dark?: boolean;
}

export interface Project {
  id: string;
  name: string;
  progress: number;
  status: 'active' | 'paused' | 'completed';
  members: number;
  dueDate: string;
}
