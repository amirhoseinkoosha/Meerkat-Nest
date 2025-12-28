
import React, { useState } from 'react';
import { 
  LayoutGrid, 
  List, 
  TrendingDown, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Eye, 
  BookOpen, 
  BarChart3,
  ThumbsUp,
  ChevronRight
} from 'lucide-react';
import { MOCK_CLASSES } from '../constants';
import { ClassData } from '../types';

interface ClassesProps {
  onSelectClass?: (id: string) => void;
}

const Classes: React.FC<ClassesProps> = ({ onSelectClass }) => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Classes</h1>
          <p className="text-slate-500">Overview of your active classes</p>
        </div>
        <div className="flex bg-white border border-slate-200 p-1 rounded-xl shadow-sm">
          <button 
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <LayoutGrid className="w-5 h-5" />
          </button>
          <button 
            onClick={() => setViewMode('list')}
            className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-slate-600'}`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Classes Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {MOCK_CLASSES.map((cls) => (
            <ClassDetailedCard key={cls.id} cls={cls} onClick={() => onSelectClass?.(cls.id)} />
          ))}
        </div>
      )}

      {/* Classes List View */}
      {viewMode === 'list' && (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Class</th>
                  <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Students</th>
                  <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Avg Mastery</th>
                  <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Completion</th>
                  <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-wider">Alerts</th>
                  <th className="px-8 py-6 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_CLASSES.map((cls) => (
                  <ClassListRow key={cls.id} cls={cls} onClick={() => onSelectClass?.(cls.id)} />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

const ClassListRow: React.FC<{ cls: ClassData; onClick: () => void }> = ({ cls, onClick }) => {
  return (
    <tr className="hover:bg-slate-50 transition-colors group">
      <td className="px-8 py-6">
        <button onClick={onClick} className="flex items-center gap-4 text-left">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cls.statusColor }}></div>
          <div>
            <p className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors">{cls.name}</p>
            <p className="text-sm text-slate-500">{cls.subject}</p>
          </div>
        </button>
      </td>
      <td className="px-8 py-6">
        <span className="text-base font-medium text-slate-700">{cls.studentCount}</span>
      </td>
      <td className="px-8 py-6">
        <div className="flex items-center gap-4 w-48">
          <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-600 rounded-full" style={{ width: `${cls.avgMastery}%` }}></div>
          </div>
          <span className="text-sm font-bold text-slate-900">{cls.avgMastery}%</span>
        </div>
      </td>
      <td className="px-8 py-6">
        <div className="flex items-center gap-3">
          <div className={`flex items-center text-xs font-bold ${cls.masteryTrend < 0 ? 'text-red-500' : 'text-emerald-500'}`}>
            {cls.masteryTrend < 0 ? <TrendingDown className="w-4 h-4 mr-1" /> : <TrendingUp className="w-4 h-4 mr-1" />}
            {cls.completion}%
          </div>
        </div>
      </td>
      <td className="px-8 py-6">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-50 text-red-600 text-xs font-bold rounded-lg border border-red-100">
            <AlertTriangle className="w-3 h-3" />
            {cls.atRiskCount} at risk
          </span>
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-50 text-amber-600 text-xs font-bold rounded-lg border border-amber-100">
            <Clock className="w-3 h-3" />
            {cls.overdueCount} overdue
          </span>
        </div>
      </td>
      <td className="px-8 py-6 text-right">
        <div className="flex items-center justify-end gap-6">
          <button onClick={onClick} className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">View</button>
          <button className="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors">Assign</button>
        </div>
      </td>
    </tr>
  );
};

const ClassDetailedCard: React.FC<{ cls: ClassData; onClick: () => void }> = ({ cls, onClick }) => {
  const avatars = ['A', 'B', 'C', 'D', 'E'];
  const avatarColors = ['bg-blue-600', 'bg-purple-500', 'bg-red-400', 'bg-amber-400', 'bg-emerald-400'];

  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (cls.avgMastery / 100) * circumference;

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 relative group cursor-pointer"
    >
      <div 
        className="absolute top-6 right-6 w-3 h-3 rounded-full" 
        style={{ backgroundColor: cls.statusColor }}
      ></div>

      <div className="p-8 space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{cls.name}</h2>
          <span className="inline-block px-3 py-1 bg-slate-100 text-slate-500 text-sm font-medium rounded-lg">
            {cls.subject}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex -space-x-3">
            {avatars.map((initial, i) => (
              <div 
                key={i} 
                className={`w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-white text-xs font-bold shadow-sm ${avatarColors[i]}`}
              >
                {initial}
              </div>
            ))}
            <div className="w-9 h-9 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-slate-500 text-[10px] font-bold shadow-sm">
              +{cls.studentCount - 5}
            </div>
          </div>
          <span className="text-sm font-bold text-slate-400">{cls.studentCount} Students</span>
        </div>

        <hr className="border-slate-100" />

        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Avg Mastery</p>
            <div className="flex items-center gap-4">
              <div className="relative w-12 h-12 flex items-center justify-center overflow-visible">
                <svg viewBox="0 0 48 48" className="absolute inset-0 w-full h-full -rotate-90 overflow-visible">
                  <circle cx="24" cy="24" r={radius} stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-100" />
                  <circle cx="24" cy="24" r={radius} stroke="currentColor" strokeWidth="4" fill="transparent" strokeLinecap="round" className="text-blue-600 transition-all duration-1000 ease-out" strokeDasharray={circumference} strokeDashoffset={offset} />
                </svg>
                <span className="text-xs font-black text-slate-900 leading-none relative z-10">{cls.avgMastery}%</span>
              </div>
              <div className="flex flex-col">
                <div className={`flex items-center text-[10px] font-bold ${cls.masteryTrend < 0 ? 'text-red-500' : 'text-emerald-500'}`}>
                  {cls.masteryTrend < 0 ? <TrendingDown className="w-3 h-3 mr-0.5" /> : <TrendingUp className="w-3 h-3 mr-0.5" />}
                  {Math.abs(cls.masteryTrend)}%
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Completion</p>
            <div className="space-y-2">
              <span className="text-2xl font-black text-slate-900">{cls.completion}%</span>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600" style={{ width: `${cls.completion}%` }}></div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {cls.skills.map((skill, idx) => (
            <div key={idx} className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold ${skill.color}`}>
              {skill.name === 'Geometry' || skill.name === 'Algebra' ? <ThumbsUp className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
              {skill.name}
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-red-500">
            <AlertTriangle className="w-4 h-4" />
            <span className="text-sm font-bold">{cls.atRiskCount} students at risk</span>
          </div>
          <div className="flex items-center gap-2 text-amber-500">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-bold">{cls.overdueCount > 0 ? `${cls.overdueCount} overdue assignments` : '0 overdue assignments'}</span>
          </div>
        </div>

        <p className="text-[11px] font-bold text-slate-400">Last activity: {cls.lastActivity}</p>
      </div>

      <div className="bg-slate-50 p-6 flex items-center justify-between border-t border-slate-100">
        <button onClick={onClick} className="flex items-center gap-2 text-slate-500 font-bold text-sm hover:text-blue-600 transition-colors">
          <Eye className="w-4 h-4" /> View
        </button>
        <button className="flex items-center gap-2 text-slate-500 font-bold text-sm hover:text-blue-600 transition-colors">
          <BookOpen className="w-4 h-4" /> Assign
        </button>
        <button className="flex items-center gap-2 text-slate-500 font-bold text-sm hover:text-blue-600 transition-colors">
          <BarChart3 className="w-4 h-4" /> Report
        </button>
      </div>
    </div>
  );
};

export default Classes;
