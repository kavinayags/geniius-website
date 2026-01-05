
import React from 'react';
import { ViewType } from '../App';

interface MarketingViewProps {
  onNavigate: (view: ViewType, sectionId?: string) => void;
}

const MarketingView: React.FC<MarketingViewProps> = ({ onNavigate }) => {
  const marketingServices = [
    {
      title: "Technical SEO Optimization",
      desc: "We dive deep into code-level SEO. From Core Web Vitals to semantic schema markup, we ensure your software is visible to the right global audience.",
      features: ["Code-Level SEO Audit", "Dynamic Site-Mapping", "Core Web Vitals Tuning", "Internationalization SEO"],
      img: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Performance Marketing & PPC",
      desc: "High-ROI paid campaigns driven by engineering logic. We build custom landing pages and tracking systems to ensure zero-waste ad spend.",
      features: ["Google Ads (Search/Display)", "LinkedIn Lead Generation", "Custom Conversion Pixels", "A/B Growth Testing"],
      img: "https://images.unsplash.com/photo-1551288049-bbbda53666cf?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Content Growth Engineering",
      desc: "Authority-building through technical thought leadership. We help your engineers become voices of authority while scaling organic traffic.",
      features: ["Technical Copywriting", "Whitepaper Production", "Community Building", "Email Lifecycle Automation"],
      img: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Conversion Rate Optimization",
      desc: "Turning visitors into customers using behavioral data. We apply UX engineering principles to maximize your funnel efficiency.",
      features: ["Heatmap Analysis", "Funnel Architecture", "User Journey Mapping", "Automated Personalization"],
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <div className="animate-fadeIn py-12">
      <div className="text-center mb-24">
        <h1 className="text-6xl md:text-7xl font-sora font-extrabold mb-8 text-slate-900 tracking-tighter">
          Growth. Engineered.
        </h1>
        <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium">
          Strategic digital marketing powered by the same precision we apply to software architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {marketingServices.map((service, idx) => (
          <div 
            key={idx} 
            className="group bg-white border border-slate-100 rounded-[3rem] overflow-hidden hover:border-blue-500/30 transition-all duration-700 shadow-sm hover:shadow-2xl"
          >
            <div className="h-64 overflow-hidden relative">
              <img 
                src={service.img} 
                alt={service.title} 
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply opacity-50" />
            </div>
            <div className="p-12">
              <h3 className="text-3xl font-sora font-extrabold text-slate-900 mb-6 group-hover:text-blue-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-500 text-lg mb-8 leading-relaxed font-medium">
                {service.desc}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 border-t border-slate-50">
                {service.features.map((f, i) => (
                  <div key={i} className="flex items-center gap-3 text-slate-700 font-bold text-xs uppercase tracking-widest">
                    <span className="w-2 h-2 bg-blue-600 rounded-full"></span>
                    {f}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-40 bg-slate-50 rounded-[4rem] p-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-sora font-extrabold text-slate-900 mb-10 text-center">Data-First Marketing Methodology</h2>
          <div className="space-y-12">
            {[
              { t: "Deep Technical Audit", d: "We start with a full site and server health check before focusing on marketing tactics." },
              { t: "Predictive Funnel Planning", d: "We model expected ROI using historical and market data to de-risk your investment." },
              { t: "Continuous Optimization", d: "Weekly growth sprints where we test, iterate, and scale what works." }
            ].map((step, i) => (
              <div key={i} className="flex gap-8 items-start">
                <div className="w-16 h-16 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-2xl font-bold text-blue-600 flex-shrink-0">
                  {i + 1}
                </div>
                <div>
                  <h4 className="text-xl font-bold text-slate-900 mb-2">{step.t}</h4>
                  <p className="text-slate-500 leading-relaxed">{step.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-32 text-center">
        <button 
          onClick={() => onNavigate('contact')}
          className="bg-blue-600 text-white px-12 py-6 rounded-2xl font-bold uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-200"
        >
          Book Growth Strategy Call
        </button>
      </div>
    </div>
  );
};

export default MarketingView;
