import React from 'react';
import { CTAButton } from './components/CTAButton.tsx';
import { GlassCard } from './components/GlassCard.tsx';
import { AIStyleConsultant } from './components/AIStyleConsultant.tsx';
import { ImageSlideshow } from './components/ImageSlideshow.tsx';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 selection:bg-yellow-500/30 overflow-x-hidden">
      {/* Background Decorative Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-yellow-900/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] bg-blue-900/10 blur-[120px] rounded-full"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-12 py-4">
          <div className="glass-dark border border-white/10 rounded-2xl px-4 md:px-6 py-4 flex justify-between items-center shadow-2xl gap-4">
            <div className="flex items-center gap-2 md:gap-3 flex-shrink-0">
              <div className="w-8 h-8 md:w-10 md:h-10 gold-bg rounded-lg flex items-center justify-center font-bold text-slate-900 shadow-lg flex-shrink-0 animate-breathing">T</div>
              <span className="text-base md:text-2xl font-serif font-bold gold-gradient tracking-tight whitespace-nowrap">
                TOCHUKWU LUXURY FABRICS
              </span>
            </div>
            <div className="hidden lg:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-slate-400">
              <a href="#about" className="hover:text-yellow-500 transition-colors">Our Ethos</a>
              <a href="#consultant" className="hover:text-yellow-500 transition-colors">Style AI</a>
            </div>
            <div className="flex-shrink-0">
              <CTAButton text="ORDER" variant="secondary" className="scale-90 md:scale-100 text-[10px] md:text-sm px-4 md:px-8 py-2 md:py-4" />
            </div>
          </div>
        </div>
      </nav>

      {/* SECTION 1: HERO / THE MIRROR */}
      <header className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-12 lg:px-24 text-center overflow-hidden">
        {/* Hero Background */}
        <div className="absolute inset-0 -z-10">
          <img 
            src="https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=1920" 
            alt="Luxury Textile Texture" 
            className="w-full h-full object-cover opacity-40 mix-blend-overlay scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-transparent to-[#020617]"></div>
          <div className="absolute inset-0 bg-[#020617]/40"></div>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto space-y-12 pt-32 md:pt-20">
          <div className="inline-block px-4 sm:px-6 py-2 bg-yellow-500 text-slate-900 rounded-full text-[9px] sm:text-xs font-black uppercase tracking-[0.1em] sm:tracking-[0.2em] shadow-[0_0_20px_rgba(234,179,8,0.3)] animate-pulse whitespace-nowrap">
            Warning: This fabric will make people stop and stare.
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-serif font-bold leading-[1.1] text-white px-4">
            “Why search the world for <span className="gold-gradient italic">premium Senator</span> materials when we already did it for you?”
          </h1>
          
          {/* Featured Headline Image */}
          <div className="max-w-4xl mx-auto px-4 animate-in fade-in zoom-in duration-1000">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-yellow-500/20 to-yellow-600/20 rounded-[2.6rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
              <img 
                src="https://i.ibb.co/xShMHCQ6/In-Shot-20260218-154606245.jpg" 
                alt="Tochukwu Luxury Fabric Collection Showcase" 
                className="relative rounded-[2.5rem] border border-white/10 shadow-2xl w-full object-cover max-h-[500px] md:max-h-[600px] group-hover:scale-[1.01] transition-transform duration-700"
              />
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="glass p-8 md:p-12 rounded-[2.5rem] text-left border-yellow-500/10 shadow-2xl relative group overflow-hidden">
              <div className="absolute -top-20 -right-20 w-40 h-40 bg-yellow-500/5 rounded-full blur-[60px]"></div>
              
              <div className="space-y-6 relative z-10">
                <h2 className="text-yellow-500 text-sm font-black tracking-widest uppercase mb-4">THE MIRROR</h2>
                <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light">
                  You wake up early, mentally preparing for the wedding, church program, or corporate event you’ve been looking forward to. You’ve got everything planned—your shoes, your watch, your hairstyle—but deep down, you feel a twinge of doubt.
                </p>
                <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-light">
                  You think about the last time you bought fabric. You remember the disappointment. The texture wasn’t right. The color looked flat under the lights. Even your tailor struggled to make it sit well.
                </p>
                <p className="text-xl md:text-2xl text-yellow-500 leading-tight font-serif font-bold italic">
                  And now, another event is approaching. You don’t just want to look okay—you want to stand out. You want people to notice quietly, to nod in approval without saying a word. 
                </p>
                <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-light">
                  But you can’t shake the worry that the fabric you choose will make you look ordinary, blending in with the crowd while someone else walks in looking sharper, more refined, more "present."
                </p>
                <p className="text-lg md:text-xl text-slate-400 leading-relaxed font-light italic border-l-2 border-yellow-500/20 pl-6">
                  You’ve been there before. Adjusting your sleeves, checking your collar, scanning the room, thinking, “Did I make the right choice?” That thought gnaws at your confidence, even though your wallet can afford better.
                </p>
              </div>
            </div>
          </div>
          
          <div className="pt-8">
            <CTAButton text="Browse Our Collection Now" className="mx-auto py-6 px-12 text-xl shadow-[0_20px_50px_rgba(212,175,55,0.25)]" />
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-float">
          <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">Scroll to Explore</span>
          <div className="w-px h-12 bg-gradient-to-b from-yellow-500 to-transparent"></div>
        </div>
      </header>

      {/* AI CONSULTANT SECTION */}
      <section id="consultant" className="py-32 px-6 md:px-12 lg:px-24 bg-slate-900/10 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
        <div className="max-w-5xl mx-auto">
          <AIStyleConsultant />
        </div>
      </section>

      {/* THE HIDDEN COST */}
      <section className="py-24 px-6 md:px-12 lg:px-24 relative overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-yellow-500/5 rounded-full blur-[120px] -z-10 animate-pulse"></div>
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-6 mb-12">
            <h2 className="text-4xl md:text-6xl font-serif font-bold uppercase tracking-tighter whitespace-nowrap">
              THE <span className="gold-gradient">HIDDEN COST</span>
            </h2>
            <div className="h-px flex-grow bg-gradient-to-r from-yellow-500/50 to-transparent"></div>
          </div>
          
          <div className="space-y-12">
            <p className="font-serif font-bold text-white text-3xl md:text-4xl leading-tight border-l-4 border-yellow-500 pl-8">
              This isn’t just about fabric. It’s about how people see you—and how you see yourself.
            </p>
            
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed">
              When your outfit doesn’t match your level, subtle things happen: people underestimate you, your presence feels muted, and even friends or colleagues notice that you’re not quite standing out. Every photo taken at the event becomes a reminder that you could have looked sharper, more aligned with your success.
            </p>
            
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed">
              You spend money and time on tailoring, only to have the result fall short. That frustration piles up, building a quiet anxiety before every event. You start to second-guess yourself. You wonder if people respect your growth or if your appearance silently undermines it.
            </p>

            <div className="gold-bg p-1 rounded-3xl shadow-2xl">
              <div className="bg-[#020617] p-8 md:p-12 rounded-[1.4rem]">
                <p className="text-yellow-500 font-serif font-bold text-2xl md:text-3xl italic leading-relaxed text-center">
                  The cost isn’t just in naira—it’s confidence, social respect, and the sense of authority you want to carry every time you walk into a room.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* THE INVISIBLE WALL */}
      <section className="py-24 px-6 md:px-12 lg:px-24 bg-slate-900/20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-6 mb-12 flex-row-reverse">
            <h2 className="text-4xl md:text-6xl font-serif font-bold uppercase tracking-tighter whitespace-nowrap">
              THE <span className="gold-gradient">INVISIBLE WALL</span>
            </h2>
            <div className="h-px flex-grow bg-gradient-to-l from-yellow-500/50 to-transparent"></div>
          </div>

          <div className="glass p-8 md:p-16 rounded-[3rem] border-white/5 shadow-2xl relative overflow-hidden group">
            <div className="space-y-8">
              <p className="text-xl md:text-2xl text-slate-300 leading-relaxed">
                You’ve tried before. Maybe you bought what sellers claimed was “premium imported” material. Or you went with cheaper alternatives thinking, “Tailor will balance am.”
              </p>
              <p className="text-xl md:text-2xl text-slate-300 leading-relaxed">
                It didn’t work. The fabric faded, shrank, or felt flat under the lights. And yet, every time you go shopping, you hesitate.
              </p>
              <p className="text-xl md:text-2xl text-slate-300 leading-relaxed">
                Why? Because the market is full of options—too many choices, too many exaggerations, and no clear guidance. You’re not lacking money—you’re lacking trust. You need someone who understands what real quality looks and feels like, someone who can consistently deliver fabrics that match your status and style.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MIDDLE CALL TO ACTION BUTTON */}
      <div className="py-16 flex justify-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center pointer-events-none">
          <div className="w-full h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent"></div>
        </div>
        <CTAButton text="Secure Your Premium Fabric Now" className="relative z-10 py-6 px-12 text-xl" />
      </div>

      {/* THE SHIFT & THE PATH */}
      <section className="py-24 px-6 md:px-12 lg:px-24">
        <div className="max-w-4xl mx-auto space-y-24">
          <div className="text-center">
            <h2 className="text-4xl md:text-6xl font-serif font-bold uppercase gold-gradient mb-8">THE SHIFT</h2>
            <p className="text-2xl md:text-3xl text-slate-200 leading-relaxed font-light italic">
              "Here’s what most people miss: it’s never about the price or the brand name. It’s about whether the fabric communicates your presence and confidence."
            </p>
            <div className="mt-12 space-y-6 text-xl text-slate-400">
              <p>What if you stopped thinking like a buyer looking for “fabric” and started thinking like a man investing in how the world sees him?</p>
              <p>What if the material you pick could quietly do the work for you—turn heads, command respect, and eliminate the silent comparison you feel every time you walk into a room?</p>
              <p>Most people focus on labels, discounts, or trends. You need to focus on presence, authority, and consistency. That’s the shift.</p>
            </div>
          </div>

          <div className="relative p-12 glass rounded-[3rem] border-white/10">
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8 gold-gradient">THE PATH</h2>
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed mb-8">
              The solution is simple: stop settling for fabric that fails after the first wash, fabric that struggles under your tailor’s scissors, fabric that fades or looks cheap in photos.
            </p>
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed mb-8">
              You need a method—a reliable way to always walk into any event confident that your outfit matches your level.
            </p>
            <p className="text-xl md:text-2xl text-slate-300 leading-relaxed italic text-yellow-500">
              The method is not complicated. It’s about sourcing material that has been carefully chosen for quality, texture, and durability. Material that your tailor enjoys working with, and that keeps its premium look every time you wear it.
            </p>
          </div>
        </div>
      </section>

      {/* THE VEHICLE */}
      <section className="py-32 px-6 md:px-12 lg:px-24 relative bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="mb-20 text-center md:text-left">
            <h2 className="text-4xl md:text-6xl font-serif font-bold uppercase tracking-tighter mb-4">
              THE <span className="gold-gradient">VEHICLE</span>
            </h2>
            <h3 className="text-3xl md:text-5xl font-serif font-bold text-white italic leading-[1.1]">That’s where Tochukwu Luxury Fabrics comes in.</h3>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative group">
              <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl relative z-10 bg-slate-800">
                <ImageSlideshow />
              </div>
              <div className="absolute -bottom-10 -right-6 glass p-8 rounded-[2rem] z-20 border border-yellow-500/30 shadow-2xl animate-float">
                <p className="text-yellow-500 font-bold text-xl uppercase tracking-tighter mb-2">Verified Luxury</p>
                <div className="flex gap-1.5">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="w-5 h-5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-10">
              <p className="text-2xl text-slate-300 leading-relaxed font-light">
                We source our Senator materials directly from top global markets, selecting only pieces that meet strict standards of luxury, texture, and durability.
              </p>
              <p className="text-xl text-slate-400">
                Whether it’s for weddings, church events, political gatherings, or everyday elegance, our fabrics are designed to help you:
              </p>
              
              <ul className="space-y-6">
                {[
                  "Look confident without saying a word",
                  "Command subtle authority in every room",
                  "Avoid the disappointment of cheap or fake material",
                  "Give your tailor the perfect fabric to create a clean, professional finish"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-6 group">
                    <div className="w-8 h-8 gold-bg rounded-lg flex-shrink-0 flex items-center justify-center text-slate-900 shadow-lg animate-breathing">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                    <span className="text-xl text-slate-200 font-medium">{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xl text-slate-400 italic pt-4">
                We are not just selling cloth. We are helping you align your appearance with your success, giving you a wardrobe that reflects your status, taste, and growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* THE PROOF */}
      <section className="py-32 px-6 md:px-12 lg:px-24 bg-slate-950 relative">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-7xl font-serif font-bold uppercase tracking-tighter mb-4">
              THE <span className="gold-gradient">PROOF</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Men who used to struggle with ordinary fabric now arrive at events effortlessly commanding attention. Business owners, pastors, and young achievers alike report:
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <GlassCard title="Effortless Attention" description="Compliments from peers and family on the unique presence of your attire." />
            <GlassCard title="Tailor Approved" description="Tailors who appreciate the ease of working with our fabrics and the perfect fall." />
            <GlassCard title="Photo Ready" description="Confidence in photos, knowing their outfit will look perfect in every light." />
            <GlassCard title="Peace of Mind" description="Never second-guessing the quality, wash after wash, year after year." />
          </div>
        </div>
      </section>

      {/* THE EDGE / BONUSES */}
      <section className="py-32 px-6 md:px-12 lg:px-24 relative overflow-hidden bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-serif font-bold uppercase gold-gradient">THE EDGE</h2>
            <p className="text-xl text-slate-400 mt-4 italic">These bonuses are designed to remove risk, save money, and give you confidence in every order.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="p-8 border border-white/5 rounded-[2rem] bg-white/5 hover:border-yellow-500/30 transition-all">
              <h4 className="text-yellow-500 font-bold uppercase tracking-widest text-sm mb-4">Direct Import Advantage</h4>
              <p className="text-slate-300">Exclusive access to premium Senator materials straight from global markets.</p>
            </div>
            <div className="p-8 border border-white/5 rounded-[2rem] bg-white/5 hover:border-yellow-500/30 transition-all">
              <h4 className="text-yellow-500 font-bold uppercase tracking-widest text-sm mb-4">Best Price Guarantee</h4>
              <p className="text-slate-300">Luxury without overpaying; every naira counts towards your presence.</p>
            </div>
            <div className="p-8 border border-white/5 rounded-[2rem] bg-white/5 hover:border-yellow-500/30 transition-all">
              <h4 className="text-yellow-500 font-bold uppercase tracking-widest text-sm mb-4">Ever-Updating Collection</h4>
              <p className="text-slate-300">First access to the newest, most exclusive designs as they arrive.</p>
            </div>
            <div className="p-8 border border-white/5 rounded-[2rem] bg-white/5 hover:border-yellow-500/30 transition-all">
              <h4 className="text-yellow-500 font-bold uppercase tracking-widest text-sm mb-4">Bulk Purchase Benefits</h4>
              <p className="text-slate-300">Special pricing for tailors, designers, and savvy bulk buyers.</p>
            </div>
            <div className="p-8 border border-white/5 rounded-[2rem] bg-white/5 hover:border-yellow-500/30 transition-all lg:col-span-2">
              <h4 className="text-yellow-500 font-bold uppercase tracking-widest text-sm mb-4">Trusted After-Sales Support</h4>
              <p className="text-slate-300">Questions? Guidance? Style advice? We’re always just a WhatsApp message away.</p>
            </div>
          </div>
        </div>
      </section>

      {/* THE INVITATION & THE CLOSE */}
      <section className="py-40 px-6 md:px-12 lg:px-24 bg-[#010409] relative">
        <div className="max-w-4xl mx-auto text-center space-y-16">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-6xl font-serif font-bold uppercase gold-gradient">THE INVITATION</h2>
            <p className="text-2xl text-slate-300 leading-relaxed font-light">
              You have a choice. You can stick with what you’ve been doing—second-guessing, adjusting sleeves, worrying about photos. Or you can step into a reliable solution that guarantees consistency, luxury, and presence.
            </p>
            <p className="text-2xl text-slate-200 font-serif font-bold italic">
              Take the step. Choose the fabric that speaks for you. Choose Tochukwu Luxury Fabrics.
            </p>
          </div>

          <div className="py-8">
            <CTAButton text="Browse Our Collection Now" className="mx-auto py-8 px-16 text-2xl shadow-2xl" />
          </div>

          <div className="pt-24 border-t border-white/5 space-y-8">
            <h2 className="text-3xl md:text-5xl font-serif font-bold uppercase tracking-widest text-white/50">THE CLOSE</h2>
            <p className="text-2xl text-slate-400 leading-relaxed font-light italic">
              Imagine walking into your next event knowing you look exactly like your success level—confident, respected, and remembered. Photos will capture your presence, tailors will praise your fabric, and peers will notice without saying a word.
            </p>
            <p className="text-2xl text-slate-400 leading-relaxed font-light italic">
              This is not just about fabric. This is about who you are becoming: a man whose appearance quietly signals authority, taste, and achievement.
            </p>
            <p className="text-2xl text-yellow-500 font-serif font-bold uppercase tracking-widest">
              That future starts with the choice you make today.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 px-6 md:px-12 lg:px-24 border-t border-white/5 bg-[#000000]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-16">
          <div className="space-y-4">
            <span className="text-3xl md:text-4xl font-serif font-bold gold-gradient tracking-tighter">TOCHUKWU LUXURY FABRICS</span>
            <p className="text-xs text-slate-500 uppercase tracking-[0.8em] font-black">Elite Luxury Sourcing</p>
          </div>
          
          <div className="flex flex-col md:flex-row gap-12 text-slate-500 text-[10px] uppercase tracking-[0.3em] font-bold">
            <div className="max-w-xs">
              <p className="text-slate-300 mb-4">Our Mission</p>
              <p className="leading-relaxed opacity-60">Providing the world's most discerning individuals with Senator materials that define status and presence.</p>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between gap-4">
          <div className="text-slate-600 text-[10px] uppercase tracking-[0.2em]">
            © 2026 Tochukwu Luxury Fabrics. Elevating Presences Worldwide.
          </div>
        </div>
      </footer>

      {/* Persistent Animated Floating WhatsApp Action */}
      <div className="fixed bottom-8 right-8 z-[100]">
        <a 
          href="https://wa.link/d0ff90" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group relative flex items-center justify-center"
        >
          <div className="absolute inset-0 bg-green-500 rounded-full blur-xl opacity-20 group-hover:opacity-40 transition-opacity animate-pulse"></div>
          <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center shadow-[0_15px_30px_rgba(22,163,74,0.4)] hover:scale-110 active:scale-95 transition-all duration-500 relative z-10 border-2 border-white/20 overflow-hidden">
            {/* Shimmer on floating button */}
            <div 
              className="absolute inset-0 pointer-events-none animate-shimmer"
              style={{
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
                width: '50%'
              }}
            />
            <svg className="w-10 h-10 text-white animate-wiggle" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
          </div>
          <div className="absolute right-full mr-4 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            <div className="glass-dark px-6 py-2 rounded-full border border-green-500/30 text-green-400 font-bold tracking-widest text-xs uppercase shadow-2xl">
              Chat With A Sourcing Agent
            </div>
          </div>
        </a>
      </div>
    </div>
  );
};

export default App;