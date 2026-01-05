
import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  Star, 
  ShieldCheck, 
  Zap, 
  Clock, 
  CheckCircle2, 
  ShoppingBag, 
  ChevronRight, 
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const { products, placeOrder, user } = useAppContext();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [isBuying, setIsBuying] = useState(false);

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold">Product not found</h2>
        <Link to="/shop" className="text-indigo-600 mt-4 inline-block hover:underline">Back to shop</Link>
      </div>
    );
  }

  const handleBuyNow = () => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    if (user.balance < product.price * quantity) {
      alert("Insufficient balance!");
      return;
    }

    setIsBuying(true);
    setTimeout(() => {
      placeOrder(product.id, quantity);
      setIsBuying(false);
      navigate('/dashboard');
    }, 1500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-2 text-xs text-slate-500 mb-8 font-medium uppercase tracking-wider">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-indigo-600">Marketplace</Link>
        <ChevronRight size={12} />
        <span className="text-slate-900 dark:text-slate-300">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Media & Description */}
        <div className="lg:col-span-2 space-y-10">
          <div className="glass-panel p-4 rounded-[2rem] border border-slate-200 dark:border-slate-800">
            <div className="relative aspect-video rounded-3xl overflow-hidden mb-6 group">
              <img src={product.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={product.name} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-indigo-600 transition-all border border-slate-200 dark:border-slate-800">
                  <img src={`https://picsum.photos/seed/${product.id + i}/200`} className="w-full h-full object-cover" alt="thumbnail" />
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 dark:text-white">
              <ShoppingBag size={24} className="text-indigo-600" /> Product Overview
            </h2>
            <div className="prose dark:prose-invert max-w-none text-slate-600 dark:text-slate-400 space-y-4">
              <p>{product.description}</p>
              <h4 className="text-slate-900 dark:text-white font-bold">Key Features:</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 list-none p-0">
                {['Instant Delivery via Portal', 'Full Email Access Provided', 'Permanent Lifetime Warranty', 'Global Use Supported', 'Safe & Verified Method', '24/7 Expert Support'].map((feat, i) => (
                  <li key={i} className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
                    <CheckCircle2 size={18} className="text-emerald-500 shrink-0" />
                    <span className="text-sm font-medium">{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Right: Buy Card (Z2U Inspired) */}
        <div className="space-y-6">
          <div className="glass-panel p-8 rounded-[2rem] border border-slate-200 dark:border-slate-800 sticky top-24 shadow-2xl shadow-indigo-500/5">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-full text-[10px] font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span> Available Now
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                <ShieldCheck size={14} /> Verified Store
              </div>
            </div>

            <h1 className="text-2xl font-black mb-2 dark:text-white leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-8">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} className={i <= Math.floor(product.rating) ? "fill-amber-400 text-amber-400" : "text-slate-300"} size={14} />
                ))}
              </div>
              <span className="text-xs font-bold dark:text-white">{product.rating}</span>
              <span className="text-xs text-slate-500">({product.reviewsCount} reviews)</span>
            </div>

            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
                <span className="text-sm font-medium text-slate-500">Unit Price</span>
                <span className="text-2xl font-black text-indigo-600">${product.price.toFixed(2)}</span>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-grow flex items-center justify-between p-3 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-800">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors font-bold text-xl"
                  >
                    -
                  </button>
                  <span className="font-black text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors font-bold text-xl"
                  >
                    +
                  </button>
                </div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none">
                  Stock:<br/><span className="text-slate-900 dark:text-white">{product.stock} items</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button 
                onClick={handleBuyNow}
                disabled={isBuying || product.stock === 0}
                className="w-full bg-indigo-600 text-white py-5 rounded-3xl font-bold text-lg hover:bg-indigo-700 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-indigo-600/30 disabled:opacity-50 disabled:scale-100 flex items-center justify-center gap-2"
              >
                {isBuying ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Processing...
                  </>
                ) : (
                  <>Buy Now — ${(product.price * quantity).toFixed(2)}</>
                )}
              </button>
              <button className="w-full bg-emerald-500/10 text-emerald-600 py-4 rounded-3xl font-bold text-sm hover:bg-emerald-500/20 transition-all flex items-center justify-center gap-2">
                <MessageCircle size={18} /> Chat with Seller
              </button>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-4">
              <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                <Zap size={16} className="text-amber-500" /> Estimated delivery: <span className="text-slate-900 dark:text-white font-bold">2-5 Minutes</span>
              </div>
              <div className="flex items-center gap-3 text-xs font-medium text-slate-500">
                <AlertCircle size={16} className="text-indigo-600" /> Buyer Protection: <span className="text-slate-900 dark:text-white font-bold">Included</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
