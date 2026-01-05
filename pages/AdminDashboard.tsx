
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  TrendingUp, 
  Settings, 
  Plus, 
  Search, 
  Edit,
  Trash2,
  DollarSign,
  ShoppingCart,
  ChevronRight,
  Filter,
  CheckCircle,
  Clock,
  User as UserIcon,
  Image as ImageIcon,
  Save,
  X,
  // Fix: Add missing MessageCircle icon import
  MessageCircle
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Product, Category } from '../types';

const AdminDashboard: React.FC = () => {
  const { products, orders, siteConfig, categories, updateProducts, updateCategories, updateSiteConfig } = useAppContext();
  const [activeTab, setActiveTab] = useState('overview');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);

  // Statistics
  const stats = [
    { label: 'Total Revenue', value: `$${orders.reduce((acc, o) => acc + o.totalPrice, 0).toLocaleString()}`, icon: <DollarSign size={24} />, color: 'bg-emerald-500' },
    { label: 'Pending Fulfillment', value: orders.filter(o => o.status !== 'COMPLETED').length, icon: <ShoppingCart size={24} />, color: 'bg-[#ff4d4d]' },
    { label: 'Total Customers', value: '15,204', icon: <Users size={24} />, color: 'bg-blue-500' },
    { label: 'Growth rate', value: '+24%', icon: <TrendingUp size={24} />, color: 'bg-indigo-500' },
  ];

  const salesData = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 5000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 6890 },
    { name: 'Sat', sales: 8390 },
    { name: 'Sun', sales: 9490 },
  ];

  // Product Management Functions
  const handleSaveProduct = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const productData: Product = {
      id: editingProduct?.id || `p${Date.now()}`,
      name: formData.get('name') as string,
      description: formData.get('description') as string,
      price: parseFloat(formData.get('price') as string),
      stock: parseInt(formData.get('stock') as string),
      categoryId: formData.get('categoryId') as string,
      image: formData.get('image') as string || 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400',
      rating: editingProduct?.rating || 5,
      reviewsCount: editingProduct?.reviewsCount || 0,
      tags: (formData.get('tags') as string).split(',').map(t => t.trim())
    };

    if (editingProduct) {
      updateProducts(products.map(p => p.id === editingProduct.id ? productData : p));
    } else {
      updateProducts([productData, ...products]);
    }
    setShowProductForm(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      updateProducts(products.filter(p => p.id !== id));
    }
  };

  // Category Management Functions
  const handleSaveCategory = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const categoryData: Category = {
      id: editingCategory?.id || `${Date.now()}`,
      name: formData.get('name') as string,
      icon: formData.get('icon') as string,
      slug: (formData.get('name') as string).toLowerCase().replace(/\s+/g, '-')
    };

    if (editingCategory) {
      updateCategories(categories.map(c => c.id === editingCategory.id ? categoryData : c));
    } else {
      updateCategories([...categories, categoryData]);
    }
    setShowCategoryForm(false);
    setEditingCategory(null);
  };

  const renderOverview = () => (
    <div className="space-y-8 animate-in fade-in duration-500 pb-10">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((s, i) => (
          <div key={i} className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 p-6 rounded-3xl shadow-sm">
            <div className="flex items-center gap-4">
              <div className={`${s.color} p-4 rounded-2xl text-white shadow-lg`}>
                {s.icon}
              </div>
              <div>
                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{s.label}</p>
                <p className="text-2xl font-black text-black dark:text-white">{s.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 p-8 rounded-[2.5rem] shadow-sm">
          <h3 className="font-black text-sm uppercase tracking-widest text-slate-500 mb-8">Revenue Analytics</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={salesData}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff4d4d" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ff4d4d" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#121212', border: 'none', borderRadius: '1rem', color: 'white' }} />
                <Area type="monotone" dataKey="sales" stroke="#ff4d4d" strokeWidth={4} fillOpacity={1} fill="url(#colorSales)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 p-8 rounded-[2.5rem] shadow-sm">
          <h3 className="font-black text-sm uppercase tracking-widest text-slate-500 mb-8">Recent Orders</h3>
          <div className="space-y-4">
            {orders.slice(0, 6).map(o => (
              <div key={o.id} className="p-4 bg-slate-50 dark:bg-black/20 border border-slate-100 dark:border-white/5 rounded-2xl flex items-center justify-between group cursor-pointer hover:border-[#ff4d4d]/50 transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#ff4d4d]/10 rounded-xl flex items-center justify-center text-[#ff4d4d]">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-black dark:text-white line-clamp-1">{o.productName}</p>
                    <p className="text-[10px] text-slate-500">#{o.id.slice(0,8)}</p>
                  </div>
                </div>
                <p className="text-xs font-black text-black dark:text-white">${o.totalPrice}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderProducts = () => (
    <div className="space-y-8 animate-in slide-in-from-right-10 duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <h2 className="text-2xl font-black text-black dark:text-white uppercase tracking-tighter">Product Inventory</h2>
           <p className="text-sm text-slate-500 font-medium">Manage your digital assets and stock levels</p>
        </div>
        <button 
          onClick={() => { setEditingProduct(null); setShowProductForm(true); }}
          className="bg-[#ff4d4d] text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase hover:bg-[#e64444] shadow-xl shadow-[#ff4d4d]/20 flex items-center gap-2"
        >
          <Plus size={18} /> Add New Asset
        </button>
      </div>

      {showProductForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white dark:bg-[#1e1e1e] w-full max-w-2xl rounded-[2.5rem] p-10 shadow-2xl relative animate-in zoom-in-95 duration-200">
             <button onClick={() => setShowProductForm(false)} className="absolute top-6 right-6 text-slate-400 hover:text-red-500"><X size={24} /></button>
             <h3 className="text-2xl font-black text-black dark:text-white mb-8 uppercase tracking-tighter">
                {editingProduct ? 'Edit Digital Asset' : 'Create Digital Asset'}
             </h3>
             <form onSubmit={handleSaveProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="col-span-full space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Asset Name</label>
                   <input name="name" defaultValue={editingProduct?.name} required className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-xl p-3 text-sm focus:border-[#ff4d4d] outline-none" />
                </div>
                <div className="col-span-full space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Description</label>
                   <textarea name="description" defaultValue={editingProduct?.description} required className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-xl p-3 text-sm focus:border-[#ff4d4d] outline-none h-24" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Price (USD)</label>
                   <input name="price" type="number" step="0.01" defaultValue={editingProduct?.price} required className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-xl p-3 text-sm focus:border-[#ff4d4d] outline-none" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Stock Units</label>
                   <input name="stock" type="number" defaultValue={editingProduct?.stock} required className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-xl p-3 text-sm focus:border-[#ff4d4d] outline-none" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Category</label>
                   <select name="categoryId" defaultValue={editingProduct?.categoryId} className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-xl p-3 text-sm focus:border-[#ff4d4d] outline-none">
                      {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                   </select>
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Image URL</label>
                   <input name="image" defaultValue={editingProduct?.image} className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-xl p-3 text-sm focus:border-[#ff4d4d] outline-none" placeholder="https://..." />
                </div>
                <div className="col-span-full space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Tags (comma separated)</label>
                   <input name="tags" defaultValue={editingProduct?.tags.join(', ')} className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-xl p-3 text-sm focus:border-[#ff4d4d] outline-none" placeholder="Facebook, Aged, Premium..." />
                </div>
                <button type="submit" className="col-span-full bg-[#ff4d4d] text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-[#e64444] shadow-xl shadow-[#ff4d4d]/20 flex items-center justify-center gap-2">
                   <Save size={20} /> Save Digital Asset
                </button>
             </form>
          </div>
        </div>
      )}

      <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 rounded-[2.5rem] overflow-hidden shadow-sm">
        <table className="w-full">
          <thead>
            <tr className="text-left text-[10px] font-black uppercase text-slate-500 tracking-widest bg-slate-50 dark:bg-black/20">
              <th className="px-8 py-5">Product Name</th>
              <th className="px-8 py-5">Category</th>
              <th className="px-8 py-5">Price</th>
              <th className="px-8 py-5">Inventory</th>
              <th className="px-8 py-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/5">
            {products.map(p => (
              <tr key={p.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors group">
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <img src={p.image} className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-white/10" alt="product" />
                    <div>
                      <p className="text-sm font-bold text-black dark:text-white">{p.name}</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">ID: {p.id}</p>
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 text-sm font-bold text-slate-600 dark:text-slate-400">
                   {categories.find(c => c.id === p.categoryId)?.name || 'Misc'}
                </td>
                <td className="px-8 py-6 font-black text-black dark:text-white">${p.price.toFixed(2)}</td>
                <td className="px-8 py-6">
                   <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${p.stock > 5 ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                      <span className="text-xs font-bold text-black dark:text-white">{p.stock} Units</span>
                   </div>
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button onClick={() => { setEditingProduct(p); setShowProductForm(true); }} className="p-2.5 text-slate-500 hover:text-black dark:hover:text-white transition-colors"><Edit size={18} /></button>
                    <button onClick={() => handleDeleteProduct(p.id)} className="p-2.5 text-slate-500 hover:text-red-500 transition-colors"><Trash2 size={18} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderCategories = () => (
    <div className="space-y-8 animate-in slide-in-from-right-10 duration-500 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <h2 className="text-2xl font-black text-black dark:text-white uppercase tracking-tighter">Marketplace Categories</h2>
           <p className="text-sm text-slate-500 font-medium">Organize your store structure</p>
        </div>
        <button 
          onClick={() => { setEditingCategory(null); setShowCategoryForm(true); }}
          className="bg-[#ff4d4d] text-white px-8 py-3.5 rounded-2xl font-black text-xs uppercase hover:bg-[#e64444] shadow-xl shadow-[#ff4d4d]/20 flex items-center gap-2"
        >
          <Plus size={18} /> New Category
        </button>
      </div>

      {showCategoryForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
           <div className="bg-white dark:bg-[#1e1e1e] w-full max-w-md rounded-[2.5rem] p-10 shadow-2xl relative animate-in zoom-in-95 duration-200">
             <button onClick={() => setShowCategoryForm(false)} className="absolute top-6 right-6 text-slate-400 hover:text-red-500"><X size={24} /></button>
             <h3 className="text-2xl font-black text-black dark:text-white mb-8 uppercase tracking-tighter">
                {editingCategory ? 'Edit Category' : 'Create Category'}
             </h3>
             <form onSubmit={handleSaveCategory} className="space-y-6">
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Category Name</label>
                   <input name="name" defaultValue={editingCategory?.name} required className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-xl p-3 text-sm focus:border-[#ff4d4d] outline-none" />
                </div>
                <div className="space-y-2">
                   <label className="text-[10px] font-black uppercase text-slate-500 tracking-widest">Category Icon (Emoji)</label>
                   <input name="icon" defaultValue={editingCategory?.icon} required className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-xl p-3 text-sm focus:border-[#ff4d4d] outline-none text-2xl" placeholder="📱" />
                </div>
                <button type="submit" className="w-full bg-[#ff4d4d] text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:bg-[#e64444] shadow-xl shadow-[#ff4d4d]/20 flex items-center justify-center gap-2">
                   <Save size={20} /> Save Category
                </button>
             </form>
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map(cat => (
          <div key={cat.id} className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 p-8 rounded-[2rem] shadow-sm flex flex-col items-center text-center group relative">
             <div className="w-20 h-20 bg-slate-50 dark:bg-white/5 rounded-2xl flex items-center justify-center text-4xl mb-6 shadow-sm group-hover:scale-110 transition-transform">
                {cat.icon}
             </div>
             <h4 className="font-black text-black dark:text-white uppercase tracking-tight text-lg mb-1">{cat.name}</h4>
             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6">/shop?category={cat.slug}</p>
             
             <div className="flex gap-3">
                <button onClick={() => { setEditingCategory(cat); setShowCategoryForm(true); }} className="p-3 bg-slate-50 dark:bg-white/5 rounded-xl hover:text-black dark:hover:text-white transition-all">
                   <Edit size={16} />
                </button>
                <button className="p-3 bg-slate-50 dark:bg-white/5 rounded-xl hover:text-red-500 transition-all">
                   <Trash2 size={16} />
                </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#121212] flex flex-col lg:flex-row transition-colors">
      {/* Sidebar Nav - Fully Responsive */}
      <aside className="w-full lg:w-72 bg-white dark:bg-[#1e1e1e] border-r border-slate-200 dark:border-white/5 flex flex-col lg:fixed lg:inset-y-0 z-20 shadow-xl">
        <div className="p-6 h-[72px] flex items-center gap-3 border-b border-slate-100 dark:border-white/5">
          <div className="w-8 h-8 bg-[#ff4d4d] rounded-lg flex items-center justify-center text-white font-bold">AS</div>
          <span className="font-black text-lg text-black dark:text-white tracking-tighter uppercase">Admin Hub</span>
        </div>

        <nav className="flex-grow p-4 space-y-2 overflow-y-auto scrollbar-hide">
          {[
            { id: 'overview', label: 'Analytics Hub', icon: <LayoutDashboard size={18} /> },
            { id: 'products', label: 'Manage Inventory', icon: <Package size={18} /> },
            { id: 'orders', label: 'Active Orders', icon: <ShoppingCart size={18} /> },
            { id: 'users', label: 'Customers', icon: <Users size={18} /> },
            { id: 'categories', label: 'Store Categories', icon: <Filter size={18} /> },
            { id: 'settings', label: 'Full Store Config', icon: <Settings size={18} /> },
          ].map(item => (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all font-black text-xs uppercase tracking-widest ${activeTab === item.id ? 'bg-[#ff4d4d] text-white shadow-xl shadow-[#ff4d4d]/20' : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-white/5'}`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <Link to="/" className="w-full flex items-center gap-3 p-4 bg-slate-50 dark:bg-black/40 rounded-2xl border border-slate-200 dark:border-white/5 hover:bg-slate-100 dark:hover:bg-black/60 transition-all">
             <div className="w-10 h-10 bg-[#ff4d4d] rounded-xl flex items-center justify-center text-white"><CheckCircle size={18} /></div>
             <div>
                <p className="text-[10px] font-black uppercase text-slate-500">Live View</p>
                <p className="text-xs font-bold text-black dark:text-white">Exit Admin</p>
             </div>
          </Link>
        </div>
      </aside>

      {/* Main Panel Content */}
      <main className="flex-grow lg:ml-72 p-6 md:p-10 pt-24 lg:pt-10">
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'products' && renderProducts()}
        {activeTab === 'categories' && renderCategories()}
        {activeTab === 'orders' && (
           <div className="space-y-8 animate-in slide-in-from-right-10 duration-500 pb-10">
             <h2 className="text-2xl font-black text-black dark:text-white uppercase tracking-tighter">Orders Fulfillment</h2>
             <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 rounded-[2.5rem] overflow-hidden shadow-sm">
                <table className="w-full">
                   <thead>
                      <tr className="text-left text-[10px] font-black uppercase text-slate-500 tracking-widest bg-slate-50 dark:bg-black/20">
                         <th className="px-8 py-5">Order Reference</th>
                         <th className="px-8 py-5">Customer Email</th>
                         <th className="px-8 py-5">Total</th>
                         <th className="px-8 py-5">Status</th>
                      </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-100 dark:divide-white/5">
                      {orders.map(o => (
                         <tr key={o.id} className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                            <td className="px-8 py-6 text-xs font-black text-indigo-500">#{o.id.toUpperCase()}</td>
                            <td className="px-8 py-6 text-xs font-bold text-black dark:text-white">customer@example.com</td>
                            <td className="px-8 py-6 text-sm font-black text-black dark:text-white">${o.totalPrice.toFixed(2)}</td>
                            <td className="px-8 py-6">
                               <span className="text-[9px] font-black uppercase px-2 py-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 rounded-md">Processing</span>
                            </td>
                         </tr>
                      ))}
                      {orders.length === 0 && <tr><td colSpan={4} className="px-8 py-20 text-center text-slate-500 italic">No orders history yet</td></tr>}
                   </tbody>
                </table>
             </div>
           </div>
        )}
        {activeTab === 'users' && (
           <div className="space-y-8 animate-in slide-in-from-right-10 duration-500 pb-10">
              <h2 className="text-2xl font-black text-black dark:text-white uppercase tracking-tighter">Customer Management</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[1,2,3,4,5,6].map(i => (
                    <div key={i} className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 p-6 rounded-[2rem] shadow-sm flex items-center gap-4">
                       <div className="w-14 h-14 bg-slate-100 dark:bg-white/5 rounded-2xl flex items-center justify-center text-2xl">👤</div>
                       <div>
                          <p className="text-sm font-bold text-black dark:text-white uppercase">User_{i}</p>
                          <p className="text-[10px] text-slate-500 font-bold">Standard Account • $0.00 Bal</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        )}
        {activeTab === 'settings' && (
          <div className="max-w-3xl space-y-8 animate-in slide-in-from-bottom-10 duration-500">
            <h2 className="text-2xl font-black text-black dark:text-white uppercase tracking-tighter">Global Site Config</h2>
            <div className="bg-white dark:bg-[#1e1e1e] border border-slate-200 dark:border-white/5 p-10 rounded-[2.5rem] shadow-sm space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Marketplace Identity (Name)</label>
                <input 
                  type="text" 
                  value={siteConfig.storeName}
                  onChange={(e) => updateSiteConfig({...siteConfig, storeName: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-2xl p-4 text-black dark:text-white font-bold focus:border-[#ff4d4d] outline-none transition-all" 
                />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Main Hero Messaging</label>
                <textarea 
                  value={siteConfig.heroText}
                  onChange={(e) => updateSiteConfig({...siteConfig, heroText: e.target.value})}
                  className="w-full bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/10 rounded-2xl p-4 text-black dark:text-white font-bold focus:border-[#ff4d4d] outline-none h-32 transition-all" 
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-black/20 rounded-2xl">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-600/10 rounded-xl flex items-center justify-center text-indigo-600"><MessageCircle size={20} /></div>
                    <span className="text-sm font-bold text-black dark:text-white">Enable AI Support Chat</span>
                 </div>
                 <button 
                  onClick={() => updateSiteConfig({...siteConfig, showSupport: !siteConfig.showSupport})}
                  className={`w-14 h-8 rounded-full relative transition-all ${siteConfig.showSupport ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-white/10'}`}
                 >
                    <div className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-all ${siteConfig.showSupport ? 'left-7' : 'left-1'}`}></div>
                 </button>
              </div>
              <button className="w-full bg-[#ff4d4d] text-white py-5 rounded-[2rem] font-black uppercase tracking-widest shadow-2xl shadow-[#ff4d4d]/30 hover:bg-[#e64444] transition-all flex items-center justify-center gap-3">
                <Save size={24} /> Sync Store Configuration
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
