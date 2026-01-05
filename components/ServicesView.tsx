
import React from 'react';
import { ViewType } from '../App';

const serviceData = [
  {
    category: "Cloud Engineering",
    services: [
      { title: "Infrastructure Audit", desc: "Security and performance mapping for global deployments.", icon: "🔍", img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800" },
      { title: "Cloud Migration", desc: "Seamless legacy-to-cloud transitions with zero downtime.", icon: "🚀", img: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800" },
      { title: "Serverless Ops", desc: "Auto-scaling architectures for modern traffic peaks.", icon: "⚡", img: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800" }
    ]
  },
  {
    category: "Advanced AI",
    services: [
      { title: "LLM Integration", desc: "Deploy custom language models into your business logic.", icon: "🧠", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" },
      { title: "Computer Vision", desc: "Visual recognition systems for security and analytics.", icon: "👁️", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800" },
      { title: "Predictive Analytics", desc: "Data-driven forecasting for market dominance.", icon: "📉", img: "https://images.unsplash.com/photo-1551288049-bbbda53666cf?auto=format&fit=crop&q=80&w=800" }
    ]
  },
  {
    category: "Product & Experience",
    services: [
      { title: "Enterprise UX", desc: "Clean, high-performance interfaces for complex workflows.", icon: "💎", img: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800" },
      { title: "SaaS Development", desc: "End-to-end multi-tenant product engineering.", icon: "🛠️", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" },
      { title: "Mobile Strategy", desc: "High-performance native apps for iOS & Android.", icon: "📱", img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=800" }
    ]
  }
];

interface ServicesViewProps {
  onNavigate: (view: ViewType, sectionId?: string) => void;
}

const ServicesView: React.FC<ServicesViewProps> = ({ onNavigate }) => {
  return (
    <div className="animate-fadeIn py-12">
      <div className="text-center mb-24">
        <h1 className="text-6xl md:text-7xl font-sora font-extrabold mb-8 text-slate-900 tracking-tighter">
          Core Capabilities.
        </h1>
        <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium">
          Architecting solutions for the world's most ambitious organizations.
        </p>
      </div>

      <div className="space-y-32">
        {serviceData.map((cat, idx) => (
          <div key={idx}>
            <div className="flex items-center gap-6 mb-16">
              <h2 className="text-2xl font-sora font-bold text-slate-900 uppercase tracking-widest">
                {cat.category}
              </h2>
              <div className="h-px flex-grow bg-slate-200" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {cat.services.map((service, sIdx) => (
                <div 
                  key={sIdx}
                  className="group bg-white border border-slate-100 rounded-[3rem] hover:border-blue-500/30 transition-all duration-700 overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2"
                >
                  <div className="h-56 overflow-hidden relative">
                    <img 
                      src={service.img} 
                      alt={service.title} 
                      loading="lazy" 
                      className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0"
                    />
                    <div className="absolute inset-0 bg-blue-600/10 mix-blend-multiply group-hover:bg-transparent transition-colors" />
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-white/5 to-transparent" />
                  </div>

                  <div className="p-10 pt-4 relative z-10">
                    <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-3xl mb-8 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-500">
                      {service.icon}
                    </div>
                    <h3 className="text-2xl font-bold mb-4 text-slate-900 group-hover:text-blue-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-slate-500 leading-relaxed font-medium">
                      {service.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-40 bg-slate-900 rounded-[4rem] p-20 text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/20 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />
        <h2 className="text-4xl md:text-5xl font-sora font-extrabold text-white mb-8">Ready for a Technical Deep-Dive?</h2>
        <p className="text-slate-400 mb-12 max-w-2xl mx-auto text-lg">
          Our engineering partners are ready to discuss your architecture needs. Schedule a technical audit today.
        </p>
        <button 
          onClick={() => onNavigate('contact')}
          className="bg-white text-slate-900 hover:bg-blue-50 font-bold py-6 px-14 rounded-2xl transition-all shadow-2xl uppercase tracking-widest text-sm"
        >
          Book Audit
        </button>
      </div>
    </div>
  );
};

export default ServicesView;
