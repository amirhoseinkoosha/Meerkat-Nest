
import React, { useState, useMemo, useRef, useEffect } from 'react';
import { 
  Users, 
  BookOpen, 
  Settings, 
  Eye, 
  ChevronDown, 
  ArrowRight,
  ChevronRight,
  Check,
  Sparkles,
  ArrowLeft,
  Calendar,
  Clock,
  Target,
  FileText,
  ShieldCheck,
  Rocket,
  ChevronLeft
} from 'lucide-react';
import { MOCK_STUDENTS } from '../constants';

interface CreateAssignmentProps {
  onCancel: () => void;
  initialData?: { grade: string, class: string } | null;
}

const CreateAssignment: React.FC<CreateAssignmentProps> = ({ onCancel, initialData }) => {
  const [step, setStep] = useState(1);
  const [assignType, setAssignType] = useState<'entire' | 'individual'>(initialData ? 'entire' : 'individual');
  const [selectedStudents, setSelectedStudents] = useState<string[]>([]);
  const [selectedGrade, setSelectedGrade] = useState<string>(initialData?.grade || '');
  const [selectedClass, setSelectedClass] = useState<string>(initialData?.class || 'All Classes');
  
  // Step 2 States
  const [activeContentTab, setActiveContentTab] = useState('AI Generated');
  const [assignmentTitle, setAssignmentTitle] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('');
  const [selectedSkillFocus, setSelectedSkillFocus] = useState('');

  // Step 3 States
  const [assignmentType, setAssignmentType] = useState('Practice');
  const [deadline, setDeadline] = useState('');
  const [timeLimit, setTimeLimit] = useState('');
  const [term, setTerm] = useState('Term A 2025');
  const [attempts, setAttempts] = useState(3);
  const [passScore, setPassScore] = useState(70);
  const [shuffleQuestions, setShuffleQuestions] = useState(true);
  const [isDeadlineCalendarOpen, setIsDeadlineCalendarOpen] = useState(false);
  const [viewDate, setViewDate] = useState(new Date());
  const deadlineCalendarRef = useRef<HTMLDivElement>(null);

  const steps = [
    { id: 1, name: 'Target', label: 'Step 1', icon: <Users className="w-5 h-5" /> },
    { id: 2, name: 'Content', label: 'Step 2', icon: <BookOpen className="w-5 h-5" /> },
    { id: 3, name: 'Settings', label: 'Step 3', icon: <Settings className="w-5 h-5" /> },
    { id: 4, name: 'Review & Publish', label: 'Step 4', icon: <Eye className="w-5 h-5" /> },
  ];

  const grades = Array.from({ length: 12 }, (_, i) => `Grade ${i + 1}`);

  const dashboardSkills = [
    'Accuracy', 'Consistency', 'Speediness', 'Mastery', 'Reasoning'
  ];

  const topicsByGrade: Record<string, string[]> = {
    'Lower Primary': ['Counting', 'Addition', 'Subtraction', 'Basic Shapes', 'Time'],
    'Upper Primary': ['Fractions', 'Decimals', 'Multiplication', 'Division', 'Area and Perimeter'],
    'Middle School': ['Linear Equations', 'Ratios', 'Percentages', 'Integers', 'Coordinate Geometry'],
    'High School': ['Calculus', 'Trigonometry', 'Probability', 'Statistics', 'Polynomials']
  };

  const getTopicsForGrade = (grade: string) => {
    if (!grade) return [];
    const gradeNum = parseInt(grade.split(' ')[1]);
    if (gradeNum <= 3) return topicsByGrade['Lower Primary'];
    if (gradeNum <= 6) return topicsByGrade['Upper Primary'];
    if (gradeNum <= 9) return topicsByGrade['Middle School'];
    return topicsByGrade['High School'];
  };

  const currentTopics = useMemo(() => getTopicsForGrade(selectedGrade), [selectedGrade]);

  const filteredClasses = useMemo(() => {
    if (!selectedGrade) return ['5A', '5B', '6A'];
    const gradeNum = selectedGrade.split(' ')[1];
    return [`${gradeNum}A`, `${gradeNum}B`, `${gradeNum}C`].slice(0, 2);
  }, [selectedGrade]);

  const handleToggleStudent = (id: string) => {
    if (selectedStudents.includes(id)) {
      setSelectedStudents(selectedStudents.filter(s => s !== id));
    } else {
      setSelectedStudents([...selectedStudents, id]);
    }
  };

  const isStep1Valid = useMemo(() => {
    const hasGrade = selectedGrade !== '';
    const hasClass = selectedClass !== '';
    const hasTarget = assignType === 'entire' || (assignType === 'individual' && selectedStudents.length > 0);
    return hasGrade && hasClass && hasTarget;
  }, [selectedGrade, selectedClass, assignType, selectedStudents]);

  // Click outside listener for deadline calendar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (deadlineCalendarRef.current && !deadlineCalendarRef.current.contains(event.target as Node)) {
        setIsDeadlineCalendarOpen(false);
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

  const daysLabels = ["S", "M", "T", "W", "T", "F", "S"];

  const handlePrevMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
  };

  const handleNextMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
  };

  const handleDateSelect = (day: number) => {
    const d = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    setDeadline(d.toLocaleDateString('en-US', { month: '2-digit', day: '2-digit', year: 'numeric' }));
    setIsDeadlineCalendarOpen(false);
  };

  const renderCalendar = () => {
    const totalDays = getDaysInMonth(viewDate.getFullYear(), viewDate.getMonth());
    const firstDay = getFirstDayOfMonth(viewDate.getFullYear(), viewDate.getMonth());
    const dayCells = [];

    for (let i = 0; i < firstDay; i++) {
      dayCells.push(<div key={`empty-${i}`} className="h-8 w-8"></div>);
    }

    const currentSelectedDate = deadline ? new Date(deadline) : null;

    for (let d = 1; d <= totalDays; d++) {
      const isSelected = currentSelectedDate && 
                        currentSelectedDate.getDate() === d && 
                        currentSelectedDate.getMonth() === viewDate.getMonth() && 
                        currentSelectedDate.getFullYear() === viewDate.getFullYear();
      
      const isToday = new Date().getDate() === d && 
                      new Date().getMonth() === viewDate.getMonth() && 
                      new Date().getFullYear() === viewDate.getFullYear();

      dayCells.push(
        <button
          key={d}
          type="button"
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

  const renderStepper = () => (
    <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
      <div className="flex items-center justify-between max-w-4xl mx-auto">
        {steps.map((s, i) => {
          const isCompleted = step > s.id;
          const isActive = step === s.id;
          
          return (
            <React.Fragment key={s.id}>
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                  isCompleted ? 'bg-blue-600 text-white' : 
                  isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/20' : 
                  'bg-slate-50 text-slate-400'
                }`}>
                  {isCompleted ? <Check className="w-5 h-5" /> : s.icon}
                </div>
                <div>
                  <p className="text-sm font-black text-slate-900 leading-none">{s.name}</p>
                  <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">{s.label}</p>
                </div>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 mx-8 h-0 border-t-2 ${
                  step > s.id ? 'border-solid border-blue-600' : 'border-dashed border-slate-300'
                }`}></div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );

  const renderStep1 = () => (
    <>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Select Target</h2>
        <p className="text-sm text-slate-500 font-medium">Choose who will receive this assignment</p>
      </div>

      <div className="space-y-8">
        <div className="flex flex-col md:flex-row gap-6 max-w-4xl">
          <div className="flex-1 space-y-3">
            <label className="text-xs font-black text-slate-900 uppercase tracking-widest">Grade <span className="text-red-500">*</span></label>
            <div className="relative">
              <select 
                value={selectedGrade}
                onChange={(e) => {
                  setSelectedGrade(e.target.value);
                  setSelectedClass('All Classes');
                  setSelectedTopic(''); 
                }}
                className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 appearance-none text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="">Select Grade</option>
                {grades.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          <div className="flex-1 space-y-3">
            <label className="text-xs font-black text-slate-900 uppercase tracking-widest">Class <span className="text-red-500">*</span></label>
            <div className="relative">
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 appearance-none text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              >
                <option value="All Classes">All Classes</option>
                {filteredClasses.map(cls => <option key={cls} value={cls}>{cls}</option>)}
              </select>
              <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-xs font-black text-slate-900 uppercase tracking-widest">Assign to <span className="text-red-500">*</span></label>
          <div className="space-y-4">
            <button 
              onClick={() => setAssignType('entire')}
              className={`w-full text-left p-6 border rounded-2xl flex items-center gap-4 transition-all ${assignType === 'entire' ? 'border-blue-600 bg-blue-50/20' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${assignType === 'entire' ? 'border-blue-600' : 'border-slate-200'}`}>
                {assignType === 'entire' && <div className="w-3 h-3 bg-blue-600 rounded-full animate-in zoom-in-75 duration-200"></div>}
              </div>
              <div>
                <p className="font-bold text-slate-900">Entire Class</p>
                <p className="text-xs text-slate-400 font-bold">All students</p>
              </div>
            </button>

            <button 
              onClick={() => setAssignType('individual')}
              className={`w-full text-left p-6 border rounded-2xl flex items-center gap-4 transition-all ${assignType === 'individual' ? 'border-blue-600 bg-blue-50/20' : 'border-slate-200 hover:border-slate-300 bg-white'}`}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${assignType === 'individual' ? 'border-blue-600' : 'border-slate-200'}`}>
                {assignType === 'individual' && <div className="w-3 h-3 bg-blue-600 rounded-full animate-in zoom-in-75 duration-200"></div>}
              </div>
              <div>
                <p className="font-bold text-slate-900">Individual Students</p>
                <p className="text-xs text-slate-400 font-bold">Select specific students</p>
              </div>
            </button>
          </div>
        </div>

        <div className={`space-y-6 transition-all duration-300 ${assignType === 'individual' ? 'opacity-100' : 'opacity-40 pointer-events-none grayscale'}`}>
          <div className="bg-slate-50/50 p-6 rounded-3xl border border-slate-100 space-y-6">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest block">Select Students {assignType === 'individual' && <span className="text-red-500">*</span>}</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {MOCK_STUDENTS.map(student => (
                <div 
                  key={student.id}
                  onClick={() => handleToggleStudent(student.id)}
                  className={`bg-white p-4 border rounded-2xl flex items-center gap-4 cursor-pointer transition-all hover:shadow-md ${selectedStudents.includes(student.id) ? 'border-blue-500 ring-1 ring-blue-500 shadow-sm' : 'border-slate-100'}`}
                >
                  <input 
                    type="checkbox" 
                    checked={selectedStudents.includes(student.id)}
                    readOnly
                    className="w-5 h-5 rounded border-2 border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer transition-all accent-blue-600 shadow-sm"
                  />
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center overflow-hidden">
                    <div className="w-full h-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center">
                      {student.name.charAt(0)}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">{student.name}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Mastery: {student.mastery}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderStep2 = () => (
    <>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Select Content Source</h2>
        <p className="text-sm text-slate-500 font-medium">Choose how to create your assignment questions</p>
      </div>

      <div className="space-y-8">
        <div className="border-b border-slate-100 flex gap-10">
          {['Lesson Plan', 'Exercise Bank', 'AI Generated', 'Challenge Mode'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveContentTab(tab)}
              className={`pb-4 text-sm font-bold transition-all relative ${activeContentTab === tab ? 'text-blue-600' : 'text-slate-400 hover:text-slate-600'}`}
            >
              {tab}
              {activeContentTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 rounded-full"></div>
              )}
            </button>
          ))}
        </div>

        <div className="space-y-6 max-w-4xl">
          <div className="space-y-3">
            <label className="text-xs font-black text-slate-900 uppercase tracking-widest">Assignment Title</label>
            <input 
              type="text" 
              value={assignmentTitle}
              onChange={(e) => setAssignmentTitle(e.target.value)}
              placeholder="math question"
              className="w-full bg-white border border-slate-200 rounded-xl py-3.5 px-5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-300"
            />
          </div>

          <div className="bg-blue-50/80 rounded-2xl p-6 border border-blue-100/50 space-y-2 hover:bg-gradient-to-r hover:from-blue-600 hover:to-blue-400 transition-all duration-300 group/banner cursor-default">
            <div className="flex items-center gap-2 text-blue-600 group-hover/banner:text-white transition-colors">
              <Sparkles className="w-5 h-5 fill-current" />
              <h3 className="font-bold text-sm">AI Question Generator</h3>
            </div>
            <p className="text-xs text-blue-800 font-medium opacity-70 group-hover/banner:text-white group-hover/banner:opacity-100 transition-all">
              Describe what you want and let AI create customized questions for your students
            </p>
          </div>

          <div className="space-y-3">
            <label className="text-xs font-black text-slate-900 uppercase tracking-widest">AI Prompt</label>
            <textarea 
              rows={5}
              placeholder="Generate 10 math questions for Grade 5&#10;Topic: Fractions&#10;Focus on: Adding and Subtracting Fractions&#10;Difficulty: Medium"
              className="w-full bg-white border border-slate-200 rounded-2xl py-4 px-5 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-300 resize-none leading-relaxed"
            ></textarea>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <label className="text-xs font-black text-slate-900 uppercase tracking-widest">Topic</label>
              <div className="relative">
                <select 
                  value={selectedTopic}
                  onChange={(e) => setSelectedTopic(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 appearance-none text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  <option value="">Select Topic</option>
                  {currentTopics.map(topic => (
                    <option key={topic} value={topic}>{topic}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs font-black text-slate-900 uppercase tracking-widest">Skill Focus</label>
              <div className="relative">
                <select 
                  value={selectedSkillFocus}
                  onChange={(e) => setSelectedSkillFocus(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 appearance-none text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  <option value="">Select Skill</option>
                  {dashboardSkills.map(skill => (
                    <option key={skill} value={skill}>{skill}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderStep3 = () => (
    <>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Assignment Settings</h2>
        <p className="text-sm text-slate-500 font-medium">Configure rules and deadlines for this assignment</p>
      </div>

      <div className="space-y-8">
        <div className="space-y-6">
          <h3 className="text-sm font-bold text-slate-900">Basic Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500">Assignment Type</label>
              <div className="relative">
                <select 
                  value={assignmentType}
                  onChange={(e) => setAssignmentType(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 appearance-none text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  <option>Practice</option>
                  <option>Quiz</option>
                  <option>Test</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            {/* Deadline Field with Calendar Popover */}
            <div className="space-y-2 relative" ref={deadlineCalendarRef}>
              <label className="text-xs font-bold text-slate-500">Deadline</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={deadline}
                  onClick={() => setIsDeadlineCalendarOpen(!isDeadlineCalendarOpen)}
                  readOnly
                  placeholder="mm/dd/yyyy"
                  className={`w-full bg-white border rounded-xl py-3 px-4 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-300 cursor-pointer ${isDeadlineCalendarOpen ? 'ring-2 ring-blue-500 border-transparent' : 'border-slate-200'}`} 
                />
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>

              {/* Deadline Calendar Popover */}
              {isDeadlineCalendarOpen && (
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
                    {daysLabels.map((d, i) => (
                      <div key={i} className="h-8 w-8 flex items-center justify-center text-[10px] font-black text-slate-400 uppercase">{d}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-1">{renderCalendar()}</div>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500">Time Limit (minutes)</label>
              <input 
                type="text" 
                value={timeLimit}
                onChange={(e) => setTimeLimit(e.target.value)}
                placeholder="Optional"
                className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-300" 
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500">Term</label>
              <div className="relative">
                <select 
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl py-3 px-4 appearance-none text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                >
                  <option>Term A 2025</option>
                  <option>Term B 2025</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-sm font-bold text-slate-900">Rules</h3>
          <div className="space-y-3 max-w-4xl">
             <div className="flex items-center justify-between p-5 border border-slate-100 rounded-2xl group hover:border-slate-200 transition-colors">
               <span className="text-sm font-medium text-slate-700">Attempts Allowed</span>
               <div className="w-20 bg-slate-50 border border-slate-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                 <input 
                    type="number" 
                    value={attempts}
                    onChange={(e) => setAttempts(parseInt(e.target.value) || 0)}
                    className="w-full bg-transparent py-2 px-4 text-sm font-bold text-slate-700 text-center focus:outline-none" 
                  />
               </div>
             </div>
             
             <div className="flex items-center justify-between p-5 border border-slate-100 rounded-2xl group hover:border-slate-200 transition-colors">
               <span className="text-sm font-medium text-slate-700">Minimum Score to Pass (%)</span>
               <div className="w-20 bg-slate-50 border border-slate-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500 transition-all">
                 <input 
                    type="number" 
                    value={passScore}
                    onChange={(e) => setPassScore(parseInt(e.target.value) || 0)}
                    className="w-full bg-transparent py-2 px-4 text-sm font-bold text-slate-700 text-center focus:outline-none" 
                  />
               </div>
             </div>

             <div className="flex items-center justify-between p-5 border border-slate-100 rounded-2xl group hover:border-slate-200 transition-colors">
               <span className="text-sm font-medium text-slate-700">Shuffle Questions</span>
               <button 
                onClick={() => setShuffleQuestions(!shuffleQuestions)}
                className={`w-12 h-6 rounded-full relative p-1 transition-all duration-300 ${shuffleQuestions ? 'bg-blue-600' : 'bg-slate-200'}`}
               >
                  <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 transform ${shuffleQuestions ? 'translate-x-6' : 'translate-x-0'}`}></div>
               </button>
             </div>
          </div>
        </div>
      </div>
    </>
  );

  const renderStep4 = () => (
    <>
      <div className="space-y-2">
        <h2 className="text-xl font-bold text-slate-900">Review & Publish</h2>
        <p className="text-sm text-slate-500 font-medium">Verify all details before publishing this assignment</p>
      </div>

      <div className="space-y-8 animate-in fade-in duration-500">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                <Target className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900">Targeting</h3>
            </div>
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Grade</p>
                <p className="font-bold text-slate-700">{selectedGrade}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Class</p>
                <p className="font-bold text-slate-700">{selectedClass}</p>
              </div>
              <div className="space-y-1 col-span-2">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Assignment Target</p>
                <div className="flex items-center gap-2 mt-1">
                   <span className="px-3 py-1 bg-white border border-slate-200 text-[10px] font-black rounded-lg uppercase tracking-wider text-slate-600">
                      {assignType === 'entire' ? 'Entire Class' : `${selectedStudents.length} Individual Students`}
                   </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100 space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900">Content</h3>
            </div>
            <div className="grid grid-cols-2 gap-y-4 text-sm">
              <div className="space-y-1 col-span-2">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Title</p>
                <p className="font-bold text-slate-700">{assignmentTitle || 'math question'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Topic</p>
                <p className="font-bold text-slate-700">{selectedTopic || 'Not Selected'}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Skill Focus</p>
                <p className="font-bold text-slate-700">{selectedSkillFocus || 'Not Selected'}</p>
              </div>
            </div>
          </div>

          <div className="bg-slate-50/50 p-6 rounded-2xl border border-slate-100 space-y-6 md:col-span-2">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-900">Settings & Rules</h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 text-sm">
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Type</p>
                <p className="font-bold text-slate-700">{assignmentType}</p>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Deadline</p>
                <div className="flex items-center gap-2 mt-1 font-bold text-red-500">
                  <Calendar className="w-3.5 h-3.5" />
                  {deadline || 'Not Set'}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Time Limit</p>
                <div className="flex items-center gap-2 mt-1 font-bold text-slate-700">
                  <Clock className="w-3.5 h-3.5 text-slate-300" />
                  {timeLimit ? `${timeLimit} mins` : 'Unlimited'}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Term</p>
                <p className="font-bold text-slate-700">{term}</p>
              </div>
              
              <div className="col-span-full border-t border-slate-100 pt-4 flex gap-6">
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 bg-white border border-slate-100 rounded-lg flex items-center justify-center font-black text-blue-600 text-xs">
                     {attempts}
                   </div>
                   <p className="text-xs font-bold text-slate-500">Attempts</p>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className="w-8 h-8 bg-white border border-slate-100 rounded-lg flex items-center justify-center font-black text-blue-600 text-xs">
                     {passScore}%
                   </div>
                   <p className="text-xs font-bold text-slate-500">Passing Score</p>
                 </div>
                 <div className="flex items-center gap-3">
                   <div className={`w-8 h-8 border border-slate-100 rounded-lg flex items-center justify-center font-black text-xs ${shuffleQuestions ? 'bg-blue-600 text-white' : 'bg-white text-slate-300'}`}>
                     {shuffleQuestions ? 'ON' : 'OFF'}
                   </div>
                   <p className="text-xs font-bold text-slate-500">Shuffle</p>
                 </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-600 rounded-2xl p-6 text-white flex items-center justify-between shadow-xl shadow-blue-600/20">
          <div className="flex items-center gap-4">
             <div className="p-3 bg-white/10 rounded-xl">
               <Rocket className="w-6 h-6" />
             </div>
             <div>
               <h4 className="font-black text-lg leading-none mb-1">Ready to Launch?</h4>
               <p className="text-xs font-bold text-white/70">Students will be notified immediately upon publishing</p>
             </div>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div className="p-8 space-y-8 max-w-[1200px] mx-auto bg-slate-50 min-h-screen font-sans">
      <div className="space-y-1">
        <h1 className="text-2xl font-bold text-slate-900">Create New Assignment</h1>
        <p className="text-sm text-slate-500 font-medium">Follow the steps to create and publish your assignment</p>
      </div>

      {renderStepper()}

      <div className="bg-white rounded-3xl border border-slate-200 p-8 space-y-10 shadow-sm min-h-[600px]">
        {step === 1 ? renderStep1() : 
         step === 2 ? renderStep2() : 
         step === 3 ? renderStep3() : renderStep4()}
      </div>

      <div className="flex items-center justify-between">
        <button 
          onClick={onCancel}
          className="px-6 py-2.5 text-slate-400 font-bold text-sm hover:text-red-500 transition-colors"
        >
          Cancel
        </button>
        <div className="flex items-center gap-3">
          {step > 1 && (
            <button 
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </button>
          )}
          <button 
            disabled={step === 1 && !isStep1Valid}
            onClick={() => {
              if (step < 4) setStep(step + 1);
              else onCancel(); // Finish flow
            }}
            className={`flex items-center gap-2 px-8 py-3 bg-blue-600 text-white font-black rounded-xl shadow-lg shadow-blue-600/20 transition-all group text-sm ${
              step === 1 && !isStep1Valid ? 'opacity-50 cursor-not-allowed shadow-none' : 'hover:bg-blue-700'
            }`}
          >
            {step === 4 ? 'Confirm & Publish' : 'Next'}
            {step < 4 && <ArrowRight className={`w-5 h-5 transition-transform ${step === 1 && !isStep1Valid ? '' : 'group-hover:translate-x-1'}`} />}
            {step === 4 && <Rocket className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateAssignment;
