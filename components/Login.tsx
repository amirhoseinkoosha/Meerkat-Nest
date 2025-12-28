import React, { useState } from 'react';
import { Lock, User, Eye, EyeOff, CheckCircle, GraduationCap } from 'lucide-react';

interface LoginProps {
  onLogin: (success: boolean) => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'teacher' && password === '123') {
      onLogin(true);
    } else {
      setError('Invalid username or password');
    }
  };

  const handleDemo = () => {
    setUsername('teacher');
    setPassword('123');
    setTimeout(() => onLogin(true), 500);
  };

  return (
    <div className="min-h-screen flex bg-white font-sans overflow-hidden">
      {/* Left Panel: Information & Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#F1F5F9] flex-col justify-center px-16 xl:px-24 border-r border-slate-100">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
              <GraduationCap className="w-7 h-7" />
            </div>
            <span className="text-2xl font-bold text-slate-900">Meerkat Nest</span>
          </div>
          
          <div className="space-y-6 max-w-lg">
            <h1 className="text-5xl font-bold text-slate-900 leading-tight">
              Welcome to Meerkat Nest
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              Your school's dashboard to monitor and support each student's personal learning journey. 
              Track progress, identify gaps, and provide targeted guidance — all in one place.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel: Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="max-w-md w-full space-y-10">
          <div className="space-y-3">
            <h2 className="text-xl font-bold text-slate-900">Welcome To Meerkat Nest</h2>
            <p className="text-sm text-slate-500 leading-relaxed">
              Your username and password have been created by our technical team. Please enter them above to access your school dashboard and start monitoring student learning.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <div className="relative">
                <input 
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Username"
                  className="w-full bg-white border-2 border-slate-200 rounded-xl py-4 px-5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all font-medium"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="relative">
                <input 
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-white border-2 border-slate-200 rounded-xl py-4 px-5 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600 transition-all font-medium pr-12"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {error && <p className="text-red-500 text-sm font-bold">{error}</p>}

            <button 
              type="submit"
              className="w-full bg-blue-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-600/20 hover:bg-blue-700 active:scale-[0.98] transition-all text-base"
            >
              Login To The Panel
            </button>
          </form>

          <div className="space-y-6 pt-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Need some guidance?</span>
              <a href="#" className="font-bold text-blue-600 hover:text-blue-700 transition-colors">Contact Support</a>
            </div>

            <div className="flex flex-col items-center gap-4 pt-6 border-t border-slate-100">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Quick Access</p>
              <button 
                onClick={handleDemo}
                className="inline-flex items-center gap-2 px-8 py-3 bg-blue-50 text-blue-600 font-bold rounded-xl border border-blue-100 hover:bg-blue-100 transition-all w-full justify-center"
              >
                <CheckCircle className="w-5 h-5" />
                Demo for Teachers
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;