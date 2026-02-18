
import React from 'react';
import { Bot, Zap, ArrowLeft, Terminal } from 'lucide-react';

interface HeroProps {
  onRegisterClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onRegisterClick }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-[#0a1a15]">
      {/* Background Grid & Glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[150px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-400/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
        <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/grid-me.png')]"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          <div className="lg:col-span-7 text-right">
            <div className="inline-flex items-center gap-3 bg-white/5 border border-white/10 px-5 py-2.5 rounded-2xl text-emerald-400 font-bold mb-8 backdrop-blur-md">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
              رمضان المبارڪ خاص تحفو - 2026
            </div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-10 text-white leading-[1.1]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200">n8n جي ذريعي</span><br />
              آن لائن AI آٽوميشن ڪورس
            </h1>
            
            <p className="text-xl md:text-3xl text-slate-400 mb-14 leading-relaxed max-w-3xl ml-auto">
              هاڻي سکو ته ڪيئن جديد AI ٽولز ۽ n8n آٽوميشن جي مدد سان پنهنجي ڪاروبار يا ڪم کي خودڪار (Automated) بڻائي سگهجي ٿو. هي هڪ مهيني جو مڪمل ڪورس استاد حسيب الله پاران بلڪل مفت سيکاريو ويندو.
            </p>
            
            <div className="flex flex-col sm:flex-row-reverse items-center gap-8">
              <button 
                onClick={onRegisterClick}
                className="group w-full sm:w-auto bg-emerald-500 hover:bg-emerald-400 text-[#0a1a15] px-14 py-6 rounded-[2rem] font-bold text-2xl transition-all shadow-[0_0_50px_rgba(16,185,129,0.3)] hover:scale-105 active:scale-95 flex items-center justify-center gap-5"
              >
                <span>مفت رجسٽريشن</span>
                <ArrowLeft className="w-8 h-8 group-hover:-translate-x-2 transition-transform" />
              </button>
              
              <div className="flex items-center gap-3 text-slate-500 border-r border-slate-800 pr-8 mr-4 hidden sm:flex">
                <div className="p-3 bg-white/5 rounded-xl">
                  <Terminal className="w-6 h-6" />
                </div>
                <span className="text-sm font-bold uppercase tracking-widest">No-Code <br/>Expertise</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative z-20 bg-gradient-to-br from-emerald-500/10 to-slate-800/20 p-6 rounded-[4rem] border border-white/5 backdrop-blur-xl shadow-[0_40px_100px_rgba(0,0,0,0.5)] group overflow-hidden">
              <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
              <img 
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop" 
                alt="AI Workflow Visualization" 
                className="w-full h-auto rounded-[3.5rem] shadow-2xl transform group-hover:scale-110 transition-transform duration-[2000ms]"
              />
              
              <div className="absolute top-10 right-10 bg-emerald-500/20 backdrop-blur-xl border border-white/10 p-5 rounded-3xl animate-pulse">
                <Bot className="text-emerald-400 w-10 h-10" />
              </div>
              <div className="absolute bottom-12 left-12 bg-emerald-600 p-6 rounded-3xl shadow-2xl shadow-emerald-500/40">
                <Zap className="text-white w-10 h-10" />
              </div>
            </div>
            
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-[80px] animate-pulse"></div>
            <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-emerald-400/10 rounded-full blur-[80px] animate-pulse delay-700"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
