import React from 'react';
import { Quote, Star, ArrowRight } from 'lucide-react';

export function TestimonialAndCTA() {
  const testimonials = [
    {
      quote: "The granular analytics changed how I revised. I knew exactly which week to give Polity vs Economy.",
      avatar: "P",
      name: "Pranav S.",
      subtitle: "AIR 87, UPSC 2024"
    },
    {
      quote: "PrelimsPro's question quality is the closest I've seen to actual UPSC standard. The mocks felt eerie.",
      avatar: "A",
      name: "Anushka B.",
      subtitle: "MPSC Rank 12"
    },
    {
      quote: "Streak tracker + daily quiz kept me consistent through 18 months of prep. Worth every rupee.",
      avatar: "R",
      name: "Rahul T.",
      subtitle: "UPSC CSE Mains qualified"
    }
  ];

  return (
    // Off-white background jisme white cards pop out hoke dikhenge
    <div className="w-full bg-[#F8FAFC]">
      
      {/* 1. TESTIMONIALS SECTION */}
      <section className="py-20 max-w-[1350px] mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((test, idx) => (
            // Cards exact match
            <div key={idx} className="bg-white rounded-[24px] p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] flex flex-col justify-between hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-shadow duration-300">
              
              <div>
                {/* Orange Quote Icon */}
                <Quote className="w-8 h-8 text-[#FF9F1C] mb-5 opacity-90 fill-current" />
                
                {/* Review Text */}
                <p className="text-[14.5px] leading-[1.7] text-slate-600 font-medium mb-8">
                  {test.quote}
                </p>
              </div>
              
              <div>
                {/* Subtle Divider Line */}
                <div className="h-px w-full bg-slate-100 mb-6"></div>
                
                <div className="flex items-center justify-between">
                  {/* User Profile Info */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#050B14] flex items-center justify-center text-white font-bold text-[14px]">
                      {test.avatar}
                    </div>
                    <div>
                      <h4 className="text-[14px] font-bold text-slate-900 tracking-wide">{test.name}</h4>
                      <p className="text-[12px] font-semibold text-slate-500 opacity-80">{test.subtitle}</p>
                    </div>
                  </div>
                  
                  {/* 5 Golden Stars */}
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-[14px] h-[14px] fill-[#FF9F1C] text-[#FF9F1C]" />
                    ))}
                  </div>
                </div>
              </div>
              
            </div>
          ))}
        </div>
      </section>

      {/* 2. CALL TO ACTION (CTA) SECTION */}
      <section className="pb-28 pt-8 max-w-[1350px] mx-auto px-6 lg:px-12">
        {/* Dark Container exact color */}
        <div className="relative overflow-hidden rounded-[32px] bg-[oklch(0.22_0.08_265)] px-8 py-16 md:px-16 md:py-20 shadow-2xl">
          
          {/* MAGIC GLOW EFFECT (Right Side pe soft golden glow jaisa image mein hai) */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-[#FF9F1C]/20 rounded-full blur-[100px] pointer-events-none"></div>
          
          <div className="relative z-10 max-w-2xl">
            {/* Headline */}
            <h2 className="text-[36px] md:text-[46px] font-extrabold text-white tracking-tight mb-4 leading-[1.1]">
              Your AIR is one mock away.
            </h2>
            
            {/* Sub-headline */}
            <p className="text-[16px] text-slate-300 font-medium mb-10 opacity-90">
              Join 2.4 lakh+ aspirants. First mock is on us.
            </p>
            
            {/* Buttons Row */}
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* Primary Golden Button */}
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#FF9F1C] px-8 py-3.5 text-[15px] font-bold text-[#050B14] transition-all hover:bg-[#F09210] hover:-translate-y-0.5 shadow-lg">
                Start free mock
                <ArrowRight className="w-[18px] h-[18px]" />
              </button>
              
              {/* Secondary Transparent Button */}
              <button className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white/5 border border-white/10 px-8 py-3.5 text-[15px] font-bold text-white transition-all hover:bg-white/10 hover:-translate-y-0.5">
                See pricing
              </button>
            </div>
          </div>
          
        </div>
      </section>
      
    </div>
  );
}

export default TestimonialAndCTA;