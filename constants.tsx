
import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  GraduationCap, 
  BarChart3,
  AlertCircle,
  Clock,
  CheckCircle2,
  TrendingDown
} from 'lucide-react';
import { ClassData, Assignment, StudentAlert, FeedItem, Student } from './types';

export const COLORS = {
  primary: '#2563EB',
  secondary: '#64748B',
  danger: '#EF4444',
  warning: '#F59E0B',
  success: '#10B981',
  info: '#3B82F6',
  bg: '#F8FAFC'
};

export const NAVIGATION = [
  { name: 'Dashboard', path: 'dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
  { name: 'My Classes', path: 'classes', icon: <Users className="w-5 h-5" /> },
  { name: 'Assignments', path: 'assignments', icon: <BookOpen className="w-5 h-5" /> },
  { name: 'Students', path: 'students', icon: <GraduationCap className="w-5 h-5" /> },
  { name: 'Reports', path: 'reports', icon: <BarChart3 className="w-5 h-5" /> },
];

export const MOCK_CLASSES: ClassData[] = [
  { 
    id: '1', 
    name: 'Grade 5A', 
    subject: 'Mathematics',
    studentCount: 28, 
    atRiskCount: 4, 
    overdueCount: 2,
    avgMastery: 76, 
    masteryTrend: 5,
    completion: 83, 
    lastActivity: '2 days ago',
    statusColor: '#F59E0B', // Orange
    skills: [
      { name: 'Geometry', color: 'bg-emerald-50 text-emerald-600' },
      { name: 'Fractions', color: 'bg-amber-50 text-amber-600' }
    ]
  },
  { 
    id: '2', 
    name: 'Grade 5B', 
    subject: 'Mathematics',
    studentCount: 25, 
    atRiskCount: 5, 
    overdueCount: 3,
    avgMastery: 72, 
    masteryTrend: -10,
    completion: 78, 
    lastActivity: '3 days ago',
    statusColor: '#EF4444', // Red
    skills: [
      { name: 'Geometry', color: 'bg-emerald-50 text-emerald-600' },
      { name: 'Fractions', color: 'bg-amber-50 text-amber-600' }
    ]
  },
  { 
    id: '3', 
    name: 'Grade 6A', 
    subject: 'Mathematics',
    studentCount: 30, 
    atRiskCount: 3, 
    overdueCount: 0,
    avgMastery: 80, 
    masteryTrend: 3,
    completion: 88, 
    lastActivity: '1 day ago',
    statusColor: '#10B981', // Green
    skills: [
      { name: 'Algebra', color: 'bg-emerald-50 text-emerald-600' },
      { name: 'Geometry', color: 'bg-amber-50 text-amber-600' }
    ]
  },
];

export const MOCK_STUDENTS: Student[] = [
  { id: 's1', name: 'Ali Mohammadi', mastery: 74, weakSkill: 'Fractions', status: 'Normal', group: 'Average' },
  { id: 's2', name: 'Sara Ahmadi', mastery: 88, weakSkill: 'Fractions', status: 'Excellent', group: 'High Performers' },
  { id: 's3', name: 'Reza Karimi', mastery: 52, weakSkill: 'Fractions', status: 'Needs Support', group: 'Needs Support' },
  { id: 's4', name: 'Maryam Rezaei', mastery: 79, weakSkill: 'Fractions', status: 'Normal', group: 'Average' },
];

export const MOCK_ASSIGNMENTS: Assignment[] = [
  { id: '1', name: 'Fractions Practice', class: '5A', progress: 68, deadline: '2 days', status: 'active', avgScore: 72, completedCount: 19, inProgressCount: 5, notStartedCount: 3 },
  { id: '2', name: 'Geometry Quiz', class: '5A', progress: 72, deadline: '5 days', status: 'active', avgScore: 78, completedCount: 20, inProgressCount: 4, notStartedCount: 3 },
  { id: '3', name: 'Algebra Basics', class: '5A', progress: 45, deadline: '7 days', status: 'active', avgScore: 65, completedCount: 13, inProgressCount: 9, notStartedCount: 6 },
];

export const MOCK_ALERTS: FeedItem[] = [
  { id: '1', type: 'danger', content: 'Ali M. struggling in Geometry', icon: 'AlertCircle' },
  { id: '2', type: 'warning', content: '5 students missed Fractions task', icon: 'Clock' },
  { id: '3', type: 'warning', content: 'Class 5A completion dropped 12%', icon: 'TrendingDown' },
  { id: '4', type: 'success', content: 'Sara A. completed all assignments early', icon: 'CheckCircle2' },
];

export const STUDENTS_NEEDING_ATTENTION: StudentAlert[] = [
  { id: '1', name: 'Reza K.', class: '5A', issue: 'Low Accuracy', mastery: 52 },
];
