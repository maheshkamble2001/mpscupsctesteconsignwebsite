import React from 'react';
import { Trophy } from 'lucide-react';

export function HallOfFame() {
  const rankers = [
    { initials: 'IK', name: 'Ishita Kishore', rank: 'AIR 1', exam: 'UPSC CSE 2023' },
    { initials: 'GL', name: 'Garima Lohia', rank: 'AIR 2', exam: 'UPSC CSE 2023' },
    { initials: 'SM', name: 'Smriti Mishra', rank: 'AIR 4', exam: 'UPSC CSE 2023' },
    { initials: 'MH', name: 'Mayur Hazarika', rank: 'AIR 5', exam: 'UPSC CSE 2023' },
  ];

  return (
    // Exact dark navy background matching the image -> bg-[#050B14]
    <section className="bg-[oklch(0.22_0.08_265)] py-24 text-white w-full border-t border-slate-800/50">
      <div className="max-w-[1350px] mx-auto px-6 lg:px-12">
        
        {/* Header Section */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="text-[11px] uppercase tracking-[0.15em] text-[#FF9F1C] font-bold mb-3">
            Hall of Fame
          </div>
          <h2 className="text-3xl md:text-[38px] font-extrabold tracking-tight text-white leading-tight">
            Built by rankers. Trusted by toppers.
          </h2>
        </div>

        {/* Cards Grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {rankers.map((ranker, index) => (
            // Card styling with slightly lighter dark background and subtle border -> bg-[#0F172A]
            <div 
              key={index} 
              className="bg-[#0F172A] border border-slate-800/60 rounded-[20px] p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-1.5"
            >
              
              {/* Initials Circle */}
              <div className="mx-auto flex h-[84px] w-[84px] items-center justify-center rounded-full bg-[#FF9F1C] text-[26px] font-extrabold text-[#050B14] shadow-[0_0_20px_rgba(255,159,28,0.25)]">
                {ranker.initials}
              </div>
              
              {/* Ranker Name */}
              <div className="mt-6 text-[19px] font-bold text-slate-100 tracking-wide">
                {ranker.name}
              </div>
              
              {/* Rank Pill */}
              <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#FF9F1C]/15 px-3.5 py-1 text-[12px] font-bold text-[#FF9F1C] border border-[#FF9F1C]/20">
                <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                {ranker.rank}
              </div>
              
              {/* Exam Info */}
              <div className="mt-4 text-[12px] font-semibold text-slate-400 uppercase tracking-widest opacity-80">
                {ranker.exam}
              </div>
              
            </div>
          ))}
        </div>
        
      </div>
    </section>
  );
}

export default HallOfFame;