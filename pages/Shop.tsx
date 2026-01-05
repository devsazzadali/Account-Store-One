
import React, { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Filter, Search, ChevronDown, LayoutGrid, List, Star, X, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Shop: React.FC = () => {
  const { products, categories } = useAppContext();
  const [searchParams] = useSearchParams();
  const catParam = searchParams.get('category');
  const queryParam = searchParams.get('q');

  const [searchQuery, setSearchQuery] = useState(queryParam || '');
  const [selectedCategory, setSelectedCategory] = useState(catParam || 'all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [sortBy, setSortBy] = useState('popular');

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchCat = selectedCategory === 'all' || p.categoryId === selectedCategory;
      const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchSearch && matchCat && matchPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return b.rating - a.rating;
    });
  }, [products, searchQuery, selectedCategory, priceRange, sortBy]);

  const Diamond = () => (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-blue-400" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L4.5 10L12 22L19.5 10L12 2Z" />
    </svg>
  );

  return (
    <div className="bg-slate-50 dark:bg-[#121212] min-h-screen text-black dark:text-slate-100 transition-colors py-10">
      <div className="max-w-[1440px] mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-72 space-y-8">
            <div className="bg-white dark:bg-[#1e1e1e] p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6 flex items-center gap-2">
                <Filter size={14} /> Shop Categories
              </h3>
              <div className="space-y-2">
                <button 
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-4 py-3 rounded-xl transition-all text-sm font-bold ${selectedCategory === 'all' ? 'bg-[#ff4d4d] text-white' : 'text-black dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'}`}
                >
                  All Listings
                </button>
                {categories.map(cat => (
                  <button 
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl transition-all text-sm font-bold flex items-center gap-3 ${selectedCategory === cat.id ? 'bg-[#ff4d4d] text-white' : 'text-black dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5'}`}
                  >
                    <span className="text-lg">{cat.icon}</span> {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-[#1e1e1e] p-8 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-sm">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-6">Price Range</h3>
              <div className="space-y-6">
                <input 
                  type="range" 
                  min="0" 
                  max="1000" 
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full h-1.5 bg-slate-100 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#ff4d4d]"
                />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black text-slate-400 uppercase">Min: $0</span>
                  <span className="text-xs font-black text-black dark:text-white px-4 py-2 bg-slate-50 dark:bg-white/5 rounded-xl border border-slate-200 dark:border-white/10">Max: ${priceRange[1]}</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-grow space-y-8">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white dark:bg-[#1e1e1e] p-6 rounded-[2rem] border border-slate-200 dark:border-white/5 shadow-sm">
              <div className="flex-grow max-w-lg relative">
                <input 
                  type="text" 
                  placeholder="Quick search in category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:border-[#ff4d4d]/50 text-black dark:text-white transition-all"
                />
                <Search className="absolute left-4 top-3 text-slate-400" size={18} />
              </div>
              
              <div className="flex items-center gap-4">
                <div className="relative">
                  <select 
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-slate-50 dark:bg-black/20 border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-4 pr-10 text-[10px] font-black uppercase text-black dark:text-slate-400 appearance-none cursor-pointer outline-none hover:border-[#ff4d4d]/30 transition-all"
                  >
                    <option value="popular">Top Rated</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-3.5 text-slate-400 pointer-events-none" size={14} />
                </div>
              </div>
            </div>

            {/* Product Listing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProducts.map(p => (
                <Link 
                  key={p.id} 
                  to={`/product/${p.id}`}
                  className="group relative bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 rounded-2xl p-4 flex gap-5 hover:border-[#ff4d4d]/50 hover:shadow-2xl transition-all"
                >
                  <div className="w-32 h-28 shrink-0 rounded-xl overflow-hidden shadow-inner border border-slate-100 dark:border-white/5 bg-slate-50">
                    <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={p.name} />
                  </div>

                  <div className="flex-grow flex flex-col justify-between py-1">
                    <h4 className="text-[15px] font-bold text-black dark:text-white line-clamp-2 leading-tight group-hover:text-[#ff4d4d] transition-colors">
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
              {filteredProducts.length === 0 && (
                <div className="col-span-full text-center py-40 border-2 border-dashed border-slate-200 dark:border-white/5 rounded-[3rem]">
                  <p className="text-slate-400 font-bold uppercase tracking-widest">No listings match your criteria</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Shop;
