
import React, { useState } from 'react';
import { 
  Calendar, 
  Clock, 
  BookOpen, 
  CheckCircle, 
  Video,
  Award,
  Cpu,
  Zap,
  Bot
} from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isRegistered, setIsRegistered] = useState(false);

  // NOTE TO USER: Replace this URL with your direct image link or Base64 string.
  // Google Drive folder links like 'https://drive.google.com/drive/...' will not work as image sources.
  // You need a direct link to the image file itself.
  const instructorImageUrl = "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1000&auto=format&fit=crop";

  return (
    <div className="min-h-screen flex flex-col font-['Noto_Naskh_Arabic']" id="home">
      <Header />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <Hero onRegisterClick={() => document.getElementById('register')?.scrollIntoView({ behavior: 'smooth' })} />

        {/* Information Grid */}
        <div className="bg-emerald-50 py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <DetailCard 
                icon={<Calendar className="w-8 h-8 text-emerald-600" />}
                title="شروعاتي تاريخ"
                value="19 فيبروري 2026"
              />
              <DetailCard 
                icon={<Clock className="w-8 h-8 text-emerald-600" />}
                title="ڪورس جو مدو"
                value="1 مهينو (رمضان)"
              />
              <DetailCard 
                icon={<Video className="w-8 h-8 text-emerald-600" />}
                title="ڪلاس جو قسم"
                value="گوگل ميٽ (لائيو)"
              />
              <DetailCard 
                icon={<Award className="w-8 h-8 text-emerald-600" />}
                title="فيس"
                value="بلڪل مفت (Free)"
              />
            </div>
          </div>
        </div>

        {/* Course Highlights */}
        <div id="features">
          <FeatureSection />
        </div>

        {/* Instructor Section */}
        <section id="instructor" className="py-24 bg-slate-50 overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row items-center gap-12 bg-white p-8 md:p-12 rounded-[3rem] shadow-2xl border border-emerald-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full -mr-16 -mt-16"></div>
              
              <div className="w-72 h-72 md:w-96 md:h-96 relative flex-shrink-0">
                <div className="absolute inset-0 bg-emerald-600 rounded-[2.5rem] rotate-3 shadow-lg"></div>
                <div className="absolute inset-0 w-full h-full rounded-[2.5rem] shadow-2xl relative z-10 transition-transform duration-500 hover:scale-105 overflow-hidden bg-slate-200">
                   <img 
                    src={instructorImageUrl} 
                    alt="Haseebullah - Instructor" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex-grow text-center md:text-right z-20">
                <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full font-bold text-xs mb-4 uppercase tracking-widest">
                  هدايتڪار (INSTRUCTOR)
                </div>
                <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 flex flex-col gap-2">
                  <span>حسيب الله</span>
                  <span className="text-3xl md:text-4xl text-emerald-700">(Haseebullah)</span>
                </h2>
                <p className="text-xl text-slate-600 leading-relaxed mb-8">
                  حسيب الله هڪ تجربيڪار آٽوميشن ايڪسپرٽ آهي جيڪو سنڌي شاگردن کي جديد ٽيڪنالاجي ۽ مصنوعي ذهانت (AI) جي ذريعي اڳتي وڌڻ ۾ مدد ڪري رهيو آهي. n8n ۽ AI آٽوميشن ۾ هن جي مهارت توهان کي پنهنجي ڪيريئر کي نئين بلندي تي پهچائڻ ۾ مدد ڏيندي.
                </p>
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <div className="bg-emerald-50 px-6 py-4 rounded-2xl border border-emerald-100 text-center min-w-[140px]">
                    <p className="font-bold text-emerald-800 text-lg">AI Automation</p>
                    <p className="text-slate-500 text-xs">Expertise</p>
                  </div>
                  <div className="bg-emerald-50 px-6 py-4 rounded-2xl border border-emerald-100 text-center min-w-[140px]">
                    <p className="font-bold text-emerald-800 text-lg">n8n Expert</p>
                    <p className="text-slate-500 text-xs">Workflow Specialist</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Course Curriculum Summary */}
        <section className="py-20 container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-emerald-900 mb-4">ڪورس جو نصاب</h2>
              <p className="text-slate-500">هيٺيان موضوع تفصيل سان سکيا ويندا</p>
              <div className="w-24 h-1.5 bg-emerald-500 mx-auto rounded-full mt-6"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group flex items-start gap-5 p-8 bg-white rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-emerald-300 transition-all">
                <div className="bg-blue-100 p-4 rounded-2xl group-hover:bg-blue-500 group-hover:text-white transition-all"><Cpu className="w-6 h-6" /></div>
                <div>
                  <h4 className="font-bold text-xl mb-3">AI جا بنياد</h4>
                  <p className="text-slate-600 leading-relaxed">مصنوعي ذهانت جي تاريخ ۽ مستقبل بابت ڄاڻ حاصل ڪريو.</p>
                </div>
              </div>
              <div className="group flex items-start gap-5 p-8 bg-white rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-emerald-300 transition-all">
                <div className="bg-purple-100 p-4 rounded-2xl group-hover:bg-purple-500 group-hover:text-white transition-all"><Zap className="w-6 h-6" /></div>
                <div>
                  <h4 className="font-bold text-xl mb-3">n8n آٽوميشن</h4>
                  <p className="text-slate-600 leading-relaxed">بغير ڪوڊنگ جي ايپس کي هڪٻئي سان ڳنڍڻ سکو.</p>
                </div>
              </div>
              <div className="group flex items-start gap-5 p-8 bg-white rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-emerald-300 transition-all">
                <div className="bg-emerald-100 p-4 rounded-2xl group-hover:bg-emerald-500 group-hover:text-white transition-all"><Bot className="w-6 h-6" /></div>
                <div>
                  <h4 className="font-bold text-xl mb-3">سمارٽ ورڪ فلو</h4>
                  <p className="text-slate-600 leading-relaxed">پنهنجي روزاني ڪم کي آٽوميٽ ڪري وقت بچايو.</p>
                </div>
              </div>
              <div className="group flex items-start gap-5 p-8 bg-white rounded-3xl shadow-lg shadow-slate-200/50 border border-slate-100 hover:border-emerald-300 transition-all">
                <div className="bg-orange-100 p-4 rounded-2xl group-hover:bg-orange-500 group-hover:text-white transition-all"><BookOpen className="w-6 h-6" /></div>
                <div>
                  <h4 className="font-bold text-xl mb-3">حقيقي پروجيڪٽس</h4>
                  <p className="text-slate-600 leading-relaxed">ڪلاس ۾ عملي طور تي پروجيڪٽس تيار ڪريو.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Registration Section */}
        <section id="register" className="py-24 bg-emerald-950 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-2xl mx-auto">
              {!isRegistered ? (
                <div className="bg-white text-slate-900 p-8 md:p-14 rounded-[3.5rem] shadow-2xl relative">
                  <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-600 to-emerald-400 text-white px-10 py-3 rounded-2xl font-bold shadow-xl whitespace-nowrap">
                    هاڻي داخلا حاصل ڪريو (مفت)
                  </div>
                  <div className="text-center mb-12 mt-6">
                    <h2 className="text-4xl font-bold text-emerald-900 mb-4">رجسٽريشن فارم</h2>
                    <p className="text-slate-500">مڪمل ڪورس لاءِ پنهنجي معلومات داخل ڪريو</p>
                  </div>
                  <RegistrationForm onSuccess={() => setIsRegistered(true)} />
                </div>
              ) : (
                <div className="bg-emerald-900/50 backdrop-blur-md p-16 rounded-[4rem] text-center shadow-2xl border border-emerald-700/50 animate-in zoom-in duration-500">
                  <div className="w-28 h-28 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-10 shadow-emerald-500/30 shadow-2xl">
                    <CheckCircle className="w-16 h-16 text-white" />
                  </div>
                  <h2 className="text-5xl font-bold text-white mb-6">مبارڪون!</h2>
                  <p className="text-2xl text-emerald-100 mb-10 leading-relaxed">
                    حسيب الله جي هن خاص AI آٽوميشن ڪورس ۾ توهان جي رجسٽريشن ڪاميابيءَ سان ٿي وئي آهي.
                  </p>
                  <button 
                    onClick={() => setIsRegistered(false)}
                    className="text-emerald-300 font-bold hover:text-white transition-all underline decoration-emerald-300/30 underline-offset-8"
                  >
                    ٻي رجسٽريشن ڪرڻ لاءِ هتي ڪلڪ ڪريو
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

const DetailCard: React.FC<{ icon: React.ReactNode; title: string; value: string }> = ({ icon, title, value }) => (
  <div className="bg-white p-7 rounded-3xl shadow-lg border border-emerald-100 flex flex-col items-center text-center group hover:bg-emerald-600 transition-all duration-300 hover:scale-105">
    <div className="mb-5 p-4 bg-emerald-50 rounded-2xl group-hover:bg-white/20 transition-colors">{icon}</div>
    <h3 className="text-slate-500 text-sm mb-2 group-hover:text-emerald-100 font-bold">{title}</h3>
    <p className="text-emerald-950 font-bold text-xl group-hover:text-white">{value}</p>
  </div>
);

export default App;
