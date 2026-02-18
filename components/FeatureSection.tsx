
import React from 'react';
import { Code, Terminal, Share2, Award, Zap, BrainCircuit } from 'lucide-react';

const FeatureSection: React.FC = () => {
  const features = [
    {
      title: "No-Code سکو",
      description: "ڪنهن به پروگرامنگ يا ڪوڊنگ جي ضرورت ناهي. n8n جي ذريعي آساني سان ڪم ڪريو.",
      icon: <Terminal className="w-10 h-10 text-emerald-600" />,
      color: "emerald"
    },
    {
      title: "AI انٽيگريشن",
      description: "ChatGPT ۽ ٻين AI ماڊلز کي پنهنجي ورڪ فلو ۾ شامل ڪرڻ سکو.",
      icon: <BrainCircuit className="w-10 h-10 text-blue-600" />,
      color: "blue"
    },
    {
      title: "وقت جي بچت",
      description: "اهي ڪم جيڪي ڪلاڪن ۾ ٿيندا هئا، هاڻي سيڪنڊن ۾ خودڪار ٿي ويندا.",
      icon: <Zap className="w-10 h-10 text-orange-600" />,
      color: "orange"
    },
    {
      title: "سرٽيفڪيٽ",
      description: "ڪورس جي ڪاميابي سان مڪمل ٿيڻ تي توهان کي سرٽيفڪيٽ پڻ ڏنو ويندو.",
      icon: <Award className="w-10 h-10 text-purple-600" />,
      color: "purple"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20">
          <span className="text-emerald-600 font-bold tracking-widest uppercase text-sm">خاصيتون</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-4 mb-6">توهان ڇا حاصل ڪندؤ؟</h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">هي ڪورس رڳو ٿيوري ناهي، پر اسين عملي طور تي پروجيڪٽس تيار ڪنداسين.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="group p-10 rounded-[2rem] border border-slate-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-all duration-500 shadow-sm hover:shadow-xl hover:-translate-y-2">
              <div className={`mb-8 p-4 bg-${feature.color}-50 rounded-2xl w-fit group-hover:scale-110 transition-transform duration-500`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed text-lg">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
