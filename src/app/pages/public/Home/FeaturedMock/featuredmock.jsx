import React from 'react';
import { ArrowRight, Brain, LineChart, Target } from 'lucide-react';

export function FeaturedSection() {
  const mocks = [
    {
      subject: 'GS Paper I',
      difficulty: 'Hard',
      title: 'UPSC CSE Full Length 2026 — #12',
      questions: '100 Qs',
      time: '2 hrs',
      taken: '12,400 taken'
    },
    {
      subject: 'Polity',
      difficulty: 'Medium',
      title: 'Polity Power Pack — Constitution',
      questions: '50 Qs',
      time: '1 hr',
      taken: '8,120 taken'
    },
    {
      subject: 'History',
      difficulty: 'Easy',
      title: 'Modern History Revision Sprint',
      questions: '30 Qs',
      time: '30 min',
      taken: '5,490 taken'
    }
  ];

  return (
    <div className="w-full">
      {/* 1. MOCKS SECTION - Clean Light Background */}
      <section className="bg-[#F8FAFC] py-20 md:py-22">
        <div className="max-w-[1450px] mx-auto px-6 lg:px-12">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
            <div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-[#FF9F1C] font-bold mb-3">
                Featured
              </div>
              <h2 className="text-3xl md:text-[36px] font-extrabold text-slate-900 tracking-tight">
                This week's top mocks
              </h2>
            </div>
            
            <button className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-[14px] font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm self-start sm:self-auto h-[42px]">
              View all
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 h-auto">
            {mocks.map((mock, idx) => (
              <div key={idx} className="bg-white rounded-[24px] p-7 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 flex flex-col cursor-pointer">
                
                {/* Tags */}
                <div className="flex items-center justify-between mb-5">
                  <span className="rounded-full bg-[#FF9F1C]/10 px-3.5 py-1.5 text-[11px] font-bold text-[#FF9F1C] tracking-wide">
                    {mock.subject}
                  </span>
                  <span className="text-[12px] font-medium text-slate-400">{mock.difficulty}</span>
                </div>
                
                {/* Title */}
                <h3 className="text-[19px] font-bold text-slate-900 leading-snug mb-3">
                  {mock.title}
                </h3>
                
                {/* Stats */}
                <div className="flex items-center gap-3 text-[13px] font-medium text-slate-500 mb-7">
                  <span>{mock.questions}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span>{mock.time}</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span>{mock.taken}</span>
                </div>
                
                {/* Dark Button */}
                <button className="w-full rounded-[14px] bg-[#0A0F1C] py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E293B]">
                  Attempt now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. FEATURES SECTION - Pure White Background */}
      <section className="bg-white border-t border-slate-100">
        <div className="max-w-[1350px] mx-auto px-6 lg:px-12 py-20 md:py-24">
          <div className="grid md:grid-cols-3 gap-12 md:gap-10">
            
            {/* Feature 1 */}
            <div className="flex flex-col items-start">
              <div className="w-[46px] h-[46px] rounded-[14px] bg-[#0A0F1C] flex items-center justify-center text-white mb-6 shadow-md">
                <Brain className="w-5 h-5" />
              </div>
              <h4 className="text-[19px] font-bold text-slate-900 mb-2.5">AI weak-area drill</h4>
              <p className="text-[14px] leading-[1.6] text-slate-500 font-medium">
                Adaptive engine flags weak topics and queues micro-quizzes after every test.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="flex flex-col items-start">
              <div className="w-[46px] h-[46px] rounded-[14px] bg-[#0A0F1C] flex items-center justify-center text-white mb-6 shadow-md">
                <LineChart className="w-5 h-5" />
              </div>
              <h4 className="text-[19px] font-bold text-slate-900 mb-2.5">Granular analytics</h4>
              <p className="text-[14px] leading-[1.6] text-slate-500 font-medium">
                Topic-wise accuracy, time-per-question, and percentile vs top 100 rankers.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-start">
              <div className="w-[46px] h-[46px] rounded-[14px] bg-[#0A0F1C] flex items-center justify-center text-white mb-6 shadow-md">
                <Target className="w-5 h-5" />
              </div>
              <h4 className="text-[19px] font-bold text-slate-900 mb-2.5">Real-exam simulation</h4>
              <p className="text-[14px] leading-[1.6] text-slate-500 font-medium">
                Pattern, palette, marking scheme — pixel-identical to UPSC's Daksh CBT.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}