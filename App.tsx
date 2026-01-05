
import React, { useState, useEffect, Suspense, lazy } from 'react';
import { GeniiusLogo } from './constants';
import BrandAssistant from './components/BrandAssistant';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollToTop from './components/ScrollToTop';

const ServicesView = lazy(() => import('./components/ServicesView'));
const ProjectsView = lazy(() => import('./components/ProjectsView'));
const CareersView = lazy(() => import('./components/CareersView'));
const InternshipForm = lazy(() => import('./components/InternshipForm'));
const ContactView = lazy(() => import('./components/ContactView'));
const MarketingView = lazy(() => import('./components/MarketingView'));

export type ViewType = 'landing' | 'services' | 'projects' | 'careers' | 'internship' | 'contact' | 'marketing';

const ViewLoader = () => (
  <div className="w-full min-h-[60vh] flex flex-col items-center justify-center">
    <div className="w-12 h-12 border-4 border-blue-600/10 border-t-blue-600 rounded-full animate-spin mb-4"></div>
    <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px]">Architecting Session...</p>
  </div>
);

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('landing');
  const [showQuickLinks, setShowQuickLinks] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prefillData, setPrefillData] = useState<string | undefined>();

  const posters = [
    {
      title: "Real-time Software Architecture.",
      subtitle: "Engineered for mission-critical instant scalability.",
      gradient: "from-slate-900 via-blue-900 to-slate-900",
      accent: "text-blue-400"
    },
    {
      title: "Strategic Digital Marketing.",
      subtitle: "Driving growth through data-backed visibility.",
      gradient: "from-slate-900 via-indigo-900 to-slate-900",
      accent: "text-indigo-400"
    },
    {
      title: "Custom Enterprise Solutions.",
      subtitle: "Tailored engineering for global industry leaders.",
      gradient: "from-slate-900 via-slate-800 to-slate-950",
      accent: "text-slate-200"
    }
  ];

  const teamMembers = [
    {
      name: "Alex Rivera",
      role: "Chief Architect",
      bio: "Expert in distributed systems and cloud infrastructure with over 15 years of industry experience.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Sarah Chen",
      role: "Growth Director",
      bio: "Strategic marketer specializing in technical SEO and performance marketing engineering.",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Marcus Thorne",
      role: "Security Lead",
      bio: "Master of zero-trust architectures and proactive threat defense for global enterprise assets.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400&h=400"
    },
    {
      name: "Elena Voss",
      role: "AI Lead",
      bio: "Pioneer in large language model integration and custom neural network optimization.",
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400"
    }
  ];

  const handleNavigate = (targetView: ViewType, sectionId?: string, prefill?: string) => {
    setView(targetView);
    setShowQuickLinks(false);
    setPrefillData(prefill);
    
    // Smooth scroll to section if specified
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const handleCustomNavigate = (e: any) => {
      if (e.detail) handleNavigate(e.detail as ViewType);
    };
    window.addEventListener('navigate', handleCustomNavigate);

    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % posters.length);
    }, 4000);
    
    return () => {
      window.removeEventListener('navigate', handleCustomNavigate);
      clearInterval(slideTimer);
    };
  }, [posters.length]);

  const techStack = [
    { name: "React", icon: "https://cdn.simpleicons.org/react/61DAFB" },
    { name: "Node.js", icon: "https://cdn.simpleicons.org/nodedotjs/339933" },
    { name: "Python", icon: "https://cdn.simpleicons.org/python/3776AB" },
    { name: "AWS", icon: "https://cdn.simpleicons.org/amazonaws/232F3E" },
    { name: "GCP", icon: "https://cdn.simpleicons.org/googlecloud/4285F4" },
    { name: "PostgreSQL", icon: "https://cdn.simpleicons.org/postgresql/4169E1" },
    { name: "Docker", icon: "https://cdn.simpleicons.org/docker/2496ED" },
    { name: "Terraform", icon: "https://cdn.simpleicons.org/terraform/844FBA" }
  ];

  const quickLinks = [
    { name: "Digital Marketing", view: 'marketing' as ViewType, icon: "📈" },
    { name: "Internship Program", view: 'internship' as ViewType, icon: "🎓" },
    { name: "Project Archive", view: 'projects' as ViewType, icon: "📂" },
    { name: "Technical Audit", view: 'contact' as ViewType, icon: "🛡️" }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900 flex flex-col font-sans">
      <FloatingWhatsApp />
      <ScrollToTop />
      
      <nav className="fixed top-0 w-full z-50 bg-white border-b border-slate-200 py-4 md:py-5 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <button 
            onClick={() => handleNavigate('landing')} 
            className="focus:outline-none transition-all active:scale-95 group flex items-center gap-2"
            title="GENIIUS Home"
          >
            <GeniiusLogo className="h-8 md:h-9" />
          </button>

          <div className="hidden lg:flex items-center gap-10 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500">
            <button onClick={() => handleNavigate('landing')} className={`hover:text-blue-600 transition-colors ${view === 'landing' ? 'text-blue-600' : ''}`}>Home</button>
            <button onClick={() => handleNavigate('services')} className={`hover:text-blue-600 transition-colors ${view === 'services' ? 'text-blue-600' : ''}`}>Services</button>
            <button onClick={() => handleNavigate('marketing')} className={`hover:text-blue-600 transition-colors ${view === 'marketing' ? 'text-blue-600' : ''}`}>Marketing</button>
            <button onClick={() => handleNavigate('projects')} className={`hover:text-blue-600 transition-colors ${view === 'projects' ? 'text-blue-600' : ''}`}>Projects</button>
            
            <div className="relative group">
              <button 
                className="flex items-center gap-2 py-2 hover:text-blue-600 transition-colors"
                onMouseEnter={() => setShowQuickLinks(true)}
              >
                Quick Links
                <svg className={`w-3 h-3 transition-transform duration-300 ${showQuickLinks ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <div 
                onMouseLeave={() => setShowQuickLinks(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-4 w-64 bg-white border border-slate-100 rounded-[2rem] shadow-2xl py-6 px-2 flex flex-col transition-all duration-300 transform origin-top ${showQuickLinks ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 -translate-y-2 pointer-events-none'}`}
              >
                {quickLinks.map((link) => (
                  <button 
                    key={link.name}
                    onClick={() => handleNavigate(link.view)} 
                    className="flex items-center gap-4 px-6 py-4 text-left hover:bg-slate-50 rounded-2xl transition-all group/item"
                  >
                    <span className="text-xl">{link.icon}</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-600 group-hover/item:text-blue-600">{link.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => handleNavigate('contact')} className={`hover:text-blue-600 transition-colors ${view === 'contact' ? 'text-blue-600' : ''}`}>Contact</button>
          </div>
          
          <button 
            onClick={() => handleNavigate('contact')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] transition-all shadow-xl shadow-blue-100 hover:-translate-y-0.5 active:scale-95"
          >
            Get Started
          </button>
        </div>
      </nav>

      <main className="transition-all duration-500 flex-grow pt-[72px] md:pt-[84px]">
        <Suspense fallback={<ViewLoader />}>
          {view === 'landing' ? (
            <div className="animate-fadeIn">
              <section id="hero" className="relative h-[75vh] md:h-[85vh] overflow-hidden bg-slate-950">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                
                {posters.map((poster, idx) => (
                  <div 
                    key={idx}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-br ${poster.gradient} opacity-80`} />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
                      <div className="max-w-5xl">
                        <span className="inline-block py-2 px-6 rounded-full bg-white/5 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-[0.4em] mb-8 border border-white/10">
                          GENIIUS Innovation Lab
                        </span>
                        <h1 className="text-4xl md:text-[7rem] font-sora font-extrabold mb-8 tracking-tighter leading-[0.9] text-white">
                          {poster.title.split('.').map((p, i) => (
                            <span key={i} className={i === 1 ? poster.accent : ''}>{p}{i === 0 ? '.' : ''}</span>
                          ))}
                        </h1>
                        <p className="text-lg md:text-2xl text-white/60 max-w-3xl mx-auto mb-12 leading-relaxed font-light">
                          {poster.subtitle}
                        </p>
                        
                        <div className="mt-8 flex justify-center">
                          <img 
                            src="https://cdn.simpleicons.org/amazonaws/white" 
                            alt="AWS Partner" 
                            className="h-14 md:h-20 w-auto object-contain filter drop-shadow-[0_0_20px_rgba(255,153,0,0.3)] animate-bounce"
                            style={{ animationDuration: '3s' }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
                
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex gap-4">
                  {posters.map((_, i) => (
                    <button 
                      key={i} 
                      onClick={() => setCurrentSlide(i)}
                      className="group relative px-2 py-4"
                    >
                      <div className={`w-10 h-1 rounded-full transition-all duration-500 ${i === currentSlide ? 'bg-blue-500 w-20' : 'bg-white/20 group-hover:bg-white/40'}`} />
                    </button>
                  ))}
                </div>
              </section>

              <section id="marketing-teaser" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                  <div 
                    onClick={() => handleNavigate('marketing')}
                    className="group relative bg-slate-50 border border-slate-100 rounded-[3rem] p-12 md:p-20 flex flex-col items-start gap-8 cursor-pointer hover:border-blue-500/30 transition-all hover:shadow-2xl overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-30"></div>
                    <div className="relative z-10 w-full">
                      <div className="flex items-center gap-4 mb-8">
                        <div className="w-14 h-14 bg-indigo-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg shadow-indigo-200">📈</div>
                        <span className="inline-block py-1.5 px-4 rounded-full bg-indigo-100 text-indigo-700 text-[10px] font-bold uppercase tracking-widest">Growth Division</span>
                      </div>
                      <h2 className="text-4xl md:text-6xl font-sora font-extrabold text-slate-900 mb-8 group-hover:text-blue-600 transition-colors tracking-tighter">
                        Digital Marketing & Growth Engineering
                      </h2>
                      <p className="text-xl text-slate-500 mb-10 leading-relaxed max-w-4xl font-medium">
                        Our specialized marketing division applies software-level precision to your digital presence. We bridge the gap between complex engineering and human-centric growth tactics.
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                        {[
                          { t: "Technical SEO", d: "Code-level optimization" },
                          { t: "PPC Growth", d: "Data-driven ROI scaling" },
                          { t: "CRO Engineering", d: "Behavioral funnel tuning" },
                          { t: "Social Strategy", d: "Authority-led engagement" }
                        ].map((f, i) => (
                          <div key={i} className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
                            <h4 className="text-slate-900 font-bold text-sm mb-1 uppercase tracking-tight">{f.t}</h4>
                            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{f.d}</p>
                          </div>
                        ))}
                      </div>
                      <button className="flex items-center gap-3 text-blue-600 font-bold uppercase tracking-[0.3em] text-[10px] group-hover:gap-6 transition-all">
                        Access Growth Services <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              <section id="stats" className="py-24 bg-slate-50 border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
                    <div>
                      <div className="text-4xl md:text-5xl font-sora font-extrabold text-slate-900 mb-2">150+</div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Projects Delivered</div>
                    </div>
                    <div>
                      <div className="text-4xl md:text-5xl font-sora font-extrabold text-blue-600 mb-2">98%</div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Client Retention</div>
                    </div>
                    <div>
                      <div className="text-4xl md:text-5xl font-sora font-extrabold text-slate-900 mb-2">10+</div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Years Excellence</div>
                    </div>
                    <div>
                      <div className="text-4xl md:text-5xl font-sora font-extrabold text-blue-600 mb-2">24/7</div>
                      <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-400">Global Support</div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="about" className="py-40 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="flex flex-col lg:flex-row items-center gap-24">
                    <div className="lg:w-1/2">
                      <h2 className="text-5xl md:text-6xl font-sora font-extrabold text-slate-900 mb-10 leading-tight">
                        We don't just write code.<br />We build <span className="text-blue-600">Futures.</span>
                      </h2>
                      <p className="text-xl text-slate-500 mb-12 leading-relaxed font-medium">
                        In an era of rapid digital shift, generic solutions aren't enough. We partner with you to engineer custom ecosystems that drive measurable business growth.
                      </p>
                      <div className="space-y-6">
                        {[
                          { t: "Strategic Architecture", d: "Deep technical planning before a single line is written." },
                          { t: "Agile Execution", d: "Iterative development cycles with total transparency." },
                          { t: "Ongoing Innovation", d: "Post-launch support and continuous improvement." }
                        ].map((item, idx) => (
                          <div key={idx} className="flex gap-5">
                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600">
                              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                            </div>
                            <div>
                              <h4 className="font-bold text-slate-900 text-lg mb-1">{item.t}</h4>
                              <p className="text-slate-500 text-sm">{item.d}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="lg:w-1/2 relative">
                      <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl">
                        <img 
                          src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=1200" 
                          alt="Professional Engineering" 
                          className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                        />
                      </div>
                      <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-blue-600 rounded-[3rem] -z-10 flex items-center justify-center p-10 text-white">
                        <p className="text-2xl font-sora font-bold text-center italic">"Excellence is not an act, but a habit."</p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              <section id="workflow" className="py-40 bg-slate-900 text-white rounded-[4rem] mx-6">
                <div className="max-w-7xl mx-auto px-10">
                  <div className="text-center mb-24">
                    <h2 className="text-4xl md:text-5xl font-sora font-bold mb-6">The GENIIUS Blueprint</h2>
                    <p className="text-slate-400 text-lg max-w-2xl mx-auto">Our proven methodology ensures your project moves from concept to market leader.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-slate-800 z-0"></div>
                    {[
                      { s: "01", t: "Discovery", d: "We dive deep into your requirements and market landscape." },
                      { s: "02", t: "Architecture", d: "Designing robust, scalable system blueprints." },
                      { s: "03", t: "Deployment", d: "Seamless integration and global scaling." }
                    ].map((step, idx) => (
                      <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                        <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-900 flex items-center justify-center text-3xl font-bold text-blue-500 mb-8 shadow-2xl">
                          {step.s}
                        </div>
                        <h4 className="text-2xl font-bold mb-4">{step.t}</h4>
                        <p className="text-slate-400 leading-relaxed">{step.d}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="tech" className="py-32 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                  <p className="text-center text-slate-400 font-mono text-[11px] uppercase tracking-[0.6em] mb-20 font-bold">Technologies We Use</p>
                  <div className="grid grid-cols-4 md:grid-cols-8 gap-12 md:gap-4 items-center">
                    {techStack.map(tech => (
                      <div 
                        key={tech.name} 
                        className="flex flex-col items-center gap-6 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500 group cursor-default"
                      >
                        <div className="relative transform transition-all duration-300 group-hover:scale-150 group-hover:-translate-y-6 group-hover:rotate-6">
                          <img 
                            src={tech.icon} 
                            alt={tech.name} 
                            className="w-14 h-14 md:w-16 md:h-16 object-contain filter drop-shadow-[0_10px_10px_rgba(0,0,0,0.1)] group-hover:drop-shadow-[0_20px_20px_rgba(37,99,235,0.2)]" 
                          />
                        </div>
                        <span className="text-[9px] font-extrabold uppercase tracking-[0.2em] text-slate-400 group-hover:text-slate-900 transition-colors">
                          {tech.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              <section id="team" className="py-40 bg-slate-50 border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-6">
                  <div className="text-center mb-24">
                    <h2 className="text-5xl md:text-6xl font-sora font-extrabold text-slate-900 mb-6 tracking-tighter">The Architects of GENIIUS</h2>
                    <p className="text-slate-500 text-xl font-medium max-w-2xl mx-auto">A world-class leadership team dedicated to engineering your success.</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {teamMembers.map((member, idx) => (
                      <div key={idx} className="flex flex-col items-center text-center group bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-blue-200 transition-all duration-500">
                        <div className="w-48 h-48 rounded-full overflow-hidden mb-10 border-4 border-slate-50 shadow-inner group-hover:scale-105 transition-all duration-700">
                          <img 
                            src={member.image} 
                            alt={member.name} 
                            className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                          />
                        </div>
                        <div className="space-y-4">
                          <span className="text-blue-600 font-bold text-[10px] uppercase tracking-[0.3em] bg-blue-50 px-4 py-1.5 rounded-full">
                            {member.role}
                          </span>
                          <h3 className="text-2xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                            {member.name}
                          </h3>
                          <p className="text-slate-500 leading-relaxed text-sm font-medium px-4">
                            {member.bio}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>
          ) : view === 'services' ? (
            <div className="max-w-7xl mx-auto px-6 py-24">
              <ServicesView onNavigate={handleNavigate} />
            </div>
          ) : view === 'marketing' ? (
            <div className="max-w-7xl mx-auto px-6 py-24">
              <MarketingView onNavigate={handleNavigate} />
            </div>
          ) : view === 'projects' ? (
            <div className="max-w-7xl mx-auto px-6 py-24">
              <ProjectsView onNavigate={handleNavigate} />
            </div>
          ) : view === 'careers' ? (
            <div className="max-w-7xl mx-auto px-6 py-24">
              <CareersView onNavigate={handleNavigate} />
            </div>
          ) : view === 'internship' ? (
            <div className="max-w-7xl mx-auto px-6 py-24">
              <InternshipForm onNavigate={handleNavigate} />
            </div>
          ) : (
            <div className="max-w-7xl mx-auto px-6 py-24">
              <ContactView onNavigate={handleNavigate} prefillData={prefillData} />
            </div>
          )}
        </Suspense>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;
