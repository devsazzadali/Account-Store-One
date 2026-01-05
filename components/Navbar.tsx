
import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Menu, 
  Bell, 
  User as UserIcon, 
  ChevronDown,
  LogOut,
  ShieldCheck,
  Globe,
  X
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Navbar: React.FC = () => {
  const { user, role, categories, notifications, setRole, siteConfig } = useAppContext();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowSearchDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?q=${encodeURIComponent(searchQuery)}`);
      setShowSearchDropdown(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#1e1e1e] border-b border-slate-200 dark:border-white/5 transition-all duration-300">
      <div className="max-w-[1440px] mx-auto px-4">
        <div className="flex items-center justify-between h-[72px] gap-4">
          
          {/* Logo & Category Button */}
          <div className="flex items-center gap-4 shrink-0">
            <Link to="/" className="flex items-center group">
              <div className="w-10 h-10 bg-[#ff4d4d] rounded-xl flex items-center justify-center text-white font-black text-xl shadow-2xl group-hover:rotate-6 transition-transform">
                AS
              </div>
              <span className="ml-3 font-black text-xl hidden xl:block text-black dark:text-white tracking-tighter">
                {siteConfig.storeName}
              </span>
            </Link>
            
            <button className="hidden lg:flex items-center gap-2 text-black dark:text-white font-bold hover:text-[#ff4d4d] transition-colors ml-4">
              <Menu size={20} />
              <span className="text-sm">Categories</span>
            </button>
          </div>

          {/* Search Bar */}
          <div ref={searchRef} className="flex-grow flex items-center max-w-4xl relative">
            <form onSubmit={handleSearchSubmit} className="flex w-full bg-slate-100 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-lg overflow-hidden focus-within:border-[#ff4d4d]/50 transition-all">
              <input 
                type="text" 
                placeholder="Search for services, accounts, verification and more..."
                className="flex-grow bg-transparent py-2.5 px-4 text-sm text-black dark:text-white focus:outline-none placeholder:text-slate-500"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setShowSearchDropdown(e.target.value.length > 0);
                }}
                onFocus={() => searchQuery.length > 0 && setShowSearchDropdown(true)}
              />
              <button 
                type="submit"
                className="bg-[#ff4d4d] text-white px-5 flex items-center justify-center hover:bg-[#e64444] transition-colors"
              >
                <Search size={20} />
              </button>
            </form>

            {/* Search Dropdown */}
            {showSearchDropdown && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/10 rounded-xl shadow-2xl overflow-hidden z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="p-4 border-b border-slate-100 dark:border-white/5 bg-slate-50 dark:bg-black/20 flex justify-between items-center">
                  <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Suggested Categories</span>
                  <button onClick={() => setShowSearchDropdown(false)} className="text-slate-400 hover:text-red-500 transition-colors">
                    <X size={14} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-3">
                  {categories.slice(0, 6).map(cat => (
                    <Link 
                      key={cat.id} 
                      to={`/shop?category=${cat.id}`}
                      onClick={() => setShowSearchDropdown(false)}
                      className="flex items-center gap-4 p-3 hover:bg-slate-50 dark:hover:bg-white/5 rounded-xl transition-all group"
                    >
                      <div className="w-12 h-12 bg-slate-100 dark:bg-white/5 rounded-lg flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                        {cat.icon}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-black dark:text-white">{cat.name}</p>
                        <p className="text-[10px] text-slate-500 font-medium">Browse verified listings</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button className="hidden sm:flex items-center gap-2 px-3 py-2 text-black dark:text-slate-400 hover:text-[#ff4d4d] transition-colors">
              <Globe size={18} />
              <span className="text-xs font-bold uppercase">EN | USD</span>
            </button>

            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center gap-3 p-1.5 bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5 rounded-xl transition-all"
                >
                  <img src={user.avatar} className="w-8 h-8 rounded-lg border-2 border-[#ff4d4d]" alt="avatar" />
                  <ChevronDown size={14} className="text-slate-500 hidden sm:block" />
                </button>

                {isUserMenuOpen && (
                  <div className="absolute top-12 right-0 w-60 bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/10 rounded-xl shadow-2xl p-2 mt-2 z-[70] animate-in zoom-in-95 duration-150">
                    <div className="px-4 py-4 border-b border-slate-100 dark:border-white/5 mb-2 bg-slate-50 dark:bg-black/20 rounded-t-lg">
                      <p className="text-sm font-bold truncate text-black dark:text-white">{user.name}</p>
                      <p className="text-xs text-slate-500 font-bold">${user.balance.toFixed(2)}</p>
                    </div>
                    <Link to="/dashboard" onClick={() => setIsUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg transition-colors text-sm font-bold text-black dark:text-slate-300">
                      <UserIcon size={16} /> Dashboard
                    </Link>
                    {role === 'ADMIN' && (
                      <Link to="/admin" onClick={() => setIsUserMenuOpen(false)} className="flex items-center gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-white/5 rounded-lg transition-colors text-sm font-black text-[#ff4d4d]">
                        <ShieldCheck size={16} /> Admin Hub
                      </Link>
                    )}
                    <button onClick={() => { setRole('USER'); navigate('/login'); setIsUserMenuOpen(false); }} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-500/10 rounded-lg transition-colors text-sm font-bold text-red-500 border-t border-slate-100 dark:border-white/5 mt-2 pt-2">
                      <LogOut size={16} /> Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="bg-[#ff4d4d] text-white px-5 py-2.5 rounded-lg font-black text-sm flex items-center gap-2 hover:bg-[#e64444] transition-all">
                <UserIcon size={18} />
                <span className="hidden sm:inline uppercase">Login</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
