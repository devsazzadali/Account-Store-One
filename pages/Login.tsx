
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, Github, Chrome, ShieldCheck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { setUser, setRole } = useAppContext();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      // Check for Admin Credentials
      if ((email === 'admin@admin.com' || email === 'admin') && password === 'admin') {
        setRole('ADMIN');
        setUser({
          id: 'admin-1',
          name: 'Ultimate Administrator',
          email: 'admin@admin.com',
          avatar: 'https://i.pravatar.cc/150?u=admin',
          role: 'ADMIN',
          balance: 999999.99
        });
        navigate('/admin');
      } else {
        setRole('USER');
        setUser({
          id: 'u1',
          name: 'Standard User',
          email: email || 'user@example.com',
          avatar: 'https://i.pravatar.cc/150?u=demo',
          role: 'USER',
          balance: 500.00
        });
        navigate('/dashboard');
      }
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 py-20 relative overflow-hidden animate-in fade-in duration-700">
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#ff4d4d]/5 rounded-full blur-[120px] animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] animate-pulse delay-700"></div>

      <div className="w-full max-w-md glass-panel p-10 rounded-[2.5rem] border border-slate-200 dark:border-white/10 shadow-2xl relative z-10 transition-all duration-500">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-[#ff4d4d] rounded-3xl text-white font-bold text-2xl mb-6 shadow-xl shadow-[#ff4d4d]/20 animate-bounce transition-all duration-1000">AS</div>
          <h2 className="text-3xl font-black mb-2 dark:text-white tracking-tighter uppercase">Marketplace Access</h2>
          <p className="text-slate-500 text-sm font-medium">Use email 'admin' and pass 'admin' for demo</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Identity (Email)</label>
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#ff4d4d] transition-colors" size={18} />
              <input 
                type="text" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@admin.com"
                className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-[#ff4d4d]/20 outline-none transition-all dark:text-white"
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center px-1">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Security Pass</label>
              <button type="button" className="text-xs font-bold text-[#ff4d4d] hover:underline">Forgot?</button>
            </div>
            <div className="relative group">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#ff4d4d] transition-colors" size={18} />
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-2xl py-3.5 pl-12 pr-4 focus:ring-2 focus:ring-[#ff4d4d]/20 outline-none transition-all dark:text-white"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-[#ff4d4d] text-white py-4 rounded-2xl font-black text-lg shadow-xl shadow-[#ff4d4d]/30 hover:bg-[#e64444] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
            ) : (
              <>Sign In <ArrowRight size={20} /></>
            )}
          </button>
        </form>

        <div className="mt-8 relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-white/10"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase font-black text-slate-400 tracking-widest">
            <span className="bg-white dark:bg-[#1e1e1e] px-4">Social Login</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <button className="flex items-center justify-center gap-2 py-3 border border-slate-200 dark:border-white/10 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all font-bold text-sm dark:text-white">
            <Chrome size={18} /> Google
          </button>
          <button className="flex items-center justify-center gap-2 py-3 border border-slate-200 dark:border-white/10 rounded-2xl hover:bg-slate-50 dark:hover:bg-white/5 transition-all font-bold text-sm dark:text-white">
            <Github size={18} /> Github
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest">
          <ShieldCheck size={14} className="text-emerald-500" /> Secure marketplace environment
        </div>
      </div>
    </div>
  );
};

export default Login;
