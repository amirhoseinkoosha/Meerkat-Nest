
import React, { useState, useLayoutEffect } from 'react';
import { 
  ArrowLeft, 
  Plus, 
  MessageSquare, 
  FileText, 
  TrendingUp, 
  CheckCircle, 
  Zap, 
  BarChart3, 
  AlertCircle, 
  Lightbulb, 
  ChevronRight, 
  TrendingDown, 
  Minus, 
  Save, 
  ChevronDown, 
  Sparkles, 
  Send, 
  Edit3, 
  Calendar 
} from 'lucide-react';
import { Student } from '../types';

interface StudentProfileProps {
  student: Student;
  onBack: () => void;
}

const StudentProfile: React.FC<StudentProfileProps> = ({ student, onBack }) => {
  const [activeTab, setActiveTab] = useState('Overview');

  // استفاده از useLayoutEffect برای اطمینان از بازنشانی اسکرول قبل از نمایش صفحه به کاربر
  useLayoutEffect(() => {
    const resetScroll = () => {
      const scrollContainer = document.querySelector('.overflow-auto');
      if (scrollContainer) {
        scrollContainer.scrollTop = 0;
      }
      window.scrollTo(0, 0);
    };

    resetScroll();
    
    // اجرای مجدد در فریم بعدی برای اطمینان نهایی پس از رندر کامل محتوا
    const rafId = requestAnimationFrame(resetScroll);
    return () => cancelAnimationFrame(rafId);
  }, [student.id]);

  const renderContent = () => {
    switch (activeTab) {
      case 'Skills':
        return <SkillsView />;
      case 'Notes':
        return <NotesView />;
      case 'Communication':
        return <CommunicationView />;
      case 'Overview':
      default:
        return <OverviewView student={student} />;
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto bg-slate-50 min-h-screen font-sans">
      {/* Back Button */}
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to All Students
      </button>

      {/* Student Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-2xl font-black text-blue-600 border-4 border-white shadow-sm ring-1 ring-slate-100 overflow-hidden">
              {student.name.charAt(0)}
            </div>
            <div className="absolute bottom-1 right-1 w-4 h-4 bg-amber-400 border-2 border-white rounded-full"></div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-slate-900">{student.name}</h1>
              <span className="text-slate-400 font-medium">• 5th Grade</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-bold rounded-lg border border-blue-100">Class 5A</span>
              <span className="px-3 py-1 bg-slate-50 text-slate-500 text-xs font-bold rounded-lg border border-slate-100">Stable</span>
              <span className="px-3 py-1 bg-amber-50 text-amber-600 text-xs font-bold rounded-lg border border-amber-100 flex items-center gap-1">
                <AlertCircle className="w-3 h-3" /> Risk: Medium
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors">
            <Plus className="w-4 h-4" /> Assign Task
          </button>
          <button 
            onClick={() => setActiveTab('Communication')}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-700 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <MessageSquare className="w-4 h-4" /> Message Parent
          </button>
          <button 
            onClick={() => setActiveTab('Notes')}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
          >
            <FileText className="w-4 h-4" /> Add Note
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-2xl border border-slate-200 p-1 flex shadow-sm w-fit">
        <TabButton label="Overview" active={activeTab === 'Overview'} onClick={() => setActiveTab('Overview')} icon={<BarChart3 className="w-4 h-4" />} />
        <TabButton label="Skills" active={activeTab === 'Skills'} onClick={() => setActiveTab('Skills')} icon={<Zap className="w-4 h-4" />} />
        <TabButton label="Assignments" active={activeTab === 'Assignments'} onClick={() => setActiveTab('Assignments')} icon={<FileText className="w-4 h-4" />} />
        <TabButton label="Notes" active={activeTab === 'Notes'} onClick={() => setActiveTab('Notes')} icon={<FileText className="w-4 h-4" />} />
        <TabButton label="Communication" active={activeTab === 'Communication'} onClick={() => setActiveTab('Communication')} icon={<MessageSquare className="w-4 h-4" />} />
      </div>

      {renderContent()}
    </div>
  );
};

const CommunicationView: React.FC = () => {
  const [aiPrompt, setAiPrompt] = useState('');
  const [suggestedMessage, setSuggestedMessage] = useState('');

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {/* AI-Suggested Message Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900">AI-Suggested Message</h2>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Prompt for AI</label>
            <textarea 
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="Tell AI what to draft (e.g., 'A warm update about Ali's progress in Math')..."
              className="w-full min-h-[80px] p-4 bg-slate-50 border border-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 text-sm font-medium text-slate-700 resize-none"
            ></textarea>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Generated Draft</label>
            <div className="w-full min-h-[200px] p-6 bg-white border border-slate-100 rounded-2xl text-slate-700 text-sm font-medium">
              {suggestedMessage || <span className="text-slate-300 italic">Generated message will appear here...</span>}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">
            <Send className="w-4 h-4" />
            Send Message
          </button>
          <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all">
            <Edit3 className="w-4 h-4 text-slate-400" />
            Edit
          </button>
        </div>
      </div>

      {/* Communication History Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-8 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Communication History</h2>
        <div className="divide-y divide-slate-50">
          <HistoryItem 
            type="Message" 
            status="Responded" 
            content="Discussed word problem strategies" 
            date="2024-01-12" 
            statusColor="bg-emerald-50 text-emerald-600"
          />
          <HistoryItem 
            type="Meeting" 
            status="Completed" 
            content="Parent-teacher conference" 
            date="2024-01-05" 
            statusColor="bg-blue-50 text-blue-600"
          />
        </div>
      </div>
    </div>
  );
};

const HistoryItem: React.FC<{ 
  type: string, 
  status: string, 
  content: string, 
  date: string, 
  statusColor: string 
}> = ({ type, status, content, date, statusColor }) => (
  <div className="flex items-center justify-between py-6 group hover:bg-slate-50/50 transition-colors rounded-2xl px-4 -mx-4">
    <div className="flex items-center gap-4">
      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-500">
        <MessageSquare className="w-5 h-5" />
      </div>
      <div className="space-y-1">
        <div className="flex items-center gap-3">
          <span className="font-bold text-slate-900">{type}</span>
          <span className={`px-2.5 py-0.5 text-[10px] font-black rounded-lg uppercase tracking-wider ${statusColor}`}>
            {status}
          </span>
        </div>
        <p className="text-sm text-slate-500 font-medium">{content}</p>
      </div>
    </div>
    <span className="text-xs font-bold text-slate-300 group-hover:text-slate-400 transition-colors">
      {date}
    </span>
  </div>
);

const NotesView: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  const [notesList, setNotesList] = useState([
    { 
      id: 1,
      category: "Observation", 
      skill: "Reasoning", 
      content: "Struggling with word problems - needs visual aids", 
      date: "2024-01-15",
      color: "bg-rose-600",
      categoryColor: "bg-rose-50 text-rose-600"
    },
    { 
      id: 2,
      category: "Intervention", 
      skill: "Speediness", 
      content: "Assigned extra practice on multi-step problems", 
      date: "2024-01-10",
      color: "bg-purple-600",
      categoryColor: "bg-purple-50 text-purple-600"
    },
    { 
      id: 3,
      category: "Feedback", 
      skill: "Mastery", 
      content: "Excellent progress on fractions this week!", 
      date: "2024-01-05",
      color: "bg-emerald-600",
      categoryColor: "bg-emerald-50 text-emerald-600"
    }
  ]);

  const skillsList = [
    { name: 'Accuracy', color: 'bg-blue-600', textColor: 'text-blue-600', bgColor: 'bg-blue-50', border: 'border-blue-100' },
    { name: 'Consistency', color: 'bg-amber-500', textColor: 'text-amber-600', bgColor: 'bg-amber-50', border: 'border-amber-100' },
    { name: 'Speediness', color: 'bg-purple-600', textColor: 'text-purple-600', bgColor: 'bg-purple-50', border: 'border-purple-100' },
    { name: 'Mastery', color: 'bg-emerald-600', textColor: 'text-emerald-600', bgColor: 'bg-emerald-50', border: 'border-emerald-100' },
    { name: 'Reasoning', color: 'bg-rose-600', textColor: 'text-rose-600', bgColor: 'bg-rose-50', border: 'border-rose-100' },
  ];

  const currentSkill = skillsList.find(s => s.name === selectedSkill);

  const handleSaveNote = () => {
    if (!noteText.trim()) return;

    const today = new Date().toISOString().split('T')[0];
    const skillData = currentSkill || { name: 'General', color: 'bg-slate-400', textColor: 'text-slate-600', bgColor: 'bg-slate-50', border: 'border-slate-100' };

    const newNote = {
      id: Date.now(),
      category: "Teacher Note",
      skill: skillData.name,
      content: noteText,
      date: today,
      color: skillData.color,
      categoryColor: `${skillData.bgColor} ${skillData.textColor}`
    };

    setNotesList([newNote, ...notesList]);
    setNoteText('');
    setSelectedSkill(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      {/* Add Teacher Note Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Add Teacher Note</h2>
        <div className="space-y-4">
          <textarea 
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Record observations, interventions, or feedback..."
            className="w-full min-h-[160px] p-6 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all placeholder:text-slate-400 text-slate-700 resize-none"
          ></textarea>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <button 
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`px-5 py-2.5 bg-white border border-slate-200 text-sm font-bold rounded-xl hover:bg-slate-50 transition-all flex items-center gap-2 min-w-[140px] justify-between ${currentSkill ? `${currentSkill.textColor} ${currentSkill.border}` : 'text-slate-500'}`}
                >
                  <span className="flex items-center gap-2">
                    {currentSkill && <span className={`w-2 h-2 rounded-full ${currentSkill.color}`}></span>}
                    {selectedSkill || 'Tag Skill'}
                  </span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {isDropdownOpen && (
                  <div className="absolute bottom-full mb-2 left-0 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl z-20 py-2 overflow-hidden animate-in fade-in zoom-in-95 duration-100">
                    <p className="px-4 py-2 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-50 mb-1">Select Skill</p>
                    {skillsList.map((skill) => (
                      <button
                        key={skill.name}
                        onClick={() => {
                          setSelectedSkill(skill.name);
                          setIsDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2.5 text-left text-sm font-bold text-slate-700 hover:bg-slate-50 flex items-center gap-3 transition-colors"
                      >
                        <span className={`w-2.5 h-2.5 rounded-full ${skill.color}`}></span>
                        {skill.name}
                      </button>
                    ))}
                    {selectedSkill && (
                      <button 
                        onClick={() => {
                          setSelectedSkill(null);
                          setIsDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2.5 text-left text-[10px] font-black text-red-500 hover:bg-red-50 transition-colors uppercase tracking-wider mt-1 border-t border-slate-50"
                      >
                        Clear Selection
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
            <button 
              onClick={handleSaveNote}
              disabled={!noteText.trim()}
              className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 text-white font-black rounded-xl hover:bg-blue-700 disabled:bg-slate-300 disabled:shadow-none transition-all shadow-lg shadow-blue-600/20"
            >
              <Plus className="w-5 h-5" />
              Save Note
            </button>
          </div>
        </div>
      </div>

      {/* Notes Timeline Card */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-8 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900">Notes Timeline</h2>
        <div className="space-y-0 relative">
          {/* Timeline Line */}
          <div className="absolute left-[3.5px] top-6 bottom-6 w-[1px] bg-slate-100"></div>
          
          {notesList.map((note) => (
            <NoteTimelineItem 
              key={note.id}
              category={note.category} 
              skill={note.skill} 
              content={note.content} 
              date={note.date}
              color={note.color}
              categoryColor={note.categoryColor}
            />
          ))}

          {notesList.length === 0 && (
            <div className="py-12 text-center">
              <p className="text-slate-400 font-medium italic">No notes recorded yet.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const NoteTimelineItem: React.FC<{ 
  category: string, 
  skill: string, 
  content: string, 
  date: string, 
  color: string, 
  categoryColor: string 
}> = ({ category, skill, content, date, color, categoryColor }) => (
  <div className="relative pl-10 pb-8 last:pb-0 animate-in fade-in slide-in-from-top-1 duration-300">
    {/* Timeline Dot */}
    <div className={`absolute left-0 top-2.5 w-2 h-2 rounded-full ${color} ring-4 ring-white`}></div>
    
    <div className="flex items-start justify-between group">
      <div className="space-y-3 flex-1">
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 text-[10px] font-black rounded-lg uppercase tracking-wider ${categoryColor}`}>
            {category}
          </span>
          <span className="px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-bold rounded-lg uppercase tracking-wider">
            {skill}
          </span>
        </div>
        <p className="text-sm font-medium text-slate-700 whitespace-pre-wrap">{content}</p>
      </div>
      <span className="text-[11px] font-bold text-slate-300 group-hover:text-slate-400 transition-colors shrink-0 ml-4">
        {date}
      </span>
    </div>
    
    {/* Bottom Border for all but last */}
    <div className="mt-8 border-b border-slate-50 group-last:hidden"></div>
  </div>
);

const SkillsView: React.FC = () => (
  <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
    {/* Skills Diagnostic Card */}
    <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-12 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Skills Diagnostic</h2>
      
      <div className="relative h-[400px] flex items-center justify-center">
        {/* Radar Chart Implementation */}
        <div className="relative w-[300px] h-[300px]">
          <svg viewBox="0 0 200 200" className="w-full h-full overflow-visible">
            {/* Background Hexagons */}
            {[1, 0.8, 0.6, 0.4, 0.2].map((scale, i) => (
              <path 
                key={i}
                d="M100,0 L186,50 L186,150 L100,200 L14,150 L14,50 Z" 
                transform={`scale(${scale}) translate(${(100/scale)-100} ${(100/scale)-100})`}
                fill="none" 
                stroke="#F1F5F9" 
                strokeWidth="1.5" 
              />
            ))}
            
            {/* Axis Lines */}
            {[0, 72, 144, 216, 288].map((angle, i) => (
              <line 
                key={i}
                x1="100" y1="100" 
                x2={100 + 100 * Math.cos((angle - 90) * Math.PI / 180)} 
                y2={100 + 100 * Math.sin((angle - 90) * Math.PI / 180)}
                stroke="#F1F5F9"
                strokeWidth="1.5"
              />
            ))}

            {/* Class Average Area (Gray) */}
            <path 
              d="M100,30 L160,80 L145,140 L70,145 L50,85 Z" 
              fill="rgba(148, 163, 184, 0.1)"
              stroke="#94A3B8"
              strokeWidth="2"
              opacity="0.5"
            />

            {/* Student Skill Area (Blue) */}
            <path 
              d="M100,20 L170,90 L140,165 L60,155 L40,80 Z" 
              fill="rgba(37, 99, 235, 0.2)"
              stroke="#2563EB"
              strokeWidth="3"
            />

            {/* Labels */}
            <text x="100" y="-15" textAnchor="middle" className="text-[10px] font-bold fill-slate-400 uppercase tracking-wider">Accuracy</text>
            <text x="200" y="85" textAnchor="start" className="text-[10px] font-bold fill-slate-400 uppercase tracking-wider">Speediness</text>
            <text x="160" y="195" textAnchor="start" className="text-[10px] font-bold fill-slate-400 uppercase tracking-wider">Reasoning</text>
            <text x="40" y="195" textAnchor="end" className="text-[10px] font-bold fill-slate-400 uppercase tracking-wider">Mastery</text>
            <text x="0" y="85" textAnchor="end" className="text-[10px] font-bold fill-slate-400 uppercase tracking-wider">Consistency</text>
          </svg>
        </div>

        {/* Legend */}
        <div className="absolute bottom-[-10px] flex gap-6 text-xs font-bold">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-blue-600 rounded-sm"></span>
            <span className="text-slate-600">Student</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-slate-300 rounded-sm"></span>
            <span className="text-slate-400">Class Average</span>
          </div>
        </div>
      </div>
    </div>

    {/* Skill Breakdown Card */}
    <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6 shadow-sm overflow-hidden">
      <h2 className="text-lg font-bold text-slate-900">Skill Breakdown</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100">
              <th className="pb-4 font-black">Skill</th>
              <th className="pb-4 font-black">Level</th>
              <th className="pb-4 font-black">Score</th>
              <th className="pb-4 font-black">Trend</th>
              <th className="pb-4 font-black">Suggested Action</th>
              <th className="pb-4 font-black text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            <SkillRow 
              skill="Reasoning" 
              level="Low" 
              score={42} 
              trend="down" 
              suggestion="Assign remedial tasks" 
            />
            <SkillRow 
              skill="Speediness" 
              level="Medium" 
              score={65} 
              trend="steady" 
              suggestion="Practice drills" 
            />
            <SkillRow 
              skill="Accuracy" 
              level="High" 
              score={85} 
              trend="up" 
              suggestion="Challenge task" 
            />
            <SkillRow 
              skill="Fractions" 
              level="Medium" 
              score={60} 
              trend="up" 
              suggestion="Continue practice" 
            />
            <SkillRow 
              skill="Geometry" 
              level="High" 
              score={80} 
              trend="up" 
              suggestion="Advanced problems" 
            />
          </tbody>
        </table>
      </div>
    </div>
  </div>
);

const SkillRow: React.FC<{ 
  skill: string, 
  level: 'Low' | 'Medium' | 'High', 
  score: number, 
  trend: 'up' | 'down' | 'steady', 
  suggestion: string 
}> = ({ skill, level, score, trend, suggestion }) => (
  <tr className="hover:bg-slate-50/50 transition-colors">
    <td className="py-6 font-bold text-slate-800">{skill}</td>
    <td className="py-6">
      <span className={`px-2 py-1 text-[10px] font-black rounded uppercase tracking-wider ${
        level === 'Low' ? 'bg-red-50 text-red-600' :
        level === 'Medium' ? 'bg-amber-50 text-amber-600' :
        'bg-emerald-50 text-emerald-600'
      }`}>
        {level}
      </span>
    </td>
    <td className="py-6">
      <div className="flex items-center gap-3">
        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div className={`h-full ${
            level === 'Low' ? 'bg-red-500' :
            level === 'Medium' ? 'bg-amber-500' :
            'bg-emerald-500'
          }`} style={{ width: `${score}%` }}></div>
        </div>
        <span className="text-xs font-black text-slate-900">{score}%</span>
      </div>
    </td>
    <td className="py-6">
      {trend === 'up' && <TrendingUp className="w-4 h-4 text-emerald-500" />}
      {trend === 'down' && <TrendingDown className="w-4 h-4 text-red-500" />}
      {trend === 'steady' && <Minus className="w-4 h-4 text-slate-400" />}
    </td>
    <td className="py-6 text-sm text-slate-500 font-medium">{suggestion}</td>
    <td className="py-6 text-right">
      <div className="flex items-center justify-end gap-2">
        <button className="px-3 py-1.5 bg-blue-600 text-white text-[10px] font-bold rounded-lg hover:bg-blue-700 transition-colors">
          Assign Task
        </button>
        <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-500 text-[10px] font-bold rounded-lg hover:bg-slate-50 transition-colors">
          Examples
        </button>
      </div>
    </td>
  </tr>
);

const OverviewView: React.FC<{ student: Student }> = ({ student }) => (
  <div className="space-y-8 animate-in fade-in duration-300">
    {/* Metrics Row */}
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <ProfileMetric title="Overall Performance" value={`${student.mastery}%`} subValue="+6% last 14 days" icon={<BarChart3 className="w-5 h-5 text-blue-600" />} color="text-emerald-500" />
      <ProfileMetric title="Completion Rate" value="81%" subValue="Late: 2" icon={<CheckCircle className="w-5 h-5 text-blue-600" />} color="text-red-500" />
      <ProfileMetric title="Active Streak" value="9" subValue="days" icon={<Zap className="w-5 h-5 text-blue-600" />} />
      <ProfileMetric title="Engagement" value="Medium" subValue="Active 2 hours ago" icon={<TrendingUp className="w-5 h-5 text-blue-600" />} />
    </div>

    {/* Performance Over Time Chart */}
    <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900">Performance Over Time</h2>
        <div className="flex items-center gap-4 text-xs font-bold text-slate-400">
          <span className="hover:text-slate-600 cursor-pointer">7d</span>
          <span className="hover:text-slate-600 cursor-pointer">30d</span>
          <span className="text-blue-600">Term</span>
        </div>
      </div>
      <div className="h-64 w-full relative pt-10 px-4">
        <svg viewBox="0 0 1000 200" className="w-full h-full overflow-visible">
          {[0, 25, 50, 75, 100].map((val, idx) => (
            <g key={idx}>
              <line x1="0" y1={200 - val * 2} x2="1000" y2={200 - val * 2} stroke="#F1F5F9" strokeWidth="1" strokeDasharray="4 4" />
              <text x="-30" y={205 - val * 2} className="text-[10px] fill-slate-400 font-bold">{val}</text>
            </g>
          ))}
          <path d="M0 60 L200 62 L400 58 L600 60 L800 55 L1000 50" fill="none" stroke="#E2E8F0" strokeWidth="2" strokeDasharray="6 4" />
          <path d="M0 80 Q 100 80, 200 78 T 400 70 T 600 72 T 800 60 T 1000 50" fill="none" stroke="#2563EB" strokeWidth="3" />
          {[0, 200, 400, 600, 800, 1000].map((x, i) => {
            const y = [80, 78, 70, 72, 60, 50][i];
            return (
              <g key={i}>
                <circle cx={x} cy={y} r="5" fill="#2563EB" stroke="white" strokeWidth="2" />
                <text x={x} y="220" textAnchor="middle" className="text-[10px] fill-slate-400 font-bold uppercase tracking-wider">Week {i+1}</text>
              </g>
            );
          })}
        </svg>
        <div className="mt-12 flex justify-center gap-6 text-xs font-bold">
          <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-600 border-2 border-white shadow-sm ring-1 ring-blue-100"></span> Student</div>
          <div className="flex items-center gap-2"><span className="w-3 h-0.5 border-t-2 border-dashed border-slate-300"></span> Class Avg</div>
        </div>
      </div>
      <div className="bg-slate-50 p-4 rounded-xl flex items-center gap-3">
        <span className="text-sm font-bold text-slate-900">Insight:</span>
        <p className="text-sm text-slate-500 font-medium italic">Performance improved after Week 4, showing steady growth above class average.</p>
      </div>
    </div>

    {/* Strengths and Needs Attention */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-emerald-500" />
          <h2 className="text-lg font-bold text-slate-900">Strengths</h2>
        </div>
        <div className="space-y-6">
          <SkillStrength label="Fractions" value={85} desc="Consistent high scores" color="bg-emerald-500" bgColor="bg-emerald-50" />
          <SkillStrength label="Calculations" value={78} desc="Fast and accurate" color="bg-emerald-500" bgColor="bg-emerald-50" />
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-6 shadow-sm">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-500" />
          <h2 className="text-lg font-bold text-slate-900">Needs Attention</h2>
        </div>
        <div className="space-y-6">
          <SkillProblem label="Word Problems" value={42} desc="Low attempt count, needs scaffolding" />
          <SkillProblem label="Logical Steps" value={39} desc="Struggles with multi-step reasoning" />
        </div>
      </div>
    </div>

    {/* Behavioral & Engagement Signals */}
    <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
      <div className="p-8 space-y-6">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-slate-900">Behavioral & Engagement Signals</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <SignalCard label="Avg Session Duration" value="22 min" />
          <SignalCard label="Peak Activity Time" value="4:00 PM - 6:00 PM" />
          <SignalCard label="Drop-off Pattern" value="After 20 min on long problems" />
        </div>
      </div>
      <div className="bg-blue-50/50 p-4 mx-8 mb-8 rounded-xl flex items-center gap-3">
        <Lightbulb className="w-5 h-5 text-blue-600" />
        <p className="text-sm text-blue-900 font-medium">
          <span className="font-bold">Insight:</span> Student struggles with long problem sets after 20 minutes. Consider breaking tasks into shorter segments.
        </p>
      </div>
    </div>

    {/* Suggested Interventions */}
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Plus className="w-5 h-5 text-blue-600" />
        <h2 className="text-lg font-bold text-slate-900">Suggested Interventions</h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <InterventionCard 
          title="Assign Remedial Tasks" 
          reason="Low scores in reasoning (42%)" 
          outcome="Improve logical thinking by 15%"
          btnLabel="Assign Tasks"
        />
        <InterventionCard 
          title="Schedule Review Session" 
          reason="Missed deadline + late submission pattern" 
          outcome="Build time management skills"
          btnLabel="Schedule Session"
        />
        <InterventionCard 
          title="Parent Follow-up" 
          reason="Engagement dropping in last 2 weeks" 
          outcome="Increase home support"
          btnLabel="Contact Parent"
        />
      </div>
    </div>
  </div>
);

const TabButton: React.FC<{ label: string, active?: boolean, onClick: () => void, icon: React.ReactNode }> = ({ label, active, onClick, icon }) => (
  <button 
    onClick={onClick}
    className={`px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-all ${
      active ? 'bg-blue-600 text-white shadow-md' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
    }`}
  >
    {icon}
    {label}
  </button>
);

const ProfileMetric: React.FC<{ title: string, value: string, subValue: string, icon: React.ReactNode, color?: string }> = ({ title, value, subValue, icon, color }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-3 relative group overflow-hidden">
    <div className="flex justify-between items-start">
      <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{title}</p>
      {icon}
    </div>
    <div className="space-y-1">
      <span className="text-3xl font-black text-slate-900">{value}</span>
      <p className={`text-[11px] font-bold ${color || 'text-slate-400'}`}>{subValue}</p>
    </div>
    <div className="absolute right-[-10px] bottom-[-10px] opacity-5 group-hover:scale-110 transition-transform">
      {React.cloneElement(icon as React.ReactElement, { className: 'w-16 h-16' })}
    </div>
  </div>
);

const SkillStrength: React.FC<{ label: string, value: number, desc: string, color: string, bgColor: string }> = ({ label, value, desc, color, bgColor }) => (
  <div className={`p-5 rounded-2xl ${bgColor} space-y-3`}>
    <div className="flex justify-between items-center">
      <span className="font-bold text-slate-900">{label}</span>
      <span className="text-sm font-black text-emerald-600">{value}%</span>
    </div>
    <div className="h-2 w-full bg-white rounded-full overflow-hidden">
      <div className={`h-full ${color}`} style={{ width: `${value}%` }}></div>
    </div>
    <p className="text-xs font-medium text-slate-500">{desc}</p>
  </div>
);

const SkillProblem: React.FC<{ label: string, value: number, desc: string }> = ({ label, value, desc }) => (
  <div className="p-5 rounded-2xl bg-red-50/50 border border-red-100/50 space-y-3">
    <div className="flex justify-between items-center">
      <span className="font-bold text-slate-900">{label}</span>
      <span className="text-sm font-black text-red-600">{value}%</span>
    </div>
    <div className="h-2 w-full bg-red-100 rounded-full overflow-hidden">
      <div className="h-full bg-red-500" style={{ width: `${value}%` }}></div>
    </div>
    <p className="text-xs font-medium text-slate-500">{desc}</p>
    <button className="text-[10px] font-black text-blue-600 uppercase tracking-wider flex items-center gap-1 hover:gap-2 transition-all">
      <ArrowLeft className="w-3 h-3 rotate-180" /> Assign remedial task
    </button>
  </div>
);

const SignalCard: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{label}</p>
    <p className="text-base font-black text-slate-900">{value}</p>
  </div>
);

const InterventionCard: React.FC<{ title: string, reason: string, outcome: string, btnLabel: string }> = ({ title, reason, outcome, btnLabel }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between h-full group hover:border-blue-300 transition-all">
    <div className="space-y-4">
      <h3 className="font-black text-slate-900">{title}</h3>
      <div className="space-y-3">
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Reason</p>
          <p className="text-xs font-medium text-slate-600 leading-relaxed">{reason}</p>
        </div>
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Expected Outcome</p>
          <p className="text-xs font-bold text-emerald-600 leading-relaxed">{outcome}</p>
        </div>
      </div>
    </div>
    <button className="mt-6 w-full py-2.5 bg-blue-600 text-white text-xs font-black rounded-xl hover:bg-blue-700 transition-all shadow-md group-hover:shadow-blue-200">
      {btnLabel}
    </button>
  </div>
);

export default StudentProfile;
