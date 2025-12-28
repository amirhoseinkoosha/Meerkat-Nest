import React from 'react';
import { 
  Plus, 
  BarChart3, 
  Settings, 
  TrendingUp, 
  AlertTriangle, 
  Clock, 
  Eye, 
  MessageSquare,
  ChevronRight,
  MoreVertical,
  Share2
} from 'lucide-react';
import { MOCK_CLASSES, MOCK_STUDENTS, MOCK_ASSIGNMENTS } from '../constants';
import { ClassData, Student } from '../types';

interface ClassDashboardProps {
  classId: string;
  onSelectStudent?: (student: Student) => void;
}

const ClassDashboard: React.FC<ClassDashboardProps> = ({ classId, onSelectStudent }) => {
  const currentClass = MOCK_CLASSES.find(c => c.id === classId) || MOCK_CLASSES[0];

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto bg-slate-50 min-h-screen font-sans">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-900">{currentClass.name}</h1>
          <div className="flex items-center gap-4 text-sm text-slate-500 font-medium">
            <span>Subject: {currentClass.subject}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            <span>{currentClass.studentCount} Students</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            <span>Academic Year: 2024-25</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all flex items-center gap-2">
            <Plus className="w-5 h-5" />
            Assign Task
          </button>
          <button className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            View Report
          </button>
          <button className="p-2.5 bg-white border border-slate-200 text-slate-400 rounded-xl hover:text-slate-600 transition-all">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <MetricCard title="Avg Mastery" value="76%" subtext="Average performance" type="circle" mastery={76} />
        <MetricCard title="Completion Rate" value="83%" subtext="Assignments completed" type="progress" progress={83} />
        <MetricCard title="At-Risk Students" value="4" subtext="Needs attention" type="alert" />
        <MetricCard title="Trend" value="+5%" subtext="this week" type="trend" />
      </div>

      {/* Performance by Topic */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">Performance by Topic</h2>
          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider">
            <div className="flex items-center gap-2 text-blue-600">
              <span className="w-2 h-2 rounded-full bg-blue-600"></span> Strong
            </div>
            <div className="flex items-center gap-2 text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span> Needs Improvement
            </div>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <TopicBar label="Geometry" value={82} color="bg-blue-600" />
            <TopicBar label="Algebra" value={78} color="bg-blue-600" />
            <TopicBar label="Problem Solving" value={64} color="bg-amber-500" />
            <TopicBar label="Fractions" value={58} color="bg-amber-500" />
          </div>
          <div className="h-64 flex items-center justify-center relative">
            <svg viewBox="0 0 200 200" className="w-full h-full max-w-[300px]">
              <path d="M100 20 L180 100 L100 180 L20 100 Z" fill="none" stroke="#F1F5F9" strokeWidth="1" />
              <path d="M100 40 L160 100 L100 160 L40 100 Z" fill="none" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="100" y1="20" x2="100" y2="180" stroke="#F1F5F9" />
              <line x1="20" y1="100" x2="180" y2="100" stroke="#F1F5F9" />
              <path 
                d="M100 35 L165 100 L100 155 L55 100 Z" 
                fill="rgba(37, 99, 235, 0.05)" 
                stroke="#2563EB" 
                strokeWidth="3" 
                className="drop-shadow-sm"
              />
            </svg>
            <div className="absolute top-0 text-[10px] font-black text-slate-400 uppercase">Fractions</div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400 uppercase text-right">Problem<br/>Solving</div>
            <div className="absolute bottom-0 text-[10px] font-black text-slate-400 uppercase">Geometry</div>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 text-[10px] font-black text-slate-400 uppercase text-left">Algebra</div>
          </div>
        </div>
      </div>

      {/* Student Grouping */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">Student Grouping</h2>
            <p className="text-xs text-slate-500">Drag and drop students to organize them into groups</p>
          </div>
          <button className="px-4 py-2 bg-white border border-blue-600 text-blue-600 font-bold rounded-lg text-sm flex items-center gap-2">
            <Plus className="w-4 h-4" /> Add Zone
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GroupZone title="High Performers" count={1} color="bg-emerald-500" students={MOCK_STUDENTS.filter(s => s.group === 'High Performers')} onSelectStudent={onSelectStudent} />
          <GroupZone title="Average" count={2} color="bg-blue-600" students={MOCK_STUDENTS.filter(s => s.group === 'Average')} onSelectStudent={onSelectStudent} />
          <GroupZone title="Needs Support" count={1} color="bg-red-500" students={MOCK_STUDENTS.filter(s => s.group === 'Needs Support')} onSelectStudent={onSelectStudent} />
        </div>
      </div>

      {/* Students List */}
      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="p-8">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Students List</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
                <th className="pb-4 font-black">Name</th>
                <th className="pb-4 font-black">Mastery %</th>
                <th className="pb-4 font-black">Weak Skill</th>
                <th className="pb-4 font-black">Status</th>
                <th className="pb-4 font-black text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {MOCK_STUDENTS.map(student => (
                <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-5">
                    <button 
                      onClick={() => onSelectStudent?.(student)}
                      className="flex items-center gap-3 text-left hover:text-blue-600 transition-colors"
                    >
                      <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center text-xs font-bold text-slate-500 overflow-hidden">
                        {student.name.charAt(0)}
                      </div>
                      <span className="font-bold text-slate-900">{student.name}</span>
                    </button>
                  </td>
                  <td className="py-5">
                    <div className="flex items-center gap-4">
                      <div className="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-600" style={{ width: `${student.mastery}%` }}></div>
                      </div>
                      <span className="text-xs font-black text-slate-900">{student.mastery}%</span>
                    </div>
                  </td>
                  <td className="py-5">
                    <span className="px-3 py-1.5 bg-amber-50 text-amber-600 text-xs font-bold rounded-lg border border-amber-100">{student.weakSkill}</span>
                  </td>
                  <td className="py-5">
                    <span className={`px-3 py-1.5 text-xs font-bold rounded-lg ${
                      student.status === 'Excellent' ? 'bg-emerald-50 text-emerald-600' :
                      student.status === 'Needs Support' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                    }`}>
                      {student.status}
                    </span>
                  </td>
                  <td className="py-5 text-right">
                    <div className="flex items-center justify-end gap-4 text-slate-400">
                      <button onClick={() => onSelectStudent?.(student)} className="hover:text-blue-600 transition-colors"><Eye className="w-4 h-4" /></button>
                      <button className="hover:text-blue-600 transition-colors"><BarChart3 className="w-4 h-4" /></button>
                      <button className="hover:text-blue-600 transition-colors"><MessageSquare className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assignment Status */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-slate-900">Assignment Status</h2>
            <p className="text-xs text-slate-500">Overall Progress</p>
          </div>
          <span className="text-xs font-black text-slate-900">82 Total Tasks</span>
        </div>
        <div className="space-y-3">
          <div className="h-4 w-full flex rounded-full overflow-hidden">
            <div className="bg-emerald-500 h-full" style={{ width: '60%' }}></div>
            <div className="bg-blue-600 h-full" style={{ width: '25%' }}></div>
            <div className="bg-slate-200 h-full" style={{ width: '15%' }}></div>
          </div>
          <div className="flex gap-6 text-[10px] font-bold uppercase tracking-widest text-slate-400">
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-emerald-500"></span> Completed (52)</div>
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-blue-600"></span> In Progress (18)</div>
            <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-slate-200"></span> Not Started (12)</div>
          </div>
        </div>
        <div className="space-y-6">
          {MOCK_ASSIGNMENTS.map(asgn => (
            <div key={asgn.id} className="space-y-3 p-6 border border-slate-100 rounded-2xl bg-white group hover:border-blue-200 transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-slate-900">{asgn.name}</h3>
                  <p className="text-[11px] font-bold text-slate-400">Avg Score: {asgn.avgScore}% • Due in {asgn.deadline}</p>
                </div>
                <span className="px-2 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-lg uppercase tracking-wider">active</span>
              </div>
              <div className="h-1.5 w-full flex rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full" style={{ width: `${(asgn.completedCount! / 28) * 100}%` }}></div>
                <div className="bg-blue-600 h-full" style={{ width: `${(asgn.inProgressCount! / 28) * 100}%` }}></div>
                <div className="bg-slate-200 h-full" style={{ width: `${(asgn.notStartedCount! / 28) * 100}%` }}></div>
              </div>
              <div className="flex gap-4 text-[10px] font-bold text-slate-400">
                <span className="text-emerald-500">{asgn.completedCount} Completed</span>
                <span className="text-blue-600">{asgn.inProgressCount} In Progress</span>
                <span>{asgn.notStartedCount} Not Started</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alerts & Interventions */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">Alerts & Interventions</h2>
        <div className="space-y-4">
          <AlertCard 
            title="Sudden drop in Fractions" 
            desc="Class average decreased by 8% this week" 
            icon={<AlertTriangle className="w-5 h-5" />} 
            color="bg-amber-50" 
            iconColor="bg-amber-100 text-amber-600"
            primaryAction="Assign Remedial Task"
            secondaryAction="View Details"
          />
          <AlertCard 
            title="3 students missed last task" 
            desc="They need follow-up and support" 
            icon={<Clock className="w-5 h-5" />} 
            color="bg-red-50" 
            iconColor="bg-red-100 text-red-600"
            primaryAction="Send Parent Note"
            secondaryAction="View Students"
          />
          <div className="p-8 border-2 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center text-slate-400 bg-white">
            <p className="text-sm font-bold">No other alerts at this time</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const MetricCard: React.FC<{ title: string, value: string, subtext: string, type: 'circle' | 'progress' | 'alert' | 'trend', mastery?: number, progress?: number }> = ({ title, value, subtext, type, mastery, progress }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between">
    <div className="space-y-4">
      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</p>
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <span className="text-3xl font-black text-slate-900">{value}</span>
          <p className={`text-xs font-bold flex items-center gap-1 ${type === 'alert' ? 'text-red-500' : 'text-slate-400'}`}>
            {type === 'alert' && <AlertTriangle className="w-3 h-3" />}
            {type === 'alert' && <span className="px-2 py-0.5 bg-red-100 rounded-full text-[10px] font-black uppercase tracking-wider">Warning</span>}
            {type === 'trend' && <TrendingUp className="w-3 h-3 text-emerald-500" />}
            {subtext}
          </p>
        </div>
        {type === 'circle' && (
          <div className="w-12 h-12 relative flex items-center justify-center">
             <svg viewBox="0 0 48 48" className="absolute inset-0 w-full h-full -rotate-90">
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-slate-100" />
              <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="4" fill="transparent" strokeLinecap="round" className="text-blue-600" strokeDasharray={125.6} strokeDashoffset={125.6 - (125.6 * (mastery || 0)) / 100} />
            </svg>
            <span className="text-[10px] font-black text-slate-900">{mastery}%</span>
          </div>
        )}
      </div>
    </div>
    
    {type === 'progress' && (
      <div className="mt-4 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-blue-600" style={{ width: `${progress}%` }}></div>
      </div>
    )}
    
    {type === 'trend' && (
      <div className="mt-6 h-28 w-full relative">
        <div className="flex gap-3 mb-2 absolute -top-5 left-0">
          <div className="flex items-center gap-1.5 text-[8px] font-bold text-blue-600 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span> Current
          </div>
          <div className="flex items-center gap-1.5 text-[8px] font-bold text-purple-400 uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span> Previous
          </div>
        </div>
        <svg viewBox="0 0 100 40" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="trendGradientBlue" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="trendGradientPurple" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.05" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0" />
            </linearGradient>
          </defs>
          
          <line x1="0" y1="5" x2="100" y2="5" stroke="#F1F5F9" strokeWidth="0.5" />
          <line x1="0" y1="15" x2="100" y2="15" stroke="#F1F5F9" strokeWidth="0.5" />
          <line x1="0" y1="25" x2="100" y2="25" stroke="#F1F5F9" strokeWidth="0.5" />
          <line x1="0" y1="35" x2="100" y2="35" stroke="#F1F5F9" strokeWidth="0.5" />

          <path 
            d="M0 32 Q 15 35, 30 25 T 50 28 T 80 15 T 100 20" 
            fill="none" 
            stroke="#A855F7" 
            strokeWidth="1" 
            opacity="0.4"
            strokeDasharray="1.5 1"
          />

          <path 
            d="M0 30 Q 15 30, 25 20 T 45 5 T 65 15 T 85 8 T 100 12 V 40 H 0 Z" 
            fill="url(#trendGradientBlue)" 
          />
          
          <path 
            d="M0 30 Q 15 30, 25 20 T 45 5 T 65 15 T 85 8 T 100 12" 
            fill="none" 
            stroke="#2563EB" 
            strokeWidth="1.8" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />

          <circle cx="45" cy="5" r="1.5" fill="#2563EB" stroke="white" strokeWidth="0.5" />
          <g transform="translate(42, -5)">
            <rect x="0" y="0" width="12" height="6" rx="1.5" fill="white" className="drop-shadow-sm" stroke="#E2E8F0" strokeWidth="0.2" />
            <text x="6" y="4.5" textAnchor="middle" className="text-[3.5px] font-black fill-slate-900 italic">+8%</text>
          </g>

          <text x="0" y="44" className="text-[4px] fill-slate-400 font-bold uppercase tracking-tighter">Mon</text>
          <text x="25" y="44" className="text-[4px] fill-slate-400 font-bold uppercase tracking-tighter">Wed</text>
          <text x="50" y="44" className="text-[4px] fill-slate-400 font-bold uppercase tracking-tighter">Fri</text>
          <text x="75" y="44" className="text-[4px] fill-slate-400 font-bold uppercase tracking-tighter">Sat</text>
          <text x="100" y="44" textAnchor="end" className="text-[4px] fill-slate-400 font-bold uppercase tracking-tighter">Sun</text>
        </svg>
      </div>
    )}
  </div>
);

const TopicBar: React.FC<{ label: string, value: number, color: string }> = ({ label, value, color }) => (
  <div className="space-y-2">
    <div className="flex justify-between text-xs font-black text-slate-900">
      <span>{label}</span>
      <span>{value}%</span>
    </div>
    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
      <div className={`h-full ${color}`} style={{ width: `${value}%` }}></div>
    </div>
  </div>
);

const GroupZone: React.FC<{ title: string, count: number, color: string, students: Student[], onSelectStudent?: (s: Student) => void }> = ({ title, count, color, students, onSelectStudent }) => (
  <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
    <div className="flex items-center gap-2">
      <span className={`w-2 h-2 rounded-full ${color}`}></span>
      <h3 className="text-sm font-black text-slate-900">{title}</h3>
      <span className="ml-auto text-xs font-black text-slate-400">{count}</span>
    </div>
    <div className="space-y-2">
      {students.map(s => (
        <button 
          key={s.id} 
          onClick={() => onSelectStudent?.(s)}
          className="w-full text-left p-4 border border-slate-100 rounded-2xl flex items-center justify-between group hover:border-blue-200 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center text-[10px] font-black text-slate-500 overflow-hidden">
              {s.name.charAt(0)}
            </div>
            <div>
              <p className="text-xs font-black text-slate-900 group-hover:text-blue-600 transition-colors">{s.name}</p>
              <p className="text-[10px] font-bold text-slate-400">{s.mastery}% <span className={`inline-block w-1 h-1 rounded-full mb-0.5 ml-1 ${color}`}></span></p>
            </div>
          </div>
        </button>
      ))}
    </div>
  </div>
);

const AlertCard: React.FC<{ title: string, desc: string, icon: React.ReactNode, color: string, iconColor: string, primaryAction: string, secondaryAction: string }> = ({ title, desc, icon, color, iconColor, primaryAction, secondaryAction }) => (
  <div className={`${color} p-6 rounded-3xl border border-transparent flex items-center justify-between group`}>
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${iconColor}`}>
        {icon}
      </div>
      <div>
        <h3 className="font-black text-slate-900 text-sm">{title}</h3>
        <p className="text-xs font-bold text-slate-500">{desc}</p>
      </div>
    </div>
    <div className="flex items-center gap-3">
      <button className="px-4 py-2 bg-blue-600 text-white font-black rounded-lg text-xs hover:bg-blue-700 transition-all">{primaryAction}</button>
      <button className="text-xs font-black text-slate-400 hover:text-slate-600 transition-colors">{secondaryAction}</button>
    </div>
  </div>
);

export default ClassDashboard;