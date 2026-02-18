
import React from 'react';
import { Cpu } from 'lucide-react';

const Header: React.FC = () => {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0a1a15]/85 backdrop-blur-xl border-b border-emerald-500/10">
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        <button 
          onClick={() => scrollTo('home')}
          className="flex items-center gap-3 hover:opacity-80 transition-opacity"
        >
          <div className="bg-emerald-500 p-2.5 rounded-xl shadow-lg shadow-emerald-500/30">
            <Cpu className="text-white w-6 h-6" />
          </div>
          <div className="flex flex-col text-right">
            <span className="text-xl font-bold text-white leading-none">سنڌي آٽوميشن سينٽر</span>
            <span className="text-[9px] text-emerald-400 font-bold tracking-[0.2em] uppercase mt-1">SINDHI AUTOMATION CENTER</span>
          </div>
        </button>
        
        <nav className="hidden lg:flex items-center gap-10 text-slate-300 font-bold text-sm">
          <button onClick={() => scrollTo('home')} className="hover:text-emerald-400 transition-colors uppercase tracking-wider">شروعات</button>
          <button onClick={() => scrollTo('features')} className="hover:text-emerald-400 transition-colors uppercase tracking-wider">خاصيتون</button>
          <button onClick={() => scrollTo('instructor')} className="hover:text-emerald-400 transition-colors uppercase tracking-wider">استاد</button>
          <button onClick={() => scrollTo('register')} className="hover:text-emerald-400 transition-colors uppercase tracking-wider">رجسٽريشن</button>
        </nav>

        <button 
          onClick={() => scrollTo('register')}
          className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-3.5 rounded-xl font-bold text-sm transition-all shadow-xl shadow-emerald-500/20 border border-emerald-400/20 active:scale-95"
        >
          مفت سيٽ بڪ ڪريو
        </button>
      </div>
    </header>
  );
};

export default Header;
