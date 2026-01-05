
import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';

const BrandAssistant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const generateCopy = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const result = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `As a brand strategist for GENIIUS (a software solutions company with tagline "Smart Software. Smarter Growth."), please ${prompt}. Keep it professional, tech-forward, and high-impact.`,
      });
      setResponse(result.text || "No response received.");
    } catch (error) {
      console.error(error);
      setResponse("Failed to generate brand copy. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-50 border border-slate-100 rounded-3xl p-8 shadow-sm">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-3 text-slate-900">
        <span className="p-2.5 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-200">✨</span>
        AI Brand Strategist
      </h3>
      <div className="space-y-4">
        <textarea
          className="w-full bg-white border border-slate-200 rounded-2xl p-4 text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none shadow-inner"
          rows={3}
          placeholder="e.g. Write an 'About Us' section for our website..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />
        <button
          onClick={generateCopy}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-bold py-4 px-6 rounded-2xl transition-all w-full flex justify-center items-center shadow-lg shadow-blue-100"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
          ) : 'Generate Marketing Copy'}
        </button>
        {response && (
          <div className="mt-8 p-6 bg-white border border-slate-100 rounded-2xl shadow-sm animate-fadeIn">
            <p className="text-[10px] text-slate-400 mb-3 font-bold uppercase tracking-[0.2em]">Strategy Output</p>
            <div className="text-slate-700 whitespace-pre-wrap leading-relaxed italic text-lg font-light">
              "{response}"
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrandAssistant;
