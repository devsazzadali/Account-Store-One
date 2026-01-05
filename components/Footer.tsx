
import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, CreditCard, ShieldCheck, Zap } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">AS</div>
            <span className="font-bold text-xl dark:text-white">Account Store One</span>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            The world's most trusted digital marketplace for gamers and professionals. Fast, secure, and reliable delivery on every order.
          </p>
          <div className="flex gap-4">
            <Facebook className="text-slate-400 hover:text-indigo-600 cursor-pointer" size={20} />
            <Twitter className="text-slate-400 hover:text-indigo-600 cursor-pointer" size={20} />
            <Instagram className="text-slate-400 hover:text-indigo-600 cursor-pointer" size={20} />
            <Youtube className="text-slate-400 hover:text-indigo-600 cursor-pointer" size={20} />
          </div>
        </div>

        <div>
          <h4 className="font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li className="hover:text-indigo-600 cursor-pointer transition-colors">Shop All</li>
            <li className="hover:text-indigo-600 cursor-pointer transition-colors">Game Accounts</li>
            <li className="hover:text-indigo-600 cursor-pointer transition-colors">Gift Cards</li>
            <li className="hover:text-indigo-600 cursor-pointer transition-colors">Sell with Us</li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6">Support</h4>
          <ul className="space-y-4 text-sm text-slate-500">
            <li className="hover:text-indigo-600 cursor-pointer transition-colors">Help Center</li>
            <li className="hover:text-indigo-600 cursor-pointer transition-colors">Privacy Policy</li>
            <li className="hover:text-indigo-600 cursor-pointer transition-colors">Terms of Service</li>
            <li className="hover:text-indigo-600 cursor-pointer transition-colors">Contact Us</li>
          </ul>
        </div>

        <div className="space-y-6">
          <h4 className="font-bold mb-6">Security & Trust</h4>
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
              <ShieldCheck className="text-indigo-600" size={24} />
              <div className="text-[10px] uppercase font-bold tracking-wider opacity-60">Verified Seller</div>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
              <Zap className="text-amber-500" size={24} />
              <div className="text-[10px] uppercase font-bold tracking-wider opacity-60">Instant Delivery</div>
            </div>
            <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-900 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
              <CreditCard className="text-emerald-500" size={24} />
              <div className="text-[10px] uppercase font-bold tracking-wider opacity-60">Secure Payment</div>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-200 dark:border-slate-900 text-center text-slate-500 text-xs">
        © 2024 Account Store One. All Rights Reserved. Not affiliated with any game publisher.
      </div>
    </footer>
  );
};

export default Footer;
