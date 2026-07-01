import React from 'react';
import { analyticsMockData } from './mockData';
import { Share2, Download, CheckCircle2, XCircle, MinusCircle, Filter } from 'lucide-react';

export default function AnalyticsScorePage() {
  const {
    testDetails,
    scoreSummary,
    performance,
    stats,
    subjectAnalysis,
    incorrectReview
  } = analyticsMockData;

  return (
    <div className="min-h-screen bg-[#F3F6F9] text-slate-800 font-sans p-6 lg:p-10">
      <div className="max-w-[1200px] mx-auto space-y-6">
        
        {/* TOP: Header & Actions */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="text-[11px] font-bold tracking-widest text-slate-500 uppercase mb-1">
              {testDetails.subtitle}
            </div>
            <h1 className="text-[26px] font-extrabold text-slate-800 tracking-tight leading-none">
              {testDetails.title}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
              <Share2 className="w-4 h-4" /> Share
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#FF9F1C] border border-[#F09210] rounded-lg text-sm font-bold text-white hover:bg-[#F09210] transition-colors shadow-sm shadow-[#FF9F1C]/20">
              <Download className="w-4 h-4" /> Download scorecard
            </button>
          </div>
        </div>

        {/* SECTION 1: Dark Score Header */}
        <div className="bg-[#0B1120] rounded-[24px] p-8 flex flex-col md:flex-row gap-8 justify-between text-white shadow-xl">
          <div className="flex-1">
            <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">YOUR SCORE</div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black text-[#FF9F1C] tracking-tighter leading-none">{scoreSummary.score}</span>
              <span className="text-xl font-bold text-slate-500">/{scoreSummary.totalMarks}</span>
            </div>
            <div className="text-sm font-medium text-emerald-400 mt-2">{scoreSummary.improvement}</div>
          </div>
          
          <div className="flex-1 border-l border-slate-800 pl-8">
            <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">🏆 ALL INDIA RANK</div>
            <div className="text-3xl font-bold tracking-tight leading-none mb-1">#{scoreSummary.rank}</div>
            <div className="text-sm text-slate-400">of {scoreSummary.totalStudents.toLocaleString()}</div>
          </div>

          <div className="flex-1 border-l border-slate-800 pl-8">
            <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">◎ PERCENTILE</div>
            <div className="text-3xl font-bold tracking-tight leading-none mb-1">{scoreSummary.percentile}</div>
            <div className="text-sm text-slate-400">{scoreSummary.percentileText}</div>
          </div>

          <div className="flex-1 border-l border-slate-800 pl-8">
            <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-2">⏱ TIME TAKEN</div>
            <div className="text-3xl font-bold tracking-tight leading-none mb-1">{scoreSummary.timeTaken}</div>
            <div className="text-sm text-slate-400">{scoreSummary.savedTime}</div>
          </div>
        </div>

        {/* SECTION 2: Summary Cards (Correct/Wrong/Skipped) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-[20px] p-6 shadow-sm border border-slate-200/60 flex justify-between items-center">
            <div>
              <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center mb-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              </div>
              <div className="text-sm font-bold text-slate-600 mb-1">Correct</div>
              <div className="text-xs text-slate-400">{performance.correct.marks} marks</div>
            </div>
            <div className="text-4xl font-extrabold text-slate-800">{performance.correct.count}</div>
          </div>

          <div className="bg-white rounded-[20px] p-6 shadow-sm border border-slate-200/60 flex justify-between items-center">
            <div>
              <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center mb-3">
                <XCircle className="w-5 h-5 text-rose-500" />
              </div>
              <div className="text-sm font-bold text-slate-600 mb-1">Wrong</div>
              <div className="text-xs text-slate-400">{performance.wrong.marks} marks</div>
            </div>
            <div className="text-4xl font-extrabold text-slate-800">{performance.wrong.count}</div>
          </div>

          <div className="bg-white rounded-[20px] p-6 shadow-sm border border-slate-200/60 flex justify-between items-center">
            <div>
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                <MinusCircle className="w-5 h-5 text-slate-400" />
              </div>
              <div className="text-sm font-bold text-slate-600 mb-1">Skipped</div>
              <div className="text-xs text-slate-400">{performance.skipped.marks} marks</div>
            </div>
            <div className="text-4xl font-extrabold text-slate-800">{performance.skipped.count}</div>
          </div>
        </div>

        {/* SECTION 3: Subject Analysis & Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Subject Analysis List */}
          <div className="lg:col-span-2 bg-white rounded-[24px] p-8 shadow-sm border border-slate-200/60">
            <h2 className="text-[17px] font-bold text-slate-800 mb-6">Subject-wise analysis</h2>
            <div className="space-y-6">
              {subjectAnalysis.map((sub, idx) => {
                const total = sub.correct + sub.wrong + sub.skipped;
                const correctPct = (sub.correct / total) * 100;
                const wrongPct = (sub.wrong / total) * 100;
                const skippedPct = (sub.skipped / total) * 100;

                return (
                  <div key={idx}>
                    <div className="flex justify-between text-sm mb-2">
                      <div>
                        <span className="font-bold text-slate-700">{sub.subject}</span>
                        <span className="text-slate-400 ml-2">· {sub.totalQs} Qs</span>
                      </div>
                      <span className="font-bold text-slate-700">{sub.percentage}%</span>
                    </div>
                    {/* Multi-color Progress Bar */}
                    <div className="h-2 w-full flex rounded-full overflow-hidden bg-slate-100">
                      {correctPct > 0 && <div style={{ width: `${correctPct}%` }} className="bg-[#10B981]"></div>}
                      {wrongPct > 0 && <div style={{ width: `${wrongPct}%` }} className="bg-[#F43F5E]"></div>}
                      {skippedPct > 0 && <div style={{ width: `${skippedPct}%` }} className="bg-[#FBBF24]"></div>}
                    </div>
                    {/* Micro Stats under bar */}
                    <div className="flex gap-4 mt-1.5 text-[10px] font-bold text-slate-400">
                      <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3 text-emerald-500" /> {sub.correct}</span>
                      <span className="flex items-center gap-1"><XCircle className="w-3 h-3 text-rose-500" /> {sub.wrong}</span>
                      <span className="flex items-center gap-1"><MinusCircle className="w-3 h-3 text-slate-400" /> {sub.skipped}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Accuracy & Table Stats */}
          <div className="space-y-6">
            {/* Accuracy Donut */}
            <div className="bg-white rounded-[24px] p-8 shadow-sm border border-slate-200/60 flex flex-col h-[280px]">
              <h2 className="text-[17px] font-bold text-slate-800 mb-auto">Accuracy</h2>
              <div className="flex justify-center items-center flex-col relative h-[140px] mb-2">
                {/* SVG Donut Chart */}
                <svg viewBox="0 0 36 36" className="w-32 h-32 transform -rotate-90">
                  <path
                    className="text-slate-100"
                    strokeWidth="4"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-[#FF9F1C]"
                    strokeWidth="4"
                    strokeDasharray={`${stats.accuracy}, 100`}
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-black text-slate-800">{Math.round(stats.accuracy)}%</span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">correct of attempted</span>
                </div>
              </div>
            </div>

            {/* Stats Table */}
            <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-200/60">
              <div className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0">
                <span className="text-sm font-medium text-slate-500">Attempted</span>
                <span className="text-sm font-bold text-slate-800">{stats.attempted} / {stats.totalQuestions}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0">
                <span className="text-sm font-medium text-slate-500">Avg time/Q</span>
                <span className="text-sm font-bold text-slate-800">{stats.avgTimePerQ}</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-slate-100 last:border-0">
                <span className="text-sm font-medium text-slate-500">Topper score</span>
                <span className="text-sm font-bold text-slate-800">{stats.topperScore} / {scoreSummary.totalMarks}</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-medium text-slate-500">Cutoff (est.)</span>
                <span className="text-sm font-bold text-slate-800">{stats.cutoff} / {scoreSummary.totalMarks}</span>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION 4: Time Spent Chart (Placeholder as per screenshot 2) */}
        <div className="bg-white rounded-[24px] p-8 shadow-sm border border-slate-200/60 h-[240px] flex flex-col">
          <h2 className="text-[17px] font-bold text-slate-800 mb-auto">Time spent per subject</h2>
          <div className="flex justify-between items-end h-[120px] px-4">
             {/* Dummy Bar chart representation */}
             {subjectAnalysis.map((sub, idx) => (
                <div key={idx} className="flex flex-col items-center gap-3">
                  {/* Invisible bar just to hold space, you would put actual heights here */}
                  <div className="w-10 bg-slate-100 rounded-t-sm h-[40px] opacity-0"></div>
                  <span className="text-[10px] text-slate-500">{sub.subject}</span>
                </div>
             ))}
          </div>
        </div>

        {/* SECTION 5: Incorrect Questions Review */}
        <div className="bg-white rounded-[24px] shadow-sm border border-slate-200/60 overflow-hidden">
          <div className="flex justify-between items-center p-6 border-b border-slate-100">
            <div>
              <h2 className="text-[17px] font-bold text-slate-800">Incorrect questions · review</h2>
              <p className="text-xs text-slate-400 mt-1">Tap any question to see explanation & source</p>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-[13px] font-semibold text-slate-600 hover:bg-slate-50">
              Filter by subject
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {incorrectReview.map((item) => (
              <div key={item.id} className="p-6 flex items-start gap-4 hover:bg-slate-50/50 transition-colors cursor-pointer group">
                <div className="mt-1">
                  <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center border border-rose-100">
                    <XCircle className="w-4 h-4 text-rose-500" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-700 leading-relaxed group-hover:text-[#FF9F1C] transition-colors">{item.text}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs">
                    <span className="text-slate-500">Your answer: <strong className="text-rose-500 font-bold ml-1">{item.userAnswer}</strong></span>
                    <span className="text-slate-500">Correct: <strong className="text-emerald-500 font-bold ml-1">{item.correctAnswer}</strong></span>
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-medium">{item.subject}</span>
                  </div>
                </div>
                <div>
                  <button className="text-[13px] font-bold text-slate-600 hover:text-[#FF9F1C] transition-colors whitespace-nowrap">
                    View solution
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}