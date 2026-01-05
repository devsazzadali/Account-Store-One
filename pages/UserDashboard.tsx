import React from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { 
  ShoppingBag, 
  Bell, 
  Settings, 
  CreditCard, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  Package, 
  HeadphonesIcon,
  Search,
  ExternalLink,
  ArrowRight
} from 'lucide-react';

const UserDashboard: React.FC = () => {
  const { user, orders, notices, notifications } = useAppContext();

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'COMPLETED': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'PROCESSING': return 'text-indigo-600 bg-indigo-600/10 border-indigo-600/20';
      case 'PENDING': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default: return 'text-slate-500 bg-slate-500/10 border-slate-500/20';
    }
  };

  return (
    <div className="bg-slate-50 dark:bg-[#121212] min-h-screen text-black dark:text-slate-100 transition-colors">
      <div className="max-w-[1400px] mx-auto px-4 py-10">
        
        {/* Header Summary */}
        <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 rounded-2xl p-8 mb-8 flex flex-col md:flex-row justify-between items-center gap-8 shadow-sm dark:shadow-2xl">
          <div className="flex items-center gap-6">
            <div className="relative">
              <img src={user?.avatar} className="w-24 h-24 rounded-2xl object-cover border-4 border-[#ff4d4d] shadow-2xl" alt="Avatar" />
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 w-8 h-8 rounded-full border-4 border-white dark:border-[#1e1e1e] flex items-center justify-center text-white">
                <CheckCircle2 size={16} />
              </div>
            </div>
            <div>
              <h2 className="text-3xl font-black mb-1 text-black dark:text-white uppercase tracking-tighter">My Account</h2>
              <p className="text-slate-500 text-sm font-bold flex items-center gap-2">
                <ShieldCheck size={14} className="text-[#ff4d4d]" /> Verified Member • Since 2017
              </p>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="text-right">
              <p className="text-[10px] uppercase font-black text-slate-400 tracking-widest mb-1">Available Funds</p>
              <p className="text-4xl font-black text-black dark:text-white">${user?.balance.toFixed(2)}</p>
            </div>
            <button className="bg-[#ff4d4d] hover:bg-[#e64444] text-white px-6 py-4 rounded-xl shadow-xl shadow-[#ff4d4d]/20 font-black flex items-center gap-2 transition-all hover:-translate-y-1 active:translate-y-0 uppercase text-xs tracking-widest">
              <CreditCard size={20} /> Add Funds
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Navigation Sidebar */}
          <aside className="w-full lg:w-72 space-y-4">
            <nav className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 rounded-2xl p-2 shadow-sm">
              {[
                { label: 'Purchase History', icon: <ShoppingBag size={18} />, active: true },
                { label: 'Messages', icon: <Bell size={18} />, active: false, badge: '3' },
                { label: 'Security & Privacy', icon: <ShieldCheck size={18} />, active: false },
                { label: 'Linked Accounts', icon: <ExternalLink size={18} />, active: false },
                { label: 'Support Center', icon: <HeadphonesIcon size={18} />, active: false },
              ].map((item, i) => (
                <button 
                  key={i}
                  className={`w-full flex items-center justify-between p-4 rounded-xl transition-all ${item.active ? 'bg-[#ff4d4d] text-white shadow-xl' : 'hover:bg-slate-50 dark:hover:bg-white/5 text-slate-500 dark:text-slate-400 hover:text-black dark:hover:text-white'}`}
                >
                  <div className="flex items-center gap-3">
                    {item.icon}
                    <span className="text-xs font-black uppercase tracking-widest">{item.label}</span>
                  </div>
                  {item.badge ? (
                    <span className="bg-[#ff4d4d] text-white text-[10px] font-black px-1.5 rounded-full">{item.badge}</span>
                  ) : (
                    <ChevronRight size={16} className="opacity-30" />
                  )}
                </button>
              ))}
            </nav>

            <div className="bg-[#ff4d4d]/5 border border-[#ff4d4d]/10 rounded-2xl p-6">
              <h4 className="text-[10px] uppercase font-black text-[#ff4d4d] tracking-widest mb-2">Safety Tip</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                Never share your password or OTP with anyone, even if they claim to be from support.
              </p>
            </div>
          </aside>

          {/* Main Dashboard Panel */}
          <div className="flex-grow space-y-8">
            
            {/* Admin Announcements */}
            {notices.filter(n => n.active).length > 0 && (
              <div className="space-y-4">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Critical Updates</h3>
                {notices.filter(n => n.active).map(notice => (
                  <div key={notice.id} className="bg-white dark:bg-[#1e1e1e] border-l-4 border-[#ff4d4d] p-5 rounded-r-2xl shadow-sm flex items-center justify-between group">
                    <div>
                      <p className="text-sm font-bold text-black dark:text-white mb-1">{notice.content}</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase">{new Date(notice.createdAt).toLocaleDateString()}</p>
                    </div>
                    <button className="text-[10px] font-black uppercase text-[#ff4d4d] hover:text-[#ff3333] transition-colors">Dismiss</button>
                  </div>
                ))}
              </div>
            )}

            {/* Orders List */}
            <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 rounded-2xl overflow-hidden shadow-sm dark:shadow-2xl">
              <div className="px-8 py-6 border-b border-slate-100 dark:border-white/5 flex justify-between items-center bg-slate-50 dark:bg-black/20">
                <h3 className="font-black text-xs uppercase tracking-widest text-slate-500">Order tracking</h3>
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={14} />
                    <input type="text" placeholder="Search orders..." className="bg-white dark:bg-black/40 border border-slate-200 dark:border-white/5 rounded-lg py-1.5 pl-9 pr-4 text-[10px] focus:outline-none dark:text-white" />
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-[10px] font-black uppercase text-slate-400 tracking-widest bg-slate-50/50 dark:bg-white/2">
                      <th className="px-8 py-5">Digital Asset</th>
                      <th className="px-8 py-5">Investment</th>
                      <th className="px-8 py-5">Current Status</th>
                      <th className="px-8 py-5">Timestamp</th>
                      <th className="px-8 py-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                    {orders.length > 0 ? orders.map(order => (
                      <tr key={order.id} className="hover:bg-slate-50 dark:hover:bg-white/2 transition-colors group">
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-4">
                            <img src={order.productImage} className="w-12 h-12 rounded-lg object-cover border border-slate-200 dark:border-white/10 group-hover:scale-110 transition-transform" alt="asset" />
                            <div>
                              <p className="text-sm font-bold text-black dark:text-white group-hover:text-[#ff4d4d] transition-colors">{order.productName}</p>
                              <p className="text-[10px] text-slate-400 font-bold uppercase">Token: {order.id.slice(0, 8)}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <p className="text-sm font-black text-black dark:text-white">${order.totalPrice.toFixed(2)}</p>
                          <p className="text-[10px] text-slate-400 font-bold">Qty: {order.quantity}</p>
                        </td>
                        <td className="px-8 py-6">
                          <span className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest border ${getStatusColor(order.status)}`}>
                            {order.status}
                          </span>
                        </td>
                        <td className="px-8 py-6 text-[10px] text-slate-400 font-bold uppercase">
                          {new Date(order.createdAt).toLocaleDateString()}<br/>
                          {new Date(order.createdAt).toLocaleTimeString()}
                        </td>
                        <td className="px-8 py-6 text-right">
                          <button className="bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 border border-slate-200 dark:border-white/5 text-black dark:text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all">
                            View Data
                          </button>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="px-8 py-24 text-center">
                          <Package size={64} className="mx-auto mb-4 text-slate-300 dark:text-slate-700" />
                          <p className="text-slate-400 font-bold uppercase tracking-widest mb-6">No digital assets found</p>
                          <Link to="/shop" className="inline-flex items-center gap-2 bg-[#ff4d4d] text-white px-8 py-3 rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all">
                            Explore Store <ArrowRight size={16} />
                          </Link>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;