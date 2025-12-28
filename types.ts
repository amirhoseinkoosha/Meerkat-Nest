
export type Role = 'Admin' | 'Teacher' | 'Manager';

export interface User {
  username: string;
  name: string;
  role: Role;
  avatar?: string;
}

export interface ClassData {
  id: string;
  name: string;
  subject: string;
  studentCount: number;
  atRiskCount: number;
  overdueCount: number;
  avgMastery: number;
  masteryTrend: number; // Positive or negative
  completion: number;
  lastActivity: string;
  skills: { name: string; color: string }[];
  statusColor: string;
}

export interface Student {
  id: string;
  name: string;
  avatar?: string;
  mastery: number;
  weakSkill: string;
  status: 'Excellent' | 'Normal' | 'Needs Support';
  group: 'High Performers' | 'Average' | 'Needs Support';
}

export interface Assignment {
  id: string;
  name: string;
  class: string;
  progress: number;
  deadline: string;
  status?: 'active' | 'completed' | 'scheduled';
  avgScore?: number;
  completedCount?: number;
  inProgressCount?: number;
  notStartedCount?: number;
}

export interface StudentAlert {
  id: string;
  name: string;
  class: string;
  issue: string;
  mastery: number;
}

export interface FeedItem {
  id: string;
  type: 'danger' | 'warning' | 'info' | 'success';
  content: string;
  icon: string;
}
