
import React from 'react';
import { ViewType } from '../App';

interface CareersViewProps {
  onNavigate: (view: ViewType, sectionId?: string) => void;
}

const CareersView: React.FC<CareersViewProps> = ({ onNavigate }) => {
  const careerTracks = [
    {
      title: "Internship Opportunities",
      desc: "Gain hands-on experience in real-world software engineering, UI/UX design, or data analytics.",
      features: ["3-6 Months Duration", "Certificate of Completion", "Potential for PPO", "Stipend based on performance"],
      icon: "🎓",
      cta: "Apply for Internship",
      view: "internship" as ViewType
    },
    {
      title: "Final Year Project Support",
      desc: "Comprehensive guidance for academic projects across AI, IoT, Web, and Mobile domains.",
      features: ["Abstract Preparation", "Implementation Support", "Documentation Assistance", "Viva-Voce Prep"],
      icon: "📚",
      cta: "Get Project Support",
      view: "projects" as ViewType
    },
    {
      title: "Training & Mentorship",
      desc: "Bridge the gap between campus and corporate with specialized technical training.",
      features: ["MERN/MEAN Stack", "Cloud Native (AWS/GCP)", "Data Structures & Algos", "Soft Skills"],
      icon: "🤝",
      cta: "Join Training Program",
      view: "internship" as ViewType
    }
  ];

  const resources = [
    { title: "Interview Prep Kit", type: "PDF Guide", size: "2.4 MB" },
    { title: "Resume Building Template", type: "Docs", size: "1.1 MB" },
    { title: "Project Abstract Samples", type: "Zip Folder", size: "5.8 MB" },
    { title: "Tech Stack Roadmap 2024", type: "Infographic", size: "3.2 MB" }
  ];

  return (
    <div className="animate-fadeIn">
      {/* Hero Section */}
      <div className="text-center mb-20">
        <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 text-xs font-bold uppercase tracking-widest mb-6">
          Empowering the Next Generation
        </span>
        <h1 className="text-5xl md:text-6xl font-sora font-extrabold mb-6 text-slate-900 tracking-tighter">
          Careers & Guidance
        </h1>
        <p className="text-slate-500 text-lg max-w-2xl mx-auto font-medium">
          Start your journey with GENIIUS. We provide the mentorship, training, and resources you need to become an industry-ready professional.
        </p>
      </div>

      {/* Main Tracks Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
        {careerTracks.map((track, idx) => (
          <div key={idx} className="bg-white border border-slate-100 rounded-[2rem] p-8 flex flex-col hover:border-blue-500/30 transition-all group shadow-sm hover:shadow-2xl">
            <div className="text-4xl mb-6 w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              {track.icon}
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">{track.title}</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              {track.desc}
            </p>
            <ul className="space-y-3 mb-10 flex-grow">
              {track.features.map((f, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                  <span className="text-blue-500 font-bold">✓</span> {f}
                </li>
              ))}
            </ul>
            <button 
              onClick={() => onNavigate(track.view)}
              className="w-full py-4 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all active:scale-95 shadow-xl shadow-slate-200"
            >
              {track.cta}
            </button>
          </div>
        ))}
      </div>

      {/* Quick Links & Resources */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] p-10 shadow-sm">
          <h2 className="text-3xl font-sora font-bold mb-8 text-slate-900">Career Guidance</h2>
          <div className="space-y-6">
            <div className="flex gap-6 p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 transition-all shadow-sm cursor-default">
              <div className="text-2xl">🛤️</div>
              <div>
                <h4 className="font-bold text-blue-600 mb-1">Career Roadmaps</h4>
                <p className="text-sm text-slate-500">Step-by-step paths for Full Stack, DevOps, and AI career tracks.</p>
              </div>
            </div>
            <div className="flex gap-6 p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 transition-all shadow-sm cursor-default">
              <div className="text-2xl">👩‍💻</div>
              <div>
                <h4 className="font-bold text-blue-600 mb-1">Mock Interviews</h4>
                <p className="text-sm text-slate-500">Practice with senior engineers and get detailed feedback on your skills.</p>
              </div>
            </div>
            <div className="flex gap-6 p-6 bg-white rounded-2xl border border-slate-200 hover:border-blue-300 transition-all shadow-sm cursor-default">
              <div className="text-2xl">📊</div>
              <div>
                <h4 className="font-bold text-blue-600 mb-1">Skill Assessment</h4>
                <p className="text-sm text-slate-500">Identify your strengths and weaknesses with our industry-aligned tests.</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-sora font-bold mb-8 text-slate-900">Student Resources</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {resources.map((res, i) => (
              <div key={i} className="bg-white border border-slate-100 p-6 rounded-2xl flex justify-between items-center hover:bg-slate-50 transition-all cursor-pointer group shadow-sm">
                <div>
                  <h5 className="font-bold text-slate-700 text-sm group-hover:text-blue-600 transition-colors">{res.title}</h5>
                  <p className="text-[10px] text-slate-400 mt-1 uppercase tracking-widest font-bold">{res.type} • {res.size}</p>
                </div>
                <div className="text-slate-300 group-hover:text-blue-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 p-8 bg-blue-50 border border-blue-100 rounded-3xl">
             <h4 className="font-bold text-slate-900 mb-2">Join our Discord Community</h4>
             <p className="text-sm text-slate-500 mb-4 font-medium">Connect with 2000+ students and professionals for real-time guidance.</p>
             <button className="text-blue-600 font-bold text-sm hover:underline uppercase tracking-widest">Join Now →</button>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="mt-24 text-center py-20 bg-slate-50 rounded-[4rem] border border-slate-100">
        <h2 className="text-3xl font-sora font-bold mb-4 text-slate-900">Ready to kickstart your career?</h2>
        <p className="text-slate-500 mb-8 font-medium">Registration is currently open for the 2024 Winter Internship Batch.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <button 
            onClick={() => onNavigate('internship')}
            className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100"
          >
            Register for Internship
          </button>
          <button 
            onClick={() => onNavigate('contact')}
            className="px-8 py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all shadow-sm"
          >
            Contact Academic Dept
          </button>
        </div>
      </div>
    </div>
  );
};

export default CareersView;
