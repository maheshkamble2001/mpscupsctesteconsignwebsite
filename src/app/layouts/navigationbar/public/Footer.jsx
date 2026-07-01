import React from 'react';
import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full bg-[oklch(22%_0.08_265)] text-slate-300 py-8 border-t border-slate-800/50">      <div className="max-w-[1350px] mx-auto px-6 lg:px-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-16">

        {/* Brand & Description (Takes 2 cols on large screens) */}
        <div className="lg:col-span-1 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <div className="bg-[#FF9F1C] text-[#0B1120] p-2 rounded-xl flex items-center justify-center shadow-sm">
              <GraduationCap className="h-5 w-5 stroke-[2.5]" />
            </div>
            <span className="text-[22px] font-bold text-white tracking-tight leading-none">
              PrelimsPro
            </span>
          </div>
          <p className="text-[14px] text-slate-400 text-white max-w-[280px] leading-relaxed mt-1">
            India's premium mock test portal for UPSC & State PSC aspirants.
          </p>
        </div>

        {/* Exams Column */}
        <div className="flex flex-col gap-5">
          <h4 className="text-[12px] font-bold text-[#FF9F1C] tracking-widest uppercase">Exams</h4>
          <div className="flex flex-col gap-3.5">
            <Link to="#" className="text-[14px] text-slate-400 text-white">UPSC CSE</Link>
            <Link to="#" className="text-[14px] text-slate-400 text-white">MPSC</Link>
            <Link to="#" className="text-[14px] text-slate-400 text-white">UPPCS</Link>
            <Link to="#" className="text-[14px] text-slate-400 text-white">BPSC</Link>
            <Link to="#" className="text-[14px] text-slate-400 text-white">SSC CGL</Link>
          </div>
        </div>

        {/* Platform Column */}
        <div className="flex flex-col gap-5">
          <h4 className="text-[12px] font-bold text-[#FF9F1C] tracking-widest uppercase">Platform</h4>
          <div className="flex flex-col gap-3.5">
            <Link to="#" className="text-[14px] text-slate-400 text-white">Mock Tests</Link>
            <Link to="#" className="text-[14px] text-slate-400 text-white">Question Bank</Link>
            <Link to="#" className="text-[14px] text-slate-400 text-white">Analytics</Link>
            <Link to="#" className="text-[14px] text-slate-400 text-white">Leaderboard</Link>
          </div>
        </div>

        {/* Company Column */}
        <div className="flex flex-col gap-5">
          <h4 className="text-[12px] font-bold text-[#FF9F1C] tracking-widest uppercase">Company</h4>
          <div className="flex flex-col gap-3.5">
            <Link to="#" className="text-[14px] text-slate-400 text-white">About</Link>
            <Link to="#" className="text-[14px] text-slate-400 text-white">Contact</Link>
            <Link to="#" className="text-[14px] text-slate-400 text-white">Privacy</Link>
            <Link to="#" className="text-[14px] text-slate-400 text-white">Terms</Link>
          </div>
        </div>

      </div>

      {/* Divider & Copyright */}
      <div className="border-t border-slate-800/60 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[13px] text-slate-500 font-medium">
          © {new Date().getFullYear()} PrelimsPro. Crafted for India's future civil servants.
        </p>
      </div>
    </div>
    </footer>
  );
}
