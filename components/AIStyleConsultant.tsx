import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { CTAButton } from './CTAButton.tsx';

export const AIStyleConsultant: React.FC = () => {
  const [input, setInput] = useState('');
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(false);

  const getRecommendation = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setRecommendation('');

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `As an elite style consultant for Tochukwu Luxury Fabrics, a premium Senator material provider, give a sophisticated fabric recommendation for this event: "${input}". 
        Focus on: 
        1. Recommended material type (e.g., Heavyweight Cashmere, Super 120s Wool, Italian Silk-Cotton blend).
        2. Suggested colors for maximum presence.
        3. Why this choice commands authority.
        Keep it concise (max 120 words), luxury-toned, and encouraging.`,
        config: {
          systemInstruction: "You are a world-class luxury fashion consultant specializing in West African 'Senator' attire. Your tone is refined, authoritative, and persuasive.",
          temperature: 0.7,
        },
      });

      setRecommendation(response.text || "Our consultants are currently perfecting our latest collection. Please reach out on WhatsApp for immediate assistance.");
    } catch (error) {
      console.error("AI Error:", error);
      setRecommendation("Even the finest looms occasionally pause. Please try again or chat with us directly for your personalized recommendation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass p-8 md:p-16 rounded-[3rem] border-yellow-500/20 shadow-[0_50px_100px_rgba(0,0,0,0.4)] relative overflow-hidden group">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500/5 rounded-full blur-[80px] -z-10 group-hover:bg-yellow-500/10 transition-colors duration-1000"></div>
      <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-blue-500/5 rounded-full blur-[80px] -z-10"></div>
      
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-3xl md:text-5xl font-serif font-bold mb-6">
            <span className="gold-gradient">AI STYLE CONCIERGE</span>
          </h3>
          <p className="text-slate-400 text-lg md:text-xl font-light italic leading-relaxed">
            Describe your next defining moment, and let our intelligence curate a look that matches your ambition.
          </p>
        </div>

        <div className="space-y-8">
          <div className="relative group">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="E.g., I have a high-stakes board meeting followed by a gala dinner..."
              className="w-full bg-[#020617]/80 border border-white/10 rounded-[2rem] p-8 text-slate-200 text-lg placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-yellow-500/30 transition-all min-h-[160px] resize-none shadow-inner"
            />
            <div className="absolute bottom-4 right-6 text-[10px] uppercase tracking-[0.2em] text-slate-600 font-bold">
              Private Consultation
            </div>
          </div>
          
          <button
            onClick={getRecommendation}
            disabled={loading}
            className={`w-full py-6 rounded-full font-bold uppercase tracking-[0.3em] transition-all duration-700 flex items-center justify-center gap-3 shadow-2xl relative overflow-hidden group/btn ${
              loading 
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
                : 'gold-bg text-slate-900 hover:shadow-[0_20px_40px_rgba(212,175,55,0.4)] hover:scale-[1.01] active:scale-95 animate-breathing animate-luxury-glow'
            }`}
          >
            {/* Shimmer for consistency */}
            {!loading && (
              <div 
                className="absolute inset-0 pointer-events-none animate-shimmer"
                style={{
                  background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
                  width: '50%'
                }}
              />
            )}
            
            {loading ? (
              <>
                <div className="w-6 h-6 border-2 border-slate-500 border-t-transparent rounded-full animate-spin"></div>
                Analyzing Presence...
              </>
            ) : (
              <>
                <span className="relative z-10">Curate My Presence</span>
                <svg className="w-5 h-5 relative z-10 group-hover/btn:rotate-12 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </>
            )}
          </button>

          {recommendation && (
            <div className="mt-12 p-8 md:p-12 bg-white/5 rounded-[2.5rem] border border-yellow-500/20 animate-in fade-in slide-in-from-bottom-8 duration-1000 relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 gold-bg px-8 py-2 rounded-full text-slate-900 text-xs font-black tracking-[0.4em] uppercase shadow-lg">
                The Verdict
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl gold-bg flex items-center justify-center text-slate-900 text-sm font-black shadow-xl animate-breathing">TL</div>
                <div>
                  <span className="text-yellow-500 font-bold text-sm tracking-widest uppercase block">Lead Stylist Recommendation</span>
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest">Bespoke Curation</span>
                </div>
              </div>
              
              <p className="text-slate-200 leading-[1.8] font-serif italic text-xl md:text-2xl whitespace-pre-line drop-shadow-sm">
                {recommendation}
              </p>
              
              <div className="mt-10 pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs text-slate-500 uppercase tracking-widest font-bold">Recommended material in stock</span>
                </div>
                <CTAButton text="Source This Look" variant="primary" className="w-full md:w-auto px-10 py-4 text-sm" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};