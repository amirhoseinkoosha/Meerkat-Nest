
import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import Classes from './components/Classes';
import ClassDashboard from './components/ClassDashboard';
import StudentProfile from './components/StudentProfile';
import Assignments from './components/Assignments';
import { Student } from './types';

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [selectedClassId, setSelectedClassId] = useState<string | null>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [isCreatingAssignment, setIsCreatingAssignment] = useState<boolean>(false);
  const [assignmentInitialData, setAssignmentInitialData] = useState<{ grade: string, class: string } | null>(null);
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Reset scroll to top whenever navigation changes
  useLayoutEffect(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [activeTab, selectedClassId, selectedStudent, isCreatingAssignment]);

  // Simple persisted auth (for demo purposes)
  useEffect(() => {
    const auth = localStorage.getItem('is_authenticated');
    if (auth === 'true') setIsAuthenticated(true);
  }, []);

  const handleLogin = (success: boolean) => {
    if (success) {
      setIsAuthenticated(true);
      localStorage.setItem('is_authenticated', 'true');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('is_authenticated');
  };

  const handleNavigate = (path: string) => {
    setActiveTab(path);
    setSelectedClassId(null);
    setSelectedStudent(null);
    setIsCreatingAssignment(false);
    setAssignmentInitialData(null);
  };

  const handleStartCreateAssignment = (initialData?: { grade: string, class: string }) => {
    setAssignmentInitialData(initialData || null);
    setIsCreatingAssignment(true);
    setActiveTab('assignments');
    setSelectedClassId(null);
    setSelectedStudent(null);
  };

  const handleSelectClass = (id: string) => {
    setSelectedClassId(id);
    setSelectedStudent(null);
  };

  const handleSelectStudent = (student: Student) => {
    setSelectedStudent(student);
    setActiveTab('classes'); // Switch to classes tab context where StudentProfile is rendered
  };

  const handleBackFromProfile = () => {
    setSelectedStudent(null);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeTab={activeTab} onNavigate={handleNavigate} />
      
      <main className="flex-1 flex flex-col min-w-0">
        <Header onLogout={handleLogout} />
        
        <div ref={scrollContainerRef} className="flex-1 overflow-auto">
          {activeTab === 'dashboard' && (
            <Dashboard 
              onSelectStudent={handleSelectStudent} 
              onCreateAssignment={handleStartCreateAssignment} 
            />
          )}
          {activeTab === 'assignments' && (
            <Assignments 
              initialCreateMode={isCreatingAssignment} 
              initialData={assignmentInitialData}
              onCancelCreate={() => {
                setIsCreatingAssignment(false);
                setAssignmentInitialData(null);
              }} 
            />
          )}
          {activeTab === 'classes' && (
            selectedStudent ? (
              <StudentProfile student={selectedStudent} onBack={handleBackFromProfile} />
            ) : selectedClassId ? (
              <ClassDashboard classId={selectedClassId} onSelectStudent={handleSelectStudent} />
            ) : (
              <Classes onSelectClass={handleSelectClass} />
            )
          )}
          {activeTab !== 'dashboard' && activeTab !== 'classes' && activeTab !== 'assignments' && (
            <div className="p-8 flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-8 h-8">
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-slate-800 capitalize">{activeTab.replace('-', ' ')} Page</h2>
                <p className="text-slate-500 max-w-xs mx-auto mt-2">
                  This section is currently being updated for Meerkat Nest. Please check back soon!
                </p>
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className="mt-6 px-6 py-2 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors"
                >
                  Back to Dashboard
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
