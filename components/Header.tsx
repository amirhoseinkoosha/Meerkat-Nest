import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, LogOut, AlertCircle } from 'lucide-react';

interface HeaderProps {
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const confirmRef = useRef<HTMLDivElement>(null);

  // Close the confirmation popover when clicking outside of it
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (confirmRef.current && !confirmRef.current.contains(event.target as Node)) {
        setShowLogoutConfirm(false);
      }
    };
    if (showLogoutConfirm) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showLogoutConfirm]);

  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
      <div className="flex-1 max-w-md relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
        <input 
          type="text" 
          placeholder="Search for students, classes..."
          className="w-full bg-slate-50 border border-slate-200 rounded-full py-2.5 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative text-slate-500 hover:text-blue-600 transition-colors">
          <Bell className="w-6 h-6" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 border-2 border-white rounded-full flex items-center justify-center text-[10px] text-white font-bold">3</span>
        </button>

        <div className="flex items-center gap-3 pl-6 border-l border-slate-200 relative">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-800">Ms. Rahimi</p>
            <p className="text-xs text-slate-500 font-medium">Teacher</p>
          </div>
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold border-2 border-white shadow-sm ring-1 ring-slate-100 mr-2">
            MR
          </div>
          
          <div className="relative" ref={confirmRef}>
            <button 
              onClick={() => setShowLogoutConfirm(!showLogoutConfirm)}
              className={`p-2 rounded-xl transition-all ${showLogoutConfirm ? 'bg-red-50 text-red-600' : 'text-slate-400 hover:text-red-600 hover:bg-red-50'}`}
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>

            {/* Inline Logout Confirmation Popover */}
            {showLogoutConfirm && (
              <div className="absolute right-0 mt-3 w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 z-50 animate-in fade-in zoom-in-95 duration-200 origin-top-right">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-red-50 rounded-lg flex items-center justify-center shrink-0">
                      <AlertCircle className="w-4 h-4 text-red-600" />
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-sm font-bold text-slate-900 leading-none">Confirm Logout</h4>
                      <p className="text-xs text-slate-500 font-medium leading-relaxed">Are you sure you want to end your session?</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setShowLogoutConfirm(false)}
                      className="flex-1 px-3 py-2 bg-slate-50 text-slate-600 text-xs font-bold rounded-lg hover:bg-slate-100 transition-colors"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={onLogout}
                      className="flex-1 px-3 py-2 bg-red-600 text-white text-xs font-bold rounded-lg hover:bg-red-700 transition-all shadow-sm"
                    >
                      Logout
                    </button>
                  </div>
                </div>
                {/* Visual arrow for the popover */}
                <div className="absolute -top-1.5 right-4 w-3 h-3 bg-white border-t border-l border-slate-200 rotate-45"></div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
