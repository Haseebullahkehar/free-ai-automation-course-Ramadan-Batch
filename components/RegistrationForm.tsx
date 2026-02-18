
import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { FormData } from '../types';

interface RegistrationFormProps {
  onSuccess: () => void;
}

const RegistrationForm: React.FC<RegistrationFormProps> = ({ onSuccess }) => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    experience: 'شروعاتي (Beginner)'
  });
  
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      onSuccess();
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">توهان جو پورو نالو</label>
          <input 
            required
            type="text" 
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            placeholder="مثال: احمد علي"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">اي ميل ايڊريس</label>
          <input 
            required
            type="email" 
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-left"
            placeholder="example@email.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">واٽس ايپ نمبر</label>
          <input 
            required
            type="tel" 
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all text-left"
            placeholder="0300-0000000"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2">شهر جو نالو</label>
          <input 
            required
            type="text" 
            name="city"
            value={formData.city}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
            placeholder="ڪراچي، حيدرآباد، لاڙڪاڻو..."
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-bold text-slate-700 mb-2">توهان جي مهارت جي سطح (Level)</label>
        <select 
          name="experience"
          value={formData.experience}
          onChange={handleChange}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white"
        >
          <option>شروعاتي (Beginner)</option>
          <option>ٿورو علم رکندڙ (Intermediate)</option>
          <option>ماهر (Expert)</option>
        </select>
      </div>

      <button 
        disabled={loading}
        type="submit" 
        className={`w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition-all shadow-lg flex items-center justify-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:scale-[1.02]'}`}
      >
        {loading ? (
          <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
        ) : (
          <>
            <span>رجسٽريشن مڪمل ڪريو</span>
            <Send className="w-5 h-5" />
          </>
        )}
      </button>

      <p className="text-center text-xs text-slate-400">اسان توهان جي ڊيٽا کي محفوظ رکنداسين. ڪو به اسپيم نه ٿيندو.</p>
    </form>
  );
};

export default RegistrationForm;
