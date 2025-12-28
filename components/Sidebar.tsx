
import React from 'react';
import { NAVIGATION, COLORS } from '../constants';

interface SidebarProps {
  activeTab: string;
  onNavigate: (path: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, onNavigate }) => {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-6 h-6">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
        </div>
        <span className="text-xl font-bold text-slate-800">Meerkat Nest</span>
      </div>

      <nav className="flex-1 px-4 mt-4">
        <ul className="space-y-1">
          {NAVIGATION.map((item) => {
            const isActive = activeTab === item.path;
            return (
              <li key={item.path}>
                <button
                  onClick={() => onNavigate(item.path)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700'
                  }`}
                >
                  {item.icon}
                  <span className="font-medium">{item.name}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-blue-50 p-4 rounded-xl">
          <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider mb-2">School Admin</p>
          <p className="text-sm text-blue-900 leading-tight">Need technical help? Contact support.</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
