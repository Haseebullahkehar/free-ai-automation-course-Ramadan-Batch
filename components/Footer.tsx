
import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, Cpu } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050d0a] text-slate-400 py-20 border-t border-emerald-900/20">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-emerald-600 p-2.5 rounded-xl shadow-lg">
                <Cpu className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">سنڌي آٽوميشن سينٽر</span>
            </div>
            <p className="leading-relaxed text-lg mb-8">
              سنڌي آٽوميشن سينٽر جو مقصد سنڌ جي نوجوانن کي جديد ترين ٽيڪنالاجي ۽ AI آٽوميشن جي ذريعي عالمي معيار جي تربيت فراهم ڪرڻ آهي، ته جيئن اهي پنهنجي علائقي ۽ ملڪ جو نالو روشن ڪري سگهن.
            </p>
            <div className="flex gap-5">
              {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center hover:bg-emerald-600 hover:text-white transition-all">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-white text-2xl font-bold mb-10 pb-4 border-b border-emerald-800/30">رابطو ۽ معلومات</h3>
            <ul className="space-y-6">
              <li className="flex items-center gap-5 p-6 bg-white/5 rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all">
                <div className="bg-emerald-500/10 p-3 rounded-2xl">
                  <Mail className="w-6 h-6 text-emerald-500" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase text-emerald-500 tracking-widest">Email Address</span>
                  <span className="text-white font-medium">automationsindh@gmail.com</span>
                </div>
              </li>
              <li className="flex items-center gap-5 p-6 bg-white/5 rounded-3xl border border-white/5 hover:border-emerald-500/30 transition-all">
                <div className="bg-emerald-500/10 p-3 rounded-2xl">
                  <Phone className="w-6 h-6 text-emerald-500" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold uppercase text-emerald-500 tracking-widest">Contact Number</span>
                  <span className="text-white font-medium" dir="ltr">03072089761</span>
                </div>
              </li>
            </ul>
            <div className="mt-8 p-4 bg-emerald-950/30 rounded-2xl border border-emerald-900/30 text-emerald-300 text-sm text-center">
              هي ڪورس مڪمل طور تي آن لائن (گوگل ميٽ) جي ذريعي ٿيندو.
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/5 pt-10 text-center">
          <p className="text-slate-500 font-medium">© 2026 سنڌي آٽوميشن سينٽر. سڀ حق محفوظ آهن.</p>
          <div className="flex justify-center gap-6 mt-6 text-xs font-bold uppercase tracking-widest text-slate-600">
            <a href="#" className="hover:text-emerald-500 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-emerald-500 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
