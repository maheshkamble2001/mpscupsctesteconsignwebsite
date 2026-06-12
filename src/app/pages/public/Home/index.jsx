import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { ExamCoverage } from './Exam/examCoverage'; 
import { FeaturedSection } from './FeaturedMock/featuredmock';
import { HallOfFame } from './Hall of fame/toppersrankdisplay';
import { TestimonialAndCTA } from './testanomialandcta/TestimonialAndCTA';



export function DarkHomePage() {
  return (
    <div className="min-h-screen bg-[#0A0F1C] text-slate-100 font-sans antialiased relative overflow-hidden">
      
      {/* Seamless Background Grid Pattern (Matching the image) */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none z-0"></div>

      <div className="relative z-10">
        
        {/* REPLICA HERO SECTION */}
        <section className="relative max-w-[1350px] mx-auto px-6 lg:px-12 pt-16 pb-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-80px)]">
          
          {/* Left Side Column */}
          <div className="flex flex-col max-w-[600px] z-10 pt-8 lg:pt-0">
            
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 bg-[#1E293B]/60 border border-slate-700/50 px-3.5 py-1.5 rounded-full text-[11px] font-medium text-slate-300 w-fit mb-8 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#FF9F1C]" />
              India's #1 Prelims Simulator - 2,40,000+ aspirants
            </div>

            {/* Headline */}
            <h1 className="text-5xl md:text-[68px] font-extrabold tracking-tight text-white leading-[1.05] mb-6">
              Crack Prelims <br />
              with <span className="text-[#FF9F1C]">surgical</span> <br />
              precision.
            </h1>

            {/* Description */}
            <p className="text-slate-400 text-base md:text-[17px] leading-relaxed max-w-[500px] mb-10">
              Real exam-pattern mock tests, AI-driven analytics, and
              personalized weak-area drills — built by AIR-rankers for the new
              UPSC & State PSC syllabus.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-16">
              <button className="bg-[#FF9F1C] hover:bg-[#F09210] text-black font-semibold px-7 py-3.5 rounded-xl text-[15px] flex items-center gap-2 shadow-lg shadow-[#FF9F1C]/20 transition-all hover:-translate-y-0.5">
                Start Free Mock Test <ArrowRight className="w-4 h-4 ml-1" />
              </button>
              <button className="bg-[#1E293B]/50 hover:bg-[#1E293B] text-white border border-slate-700/60 font-semibold px-7 py-3.5 rounded-xl text-[15px] transition-all hover:-translate-y-0.5">
                Explore Plans
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 border-t border-slate-800/60 pt-8 max-w-[540px]">
              <div>
                <div className="text-[30px] font-extrabold text-[#FF9F1C] leading-none mb-2">2.4L+</div>
                <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Active Aspirants</div>
              </div>
              <div>
                <div className="text-[30px] font-extrabold text-[#FF9F1C] leading-none mb-2">8,500+</div>
                <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Curated MCQs</div>
              </div>
              <div>
                <div className="text-[30px] font-extrabold text-[#FF9F1C] leading-none mb-2">240 AIR</div>
                <div className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Top Selections</div>
              </div>
            </div>
          </div>

          {/* Right Side Column: Styled Mock Widget */}
          <div className="relative w-full flex justify-center lg:justify-end z-10 mt-10 lg:mt-0">
            {/* Massive Outer Glow Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[75%] h-[75%] bg-[#FF9F1C]/20 blur-[120px] rounded-full pointer-events-none"></div>
            
            {/* Widget Container - Replaced with EXACT classes from the screenshot */}
            <div className="glass-dark relative rounded-3xl p-6 shadow-glow w-full max-w-[560px]">
              
              {/* Header */}
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs uppercase tracking-widest text-gold">Mock Test #47</div>
                  <div className="font-display text-xl font-bold">GS Prelims · Polity</div>
                </div>
                <div className="rounded-lg bg-gold/15 px-3 py-1.5 text-sm font-bold text-gold">
                  01:24:36
                </div>
              </div>

              {/* Question & Options Panel */}
              <div className="mt-6 rounded-xl bg-white/5 p-5">
                <div className="text-xs opacity-60">Question 23 of 100</div>
                <div className="mt-2 text-sm leading-relaxed">
                  Consider the following statements regarding the <span className="text-gold">Finance Commission</span>:
                  <br />
                  1. It is a quasi-judicial body...
                  <br />
                  2. Its recommendations are binding...
                </div>

                {/* Options List */}
                <div className="mt-4 space-y-2">
                  {/* Active Option A */}
                  <div className="flex items-center gap-3 rounded-lg border border-white/10 px-3 py-2.5 text-sm bg-gold/15 border-gold/40">
                    <span className="grid h-6 w-6 place-items-center rounded-md border border-white/20 text-xs">A</span>
                    1 only
                  </div>
                  
                  {/* Option B */}
                  <div className="flex items-center gap-3 rounded-lg border border-white/10 px-3 py-2.5 text-sm">
                    <span className="grid h-6 w-6 place-items-center rounded-md border border-white/20 text-xs">B</span>
                    2 only
                  </div>
                  
                  {/* Option C */}
                  <div className="flex items-center gap-3 rounded-lg border border-white/10 px-3 py-2.5 text-sm">
                    <span className="grid h-6 w-6 place-items-center rounded-md border border-white/20 text-xs">C</span>
                    Both 1 and 2
                  </div>
                  
                  {/* Option D */}
                  <div className="flex items-center gap-3 rounded-lg border border-white/10 px-3 py-2.5 text-sm">
                    <span className="grid h-6 w-6 place-items-center rounded-md border border-white/20 text-xs">D</span>
                    Neither 1 nor 2
                  </div>
                </div>
              </div>

              {/* OMR Grid strictly matching the screenshot layout classes */}
              <div className="mt-4 grid grid-cols-10 gap-1.5">
                {Array.from({ length: 30 }).map((_, i) => {
                  const num = i + 1;
                  let classes = "aspect-square rounded text-[10px] grid place-items-center font-semibold ";
                  
                  if (num <= 12) {
                    classes += "bg-success/30 text-success";
                  } else if (num >= 13 && num <= 16) {
                    classes += "bg-warning/30 text-warning";
                  } else if (num === 23) {
                    classes += "bg-gold text-gold-foreground";
                  } else {
                    classes += "bg-white/5 text-white/40";
                  }

                  return (
                    <div key={num} className={classes}>
                      {num}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </section>
<ExamCoverage />
<FeaturedSection />
<HallOfFame />
<TestimonialAndCTA />

      </div>
    </div>
  );
}

export default DarkHomePage;