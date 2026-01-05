import React from 'react';
import { Link } from 'react-router-dom';
import { 
  MessageSquare, 
  UserPlus,
  ArrowRight
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Home: React.FC = () => {
  const { products, siteConfig, categories } = useAppContext();
  
  const featuredProducts = products.slice(0, 6);

  const Diamond = () => (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-blue-400" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L4.5 10L12 22L19.5 10L12 2Z" />
    </svg>
  );

  return (
    <div className="bg-slate-50 dark:bg-[#121212] min-h-screen text-black dark:text-slate-100 font-sans pb-20 transition-colors">
      <div className="max-w-[1440px] mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* LEFT SIDEBAR */}
          <aside className="w-full lg:w-[320px] shrink-0 space-y-6">
            <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 rounded-[2rem] overflow-hidden shadow-sm dark:shadow-2xl">
              <div className="p-8 text-center">
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 bg-[#ff4d4d] rounded-full flex items-center justify-center text-white text-4xl font-black border-4 border-white dark:border-[#1e1e1e] shadow-xl">
                    AS
                  </div>
                  <div className="absolute bottom-1 right-1 w-5 h-5 bg-emerald-500 border-4 border-white dark:border-[#1e1e1e] rounded-full"></div>
                </div>
                <h2 className="text-xl font-black mb-1 text-black dark:text-white">{siteConfig.storeName}</h2>
                <div className="flex items-center justify-center gap-1 mb-6">
                  <Diamond /><Diamond /><Diamond />
                  <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest ml-1">Platinum Level</span>
                </div>
                
                <div className="flex gap-2">
                  <button className="flex-1 bg-[#ff4d4d] hover:bg-[#e64444] text-white py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all">
                    <UserPlus size={14} /> Follow
                  </button>
                  <button className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 transition-all">
                    <MessageSquare size={14} /> Chat
                  </button>
                </div>
              </div>

              <div className="px-6 py-4 border-t border-slate-100 dark:border-white/5 space-y-4 bg-slate-50/50 dark:bg-black/10">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500 uppercase tracking-wider">Join Date</span>
                  <span className="text-black dark:text-white">Nov 2017</span>
                </div>
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-500 uppercase tracking-wider">Success Rate</span>
                  <span className="text-emerald-500">99.05%</span>
                </div>
              </div>
            </div>
          </aside>

          {/* MAIN CONTENT AREA */}
          <main className="flex-grow space-y-10">
            {/* Banner Section */}
            <section className="relative h-[320px] rounded-[2.5rem] overflow-hidden shadow-xl group">
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200" 
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                alt="Banner"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent flex flex-col justify-center px-12">
                <h1 className="text-5xl font-black mb-4 leading-tight text-white uppercase tracking-tighter">
                  Verified <span className="text-[#ff4d4d]">Digital</span><br/>Vault Store
                </h1>
                <p className="text-slate-200 text-sm mb-8 max-w-md font-medium">{siteConfig.heroText}</p>
                <div className="flex gap-4">
                  <Link to="/shop" className="bg-[#ff4d4d] text-white px-10 py-4 rounded-2xl font-black text-sm uppercase hover:bg-white hover:text-black transition-all shadow-2xl shadow-[#ff4d4d]/30">
                    Explore Marketplace
                  </Link>
                </div>
              </div>
            </section>

            {/* Select Categories Section - Reference Style */}
            <section className="space-y-6">
              <div className="text-center md:text-left">
                <p className="text-[11px] font-bold text-slate-500 italic mb-4">
                  Disclaimer: We are an independent marketplace and are not affiliated with and/or endorsed by any game developers or studios.
                </p>
                <h2 className="text-4xl font-black text-black dark:text-white tracking-tighter leading-none mb-10">
                  Select<br/>Categories
                </h2>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
                {categories.map((cat, idx) => (
                  <Link 
                    key={cat.id} 
                    to={`/shop?category=${cat.id}`}
                    className={`category-card group rounded-2xl flex flex-col items-center justify-center text-center transition-all p-6 md:p-8 ${idx < 4 ? 'h-48 md:h-56' : 'h-32 md:h-36'}`}
                  >
                    <div className="mb-4 text-slate-400 group-hover:text-emerald-500 transition-colors transform group-hover:scale-110 duration-300">
                      {cat.icon}
                    </div>
                    <h3 className="font-bold text-sm md:text-base uppercase tracking-tight group-hover:text-emerald-500">
                      {cat.name}
                    </h3>
                  </Link>
                ))}
              </div>
            </section>

            {/* Product Listing */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-black text-black dark:text-white uppercase tracking-widest flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-[#ff4d4d] rounded-full"></span> Featured Offers
                </h2>
                <Link to="/shop" className="text-xs font-black uppercase text-[#ff4d4d] hover:underline flex items-center gap-1">
                  View All Products <ArrowRight size={14} />
                </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredProducts.map(p => (
                  <Link 
                    to={`/product/${p.id}`} 
                    key={p.id}
                    className="group relative bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 rounded-2xl p-4 flex gap-5 hover:border-emerald-500/50 hover:shadow-2xl transition-all"
                  >
                    <div className="w-32 h-28 shrink-0 rounded-xl overflow-hidden shadow-inner border border-slate-100 dark:border-white/5 bg-slate-50">
                      <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={p.name} />
                    </div>

                    <div className="flex-grow flex flex-col justify-between py-1">
                      <h4 className="text-[15px] font-bold text-black dark:text-white line-clamp-2 leading-tight group-hover:text-emerald-500 transition-colors">
                        {p.name}
                      </h4>
                      
                      <div className="flex items-end justify-between">
                        <div className="flex items-center gap-2">
                           <div className="w-10 h-10 rounded-full bg-slate-100 dark:bg-white/5 flex items-center justify-center overflow-hidden border border-slate-200 dark:border-white/10">
                              <img src="https://i.pravatar.cc/100?u=shop" className="w-full h-full object-cover" />
                           </div>
                           <div className="flex flex-col">
                              <span className="text-xs font-black text-black dark:text-white tracking-tight">AccountStore</span>
                              <div className="flex gap-0.5">
                                 <Diamond /><Diamond /><Diamond />
                              </div>
                           </div>
                        </div>
                        <div className="text-right">
                           <p className="text-xl font-black text-black dark:text-white">${p.price.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Home;