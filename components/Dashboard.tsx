
import React from 'react';
import { 
  Plus, 
  BarChart3, 
  ChevronRight, 
  LayoutGrid, 
  List, 
  AlertTriangle,
  Zap,
  Clock,
  ClipboardList
} from 'lucide-react';
import { 
  MOCK_CLASSES, 
  MOCK_ASSIGNMENTS, 
  MOCK_ALERTS, 
  STUDENTS_NEEDING_ATTENTION,
  MOCK_STUDENTS,
  COLORS 
} from '../constants';
import { Student } from '../types';

interface DashboardProps {
  onSelectStudent?: (student: Student) => void;
  onCreateAssignment?: (initialData?: { grade: string, class: string }) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onSelectStudent, onCreateAssignment }) => {
  const handleStudentClick = (name: string) => {
    const student = MOCK_STUDENTS.find(s => s.name.toLowerCase().includes(name.split(' ')[0].toLowerCase()));
    if (student && onSelectStudent) {
      onSelectStudent(student);
    }
  };

  const handleAssignToClass = (clsName: string) => {
    // Parsing "Grade 5A" to Grade: "Grade 5" and Class: "5A"
    const gradePart = clsName.split(/[A-Z]/)[0].trim(); // "Grade 5"
    const classPart = clsName.replace(gradePart, '').trim(); // "A" or "5A" 
    // In our CreateAssignment.tsx, class is expected as "5A"
    // Let's make it robust based on the CreateAssignment.tsx logic
    const gradeNum = gradePart.split(' ')[1];
    const finalClass = clsName.includes(gradeNum) ? classPart : `${gradeNum}${classPart}`;

    if (onCreateAssignment) {
      onCreateAssignment({ grade: gradePart, class: clsName.split(' ')[1] + classPart });
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-[1600px] mx-auto">
      {/* Page Heading */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
          <p className="text-slate-500">Welcome back, Ms. Rahimi</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <BarChart3 className="w-4 h-4" />
            View Reports
          </button>
          <button 
            onClick={() => onCreateAssignment?.()}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/20"
          >
            <Plus className="w-5 h-5" />
            Create Assignment
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard 
          icon={<AlertTriangle className="w-6 h-6" />}
          title="Students at Risk"
          value="1"
          description="Low mastery or missed tasks"
          color="bg-indigo-50 text-indigo-600"
          action="View Students"
        />
        <SummaryCard 
          icon={<Zap className="w-6 h-6 text-amber-500" />}
          title="Skill Drop Alert"
          value="-12%"
          description="Fractions (last 7 days)"
          color="bg-amber-50 text-amber-600"
          action="Review Skill"
        />
        <SummaryCard 
          icon={<ClipboardList className="w-6 h-6 text-blue-500" />}
          title="Pending Reviews"
          value="3"
          description="Ungraded assignments"
          color="bg-blue-50 text-blue-600"
          action="Review Assignments"
        />
        <SummaryCard 
          icon={<Clock className="w-6 h-6 text-cyan-500" />}
          title="Upcoming Deadlines"
          value="1"
          description="Due in 48 hours"
          color="bg-cyan-50 text-cyan-600"
          action="View Deadlines"
        />
      </div>

      {/* Alerts & Deadlines Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-800">Alerts Feed</h2>
          </div>
          <div className="p-6 space-y-4">
            {MOCK_ALERTS.map(alert => (
              <div key={alert.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 border-white shadow-sm ${
                    alert.type === 'danger' ? 'bg-red-100 text-red-600' :
                    alert.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                    alert.type === 'success' ? 'bg-emerald-100 text-emerald-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {alert.type === 'danger' ? <AlertTriangle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                  </div>
                  <span className="font-medium text-slate-700">{alert.content}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-slate-500 transition-colors" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 flex flex-col">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-800">Deadlines</h2>
          </div>
          <div className="p-6 flex-1 space-y-6">
            <DeadlineItem title="Fractions Practice" time="2 days" grade="5A" color="bg-blue-600" />
            <DeadlineItem title="Geometry Quiz" time="5 days" grade="5A" color="bg-blue-600" />
            <DeadlineItem title="Algebra Basics" time="7 days" grade="5A" color="bg-blue-600" />
          </div>
          <div className="p-6 pt-0">
            <button className="w-full flex items-center justify-center gap-2 py-3 border-2 border-blue-600 text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-all">
              <Plus className="w-4 h-4 rotate-45" /> 
              <span className="rotate-0">Send Bulk Reminder</span>
            </button>
          </div>
        </div>
      </div>

      {/* My Classes Grid */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-800">My Classes</h2>
          <div className="flex bg-slate-100 p-1 rounded-lg">
            <button className="p-1.5 bg-white rounded-md shadow-sm text-blue-600"><LayoutGrid className="w-4 h-4" /></button>
            <button className="p-1.5 text-slate-500 hover:text-slate-800 transition-colors"><List className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          {MOCK_CLASSES.map(cls => (
            <ClassCard 
              key={cls.id} 
              cls={cls} 
              onAssign={() => handleAssignToClass(cls.name)} 
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Assignments */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-800">Active Assignments</h2>
          </div>
          <div className="p-6">
            <table className="w-full">
              <thead>
                <tr className="text-xs font-bold text-slate-400 uppercase tracking-wider text-left">
                  <th className="pb-4">Assignment</th>
                  <th className="pb-4">Class</th>
                  <th className="pb-4">Progress</th>
                  <th className="pb-4">Deadline</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {MOCK_ASSIGNMENTS.map(asgn => (
                  <tr key={asgn.id} className="group hover:bg-slate-50 transition-colors">
                    <td className="py-4 font-bold text-slate-700">{asgn.name}</td>
                    <td className="py-4">
                      <span className="px-2 py-1 bg-blue-600 text-white text-[10px] font-bold rounded">
                        {asgn.class}
                      </span>
                    </td>
                    <td className="py-4 w-48">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600" style={{ width: `${asgn.progress}%` }}></div>
                        </div>
                        <span className="text-sm font-bold text-slate-600">{asgn.progress}%</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm font-medium text-slate-500">{asgn.deadline}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-800">Quick Actions</h2>
          </div>
          <div className="p-6 space-y-4">
            <ActionItem 
              icon={<Plus className="w-5 h-5" />} 
              title="Create New Assignment" 
              desc="Start from scratch or template"
              color="bg-blue-100 text-blue-600"
              onClick={() => onCreateAssignment?.()}
            />
            <ActionItem 
              icon={<BarChart3 className="w-5 h-5" />} 
              title="Add Challenge Questions" 
              desc="For high performers"
              color="bg-emerald-100 text-emerald-600"
            />
            <ActionItem 
              icon={<AlertTriangle className="w-5 h-5" />} 
              title="Assign Remedial Task" 
              desc="For struggling students"
              color="bg-amber-100 text-amber-600"
            />
          </div>
        </div>
      </div>

      {/* Students Needing Attention */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800">Students Needing Attention</h2>
        </div>
        <div className="p-6">
          <table className="w-full">
            <thead>
              <tr className="text-xs font-bold text-slate-400 uppercase tracking-wider text-left">
                <th className="pb-4">Student</th>
                <th className="pb-4">Class</th>
                <th className="pb-4">Issue</th>
                <th className="pb-4">Mastery</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {STUDENTS_NEEDING_ATTENTION.map(st => (
                <tr key={st.id}>
                  <td className="py-4">
                    <button 
                      onClick={() => handleStudentClick(st.name)}
                      className="flex items-center gap-3 text-left hover:opacity-80 transition-opacity"
                    >
                      <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-xs border-2 border-white shadow-sm ring-1 ring-slate-100">
                        {st.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-slate-800 hover:text-blue-600 transition-colors">{st.name}</p>
                        <p className="text-xs text-slate-500">Struggling with Fractions - needs intervention</p>
                      </div>
                    </button>
                  </td>
                  <td className="py-4">
                    <span className="px-2 py-1 bg-blue-600 text-white text-[10px] font-bold rounded">{st.class}</span>
                  </td>
                  <td className="py-4">
                    <span className="px-3 py-1 bg-red-100 text-red-600 text-xs font-bold rounded-full">{st.issue}</span>
                  </td>
                  <td className="py-4 w-48">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-red-500" style={{ width: `${st.mastery}%` }}></div>
                      </div>
                      <span className="text-sm font-bold text-slate-600">{st.mastery}%</span>
                    </div>
                  </td>
                  <td className="py-4 text-right">
                    <div className="flex items-center justify-end gap-3">
                      <button 
                        onClick={() => handleStudentClick(st.name)}
                        className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        View Profile
                      </button>
                      <button 
                        onClick={() => handleAssignToClass(st.class)}
                        className="px-4 py-1.5 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Assign Task
                      </button>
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

const SummaryCard: React.FC<{ icon: React.ReactNode, title: string, value: string, description: string, color: string, action: string }> = ({ icon, title, value, description, color, action }) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className={`p-3 rounded-xl ${color}`}>
        {icon}
      </div>
      <span className="text-3xl font-bold text-slate-900">{value}</span>
    </div>
    <div>
      <h3 className="font-bold text-slate-800 mb-1">{title}</h3>
      <p className="text-xs text-slate-500 font-medium mb-4">{description}</p>
      <button className="text-blue-600 text-sm font-bold flex items-center gap-1 group">
        {action}
        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>
  </div>
);

const DeadlineItem: React.FC<{ title: string, time: string, grade: string, color: string }> = ({ title, time, grade, color }) => (
  <div className="flex items-center gap-4 relative">
    <div className="relative">
      <div className={`w-2 h-2 rounded-full ${color}`}></div>
      <div className="absolute top-2 bottom-[-24px] left-[3.5px] w-[1px] bg-slate-100"></div>
    </div>
    <div className="flex-1">
      <p className="font-bold text-slate-800 leading-none mb-1">{title}</p>
      <p className="text-xs font-semibold text-slate-400">
        <span className="text-red-500">{time}</span> • {grade}
      </p>
    </div>
  </div>
);

const ClassCard: React.FC<{ cls: any, onAssign?: () => void }> = ({ cls, onAssign }) => (
  <div className="p-6 border border-slate-200 rounded-2xl hover:border-blue-300 hover:shadow-lg transition-all">
    <div className="flex justify-between items-center mb-6">
      <div>
        <h3 className="text-lg font-bold text-slate-800">{cls.name}</h3>
        <p className="text-sm text-slate-500 font-medium">{cls.studentCount} students</p>
      </div>
      <span className="px-3 py-1 bg-red-100 text-red-600 text-xs font-bold rounded-full">
        {cls.atRiskCount} at risk
      </span>
    </div>
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-bold text-slate-500">
          <span>Avg Mastery</span>
          <span>{cls.avgMastery}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600" style={{ width: `${cls.avgMastery}%` }}></div>
        </div>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-bold text-slate-500">
          <span>Completion</span>
          <span>{cls.completion}%</span>
        </div>
        <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600" style={{ width: `${cls.completion}%` }}></div>
        </div>
      </div>
    </div>
    <div className="mt-6 pt-6 border-t border-slate-100 flex gap-3">
      <button className="flex-1 bg-blue-600 text-white font-bold py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-sm text-sm">
        View Class
      </button>
      <button 
        onClick={onAssign}
        className="flex-1 bg-white border border-slate-200 text-slate-700 font-bold py-2.5 rounded-xl hover:bg-slate-50 transition-colors text-sm"
      >
        Assign
      </button>
    </div>
  </div>
);

const ActionItem: React.FC<{ icon: React.ReactNode, title: string, desc: string, color: string, onClick?: () => void }> = ({ icon, title, desc, color, onClick }) => (
  <div 
    onClick={onClick}
    className="flex items-center gap-4 p-4 border border-slate-100 rounded-xl hover:bg-slate-50 hover:border-blue-200 transition-all cursor-pointer group"
  >
    <div className={`p-3 rounded-xl ${color} group-hover:scale-110 transition-transform`}>
      {icon}
    </div>
    <div>
      <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
      <p className="text-xs text-slate-500 font-medium">{desc}</p>
    </div>
  </div>
);

export default Dashboard;
