
import React, { useState, useRef, useEffect } from 'react';
import { 
  Plus, 
  BarChart3, 
  Search, 
  ChevronDown, 
  Calendar, 
  Clock, 
  Eye, 
  RefreshCw, 
  MoreVertical,
  FileText,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import CreateAssignment from './CreateAssignment';

interface AssignmentsProps {
  initialCreateMode?: boolean;
  initialData?: { grade: string, class: string } | null;
  onCancelCreate?: () => void;
}

const Assignments: React.FC<AssignmentsProps> = ({ initialCreateMode = false, initialData = null, onCancelCreate }) => {
  const [isCreating, setIsCreating] = useState(initialCreateMode);
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [viewDate, setViewDate] = useState(new Date());
  const calendarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsCreating(initialCreateMode);
  }, [initialCreateMode]);

  const handleCancel = () => {
    setIsCreating(false);
    if (onCancelCreate) onCancelCreate();
  };

  // Mock data
  const assignmentsData = [
    {
      id: 1,
      name: 'Fractions Practice',
      topic: 'Fractions',
      skill: 'Understanding Fractions',
      class: 'Grade 5A',
      type: 'Practice',
      progress: 68,
      completed: 19,
      total: 28,
      deadline: '2 days',
      typeColor: 'bg-blue-50 text-blue-600',
    },
    {
      id: 2,
      name: 'Geometry Quiz',
      topic: 'Geometry',
      skill: 'Area and Perimeter',
      class: 'Grade 5A',
      type: 'Quiz',
      progress: 72,
      completed: 20,
      total: 28,
      deadline: '5 days',
      typeColor: 'bg-emerald-50 text-emerald-600',
    },
    {
      id: 3,
      name: 'Fractions Drill',
      topic: 'Fractions',
      skill: 'Multiplying Fractions',
      class: 'Grade 5B',
      type: 'Challenge',
      progress: 0,
      completed: 0,
      total: 25,
      deadline: 'Not set',
      typeColor: 'bg-amber-50 text-amber-600',
    },
    {
      id: 4,
      name: 'Algebra Basics',
      topic: 'Algebra',
      skill: 'Linear Equations',
      class: 'Grade 5A',
      type: 'Practice',
      progress: 45,
      completed: 13,
      total: 28,
      deadline: '7 days',
      typeColor: 'bg-indigo-50 text-indigo-600',
    }
  ];

  // Close calendar on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Calendar Helper Functions
  const getDaysInMonth = (year: number, month: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (year: number, month: number) => {
    return new Date(year, month, 1).getDay();
  };

  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const days = ["S", "M", "T", "W", "T", "F", "S"];

  const handlePrevMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const handleDateSelect = (day: number) => {
    setSelectedDate(new Date(viewDate.getFullYear(), viewDate.getMonth(), day));
    setIsCalendarOpen(false);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const renderCalendar = () => {
    const totalDays = getDaysInMonth(viewDate.getFullYear(), viewDate.getMonth());
    const firstDay = getFirstDayOfMonth(viewDate.getFullYear(), viewDate.getMonth());
    const dayCells = [];

    for (let i = 0; i < firstDay; i++) {
      dayCells.push(<div key={`empty-${i}`} className="h-8 w-8"></div>);
    }

    for (let d = 1; d <= totalDays; d++) {
      const isSelected = selectedDate && 
                        selectedDate.getDate() === d && 
                        selectedDate.getMonth() === viewDate.getMonth() && 
                        selectedDate.getFullYear() === viewDate.getFullYear();
      
      const isToday = new Date().getDate() === d && 
                      new Date().getMonth() === viewDate.getMonth() && 
                      new Date().getFullYear() === viewDate.getFullYear();

      dayCells.push(
        <button
          key={d}
          onClick={() => handleDateSelect(d)}
          className={`h-8 w-8 flex items-center justify-center rounded-lg text-xs font-bold transition-all ${
            isSelected 
              ? 'bg-blue-600 text-white shadow-md' 
              : isToday 
                ? 'text-blue-600 border border-blue-200 bg-blue-50' 
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
          }`}
        >
          {d}
        </button>
      );
    }

    return dayCells;
  };

  if (isCreating) {
    return <CreateAssignment onCancel={handleCancel} initialData={initialData} />;
  }

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto bg-slate-50 min-h-screen font-sans">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold text-slate-900">Assignments</h1>
          <p className="text-sm text-slate-500 font-medium">Manage and monitor your class assignments</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all text-sm">
            <BarChart3 className="w-4 h-4 text-slate-400" />
            Assignment Reports
          </button>
          <button 
            onClick={() => setIsCreating(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 transition-all text-sm"
          >
            <Plus className="w-5 h-5" />
            Create New Assignment
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-[200px] relative">
          <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 appearance-none text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
            <option>All Classes</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>
        <div className="flex-1 min-w-[200px] relative">
          <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 appearance-none text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
            <option>All Status</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>
        <div className="flex-1 min-w-[200px] relative">
          <select className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 px-4 appearance-none text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all">
            <option>All types</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
        </div>
        
        {/* Date Picker Filter */}
        <div className="flex-1 min-w-[200px] relative" ref={calendarRef}>
          <button 
            onClick={() => setIsCalendarOpen(!isCalendarOpen)}
            className={`w-full bg-white border border-slate-200 rounded-xl py-2.5 px-4 text-sm font-medium flex items-center justify-between transition-all hover:border-blue-300 ${isCalendarOpen ? 'ring-2 ring-blue-500 border-transparent' : ''}`}
          >
            <span className={selectedDate ? 'text-slate-900 font-bold' : 'text-slate-400'}>
              {selectedDate ? formatDate(selectedDate) : 'Select Date Range'}
            </span>
            <Calendar className="w-4 h-4 text-slate-400" />
          </button>

          {/* Calendar Popover */}
          {isCalendarOpen && (
            <div className="absolute top-full mt-2 left-0 w-72 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 p-4 animate-in fade-in zoom-in-95 duration-200 origin-top">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-black text-slate-900">
                  {months[viewDate.getMonth()]} {viewDate.getFullYear()}
                </h3>
                <div className="flex items-center gap-1">
                  <button onClick={handlePrevMonth} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"><ChevronLeft className="w-4 h-4" /></button>
                  <button onClick={handleNextMonth} className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"><ChevronRight className="w-4 h-4" /></button>
                </div>
              </div>
              <div className="grid grid-cols-7 gap-1 mb-2">
                {days.map((d, i) => (
                  <div key={i} className="h-8 w-8 flex items-center justify-center text-[10px] font-black text-slate-400 uppercase">{d}</div>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1">{renderCalendar()}</div>
            </div>
          )}
        </div>
      </div>

      {/* Assignments Table */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="px-6 py-4 w-10">
                  <input type="checkbox" className="w-4 h-4 rounded border border-slate-200 bg-white shadow-sm text-blue-600 focus:ring-blue-500 cursor-pointer appearance-none checked:bg-blue-600 transition-all" />
                </th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Assignment</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Class</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Type</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Progress</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Deadline</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {assignmentsData.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-5">
                    <input type="checkbox" className="w-4 h-4 rounded border border-slate-200 bg-white shadow-sm text-blue-600 focus:ring-blue-500 cursor-pointer appearance-none checked:bg-blue-600 transition-all" />
                  </td>
                  <td className="px-6 py-5">
                    <div className="space-y-0.5">
                      <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{item.name}</p>
                      <p className="text-[11px] font-bold text-slate-400">Topic: {item.topic} <span className="mx-1">•</span> Skill: {item.skill}</p>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="px-2.5 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-lg border border-indigo-100 uppercase">{item.class}</span>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-2.5 py-1 text-[10px] font-black rounded-lg border uppercase ${item.typeColor} border-current opacity-80`}>{item.type}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="w-56 space-y-2">
                      <div className="flex items-end justify-between pr-0.5">
                        <span className="text-xs font-black text-slate-900 leading-none">{item.progress}%</span>
                        <span className="text-[10px] font-bold text-slate-400 leading-none">{item.completed}/{item.total} completed</span>
                      </div>
                      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all duration-700 ease-out ${item.progress < 50 ? 'bg-amber-500' : 'bg-blue-600'}`} style={{ width: `${item.progress}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex items-center gap-2 text-slate-500">
                      <Clock className="w-4 h-4 text-slate-300" />
                      <span className="text-xs font-bold">{item.deadline}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex items-center justify-end gap-3 text-slate-400">
                      <button className="p-1.5 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Eye className="w-4 h-4" /></button>
                      <button className="p-1.5 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><RefreshCw className="w-4 h-4" /></button>
                      <button className="p-1.5 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><Clock className="w-4 h-4" /></button>
                      <button className="p-1.5 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"><MoreVertical className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Assignments;
