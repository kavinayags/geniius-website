
import React, { useState, useEffect } from 'react';
import { ViewType } from '../App';

interface ContactViewProps {
  onNavigate: (view: ViewType, sectionId?: string) => void;
  prefillData?: string;
}

const ContactView: React.FC<ContactViewProps> = ({ onNavigate, prefillData }) => {
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    summary: prefillData ? `I am interested in purchasing a license for: ${prefillData}\n\nPlease provide more details on the procurement process.` : ''
  });

  // Update summary if prefillData changes externally
  useEffect(() => {
    if (prefillData) {
      setFormData(prev => ({
        ...prev,
        summary: `I am interested in purchasing a license for: ${prefillData}\n\nPlease provide more details on the procurement process.`
      }));
    }
  }, [prefillData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSent(true);
    }, 1500);
  };

  const contactDetails = [
    { title: "Email", value: "hq@geniius.tech", sub: "24h Response SLA", icon: "📧" },
    { title: "Direct", value: "+1 (555) 000-GENI", sub: "Priority Enterprise Line", icon: "📞" },
    { title: "HQ", value: "Innovation Plaza", sub: "Silicon Valley, CA", icon: "📍" }
  ];

  return (
    <div className="animate-fadeIn">
      <div className="text-center mb-24">
        <h1 className="text-6xl md:text-7xl font-sora font-extrabold mb-8 text-slate-900 tracking-tighter">
          Let's Build.
        </h1>
        <p className="text-slate-500 text-xl max-w-2xl mx-auto font-medium">
          Connecting with GENIIUS is the first step toward exponential digital growth.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-4 space-y-6">
          {contactDetails.map((item, idx) => (
            <div key={idx} className="bg-slate-50 border border-slate-100 p-10 rounded-[3rem] group hover:border-blue-300 transition-all shadow-sm">
              <div className="text-4xl mb-6">{item.icon}</div>
              <h4 className="text-slate-400 font-bold text-xs uppercase tracking-[0.2em] mb-3">{item.title}</h4>
              <p className="text-slate-900 font-extrabold text-xl mb-1">{item.value}</p>
              <p className="text-slate-400 text-sm font-bold uppercase tracking-widest">{item.sub}</p>
            </div>
          ))}
          
          <a 
            href="https://wa.me/15550004364"
            className="block w-full bg-[#25D366] hover:bg-[#20bd5a] text-white p-10 rounded-[3rem] transition-all shadow-xl group text-center"
          >
            <div className="text-4xl mb-6">💬</div>
            <h4 className="text-white/80 font-bold text-xs uppercase tracking-[0.2em] mb-3">Instant Chat</h4>
            <p className="font-extrabold text-xl mb-1">WhatsApp Business</p>
            <p className="text-white/60 text-sm font-bold uppercase tracking-widest">Connect with an Expert</p>
          </a>
        </div>

        <div className="lg:col-span-8">
          <div className="bg-white border border-slate-100 rounded-[4rem] p-12 md:p-20 shadow-2xl shadow-slate-200/50">
            {sent ? (
              <div className="text-center py-20 animate-fadeIn">
                <div className="text-7xl mb-10">🚀</div>
                <h3 className="text-4xl font-sora font-extrabold text-slate-900 mb-6">Mission Initiated.</h3>
                <p className="text-slate-500 text-xl mb-12 max-w-md mx-auto font-medium">One of our technical architects will review your project and reach out within 12 business hours.</p>
                <button onClick={() => setSent(false)} className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-bold uppercase tracking-widest text-sm hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
                  Return to Form
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] ml-2">Full Name</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="John Cooper" 
                      value={formData.name}
                      onChange={(e) => setFormData(p => ({...p, name: e.target.value}))}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-5 text-slate-900 focus:outline-none focus:border-blue-500 transition-all shadow-inner font-medium" 
                    />
                  </div>
                  <div className="space-y-4">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] ml-2">Email</label>
                    <input 
                      required 
                      type="email" 
                      placeholder="john@company.com" 
                      value={formData.email}
                      onChange={(e) => setFormData(p => ({...p, email: e.target.value}))}
                      className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-5 text-slate-900 focus:outline-none focus:border-blue-500 transition-all shadow-inner font-medium" 
                    />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.3em] ml-2">Brief Project Summary</label>
                  <textarea 
                    required 
                    rows={5} 
                    placeholder="Describe the problem you're solving..." 
                    value={formData.summary}
                    onChange={(e) => setFormData(p => ({...p, summary: e.target.value}))}
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-5 text-slate-900 focus:outline-none focus:border-blue-500 transition-all resize-none shadow-inner font-medium" 
                  />
                </div>
                <button type="submit" disabled={loading} className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-6 rounded-2xl transition-all shadow-2xl flex justify-center items-center gap-4 uppercase tracking-[0.3em] text-sm">
                  {loading ? <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white" /> : "Initiate Contact"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactView;
