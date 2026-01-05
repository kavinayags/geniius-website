
import React, { useState } from 'react';
import { ViewType } from '../App';

interface InternshipFormProps {
  onNavigate: (view: ViewType, sectionId?: string) => void;
}

const InternshipForm: React.FC<InternshipFormProps> = ({ onNavigate }) => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto py-20 text-center animate-fadeIn">
        <div className="w-24 h-24 bg-green-500/20 border border-green-500/50 rounded-full flex items-center justify-center mx-auto mb-8">
          <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-4xl font-sora font-extrabold mb-4 text-slate-900">Application Received!</h2>
        <p className="text-slate-400 text-lg mb-10">
          Thank you for applying to the GENIIUS Internship Program. Our academic coordination team will review your profile and contact you within 3-5 business days.
        </p>
        <button 
          onClick={() => onNavigate('landing')}
          className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-xl shadow-blue-100"
        >
          Return to Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto animate-fadeIn">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-sora font-extrabold mb-4 text-slate-900">Internship Registration</h1>
        <p className="text-slate-500">Join our next batch of innovators. Please provide your academic and contact details below.</p>
      </div>

      <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] p-8 md:p-12 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
              <input 
                required
                type="text" 
                placeholder="John Doe"
                className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-300"
              />
            </div>
            {/* Email */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email Address</label>
              <input 
                required
                type="email" 
                placeholder="john@college.edu"
                className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Phone */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
              <input 
                required
                type="tel" 
                placeholder="+91 XXXXX XXXXX"
                className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-300"
              />
            </div>
            {/* College */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">College Name</label>
              <input 
                required
                type="text" 
                placeholder="University Institute of Tech"
                className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Department */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Department</label>
              <select 
                required
                className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none cursor-pointer"
              >
                <option value="" disabled selected>Select Department</option>
                <option value="cse">Computer Science (CSE)</option>
                <option value="it">Information Technology (IT)</option>
                <option value="ece">Electronics (ECE)</option>
                <option value="mech">Mechanical</option>
                <option value="civil">Civil</option>
                <option value="other">Other</option>
              </select>
            </div>
            {/* Area of Interest */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Area of Interest</label>
              <select 
                required
                className="w-full bg-white border border-slate-200 rounded-xl px-5 py-4 text-slate-900 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all appearance-none cursor-pointer"
              >
                <option value="" disabled selected>Select Interest</option>
                <option value="web">Full Stack Web Dev</option>
                <option value="app">Mobile App Dev</option>
                <option value="ai">AI / Machine Learning</option>
                <option value="cyber">Cyber Security</option>
                <option value="cloud">Cloud Computing</option>
                <option value="data">Data Science</option>
              </select>
            </div>
          </div>

          <div className="pt-6">
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-blue-300 text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-blue-100 flex justify-center items-center gap-3 active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                  <span>Processing Application...</span>
                </>
              ) : (
                <>
                  <span>Submit Registration</span>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>
          </div>

          <p className="text-[10px] text-slate-400 text-center uppercase tracking-[0.2em] pt-4">
            By submitting, you agree to our privacy policy and terms of internship.
          </p>
        </form>
      </div>
    </div>
  );
};

export default InternshipForm;
