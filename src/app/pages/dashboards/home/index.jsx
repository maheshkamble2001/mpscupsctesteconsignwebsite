

import React from "react";
import { Users, Download, Plus, FileText, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const MainDashboard = () => {
  // 1. Core Analytics Summary Cards
  const summaryCards = [
    {
      title: "Tests attempted",
      value: "47",
      icon: "text-slate-400",
      change: "+6 this week",
      isPositive: true,
    },
    {
      title: "Average score",
      value: "112/200",
      icon: Users,
      change: "+8 vs last",
      isPositive: true,
    },
    {
      title: "All-India rank",
      value: "1248",
      icon: FileText,
      change: "Top 4%",
      isPositive: true,
    },
    {
      title: "Accuracy",
      value: "67.8%",
      icon: ArrowUpRight,
      change: "+2.1%",
      isPositive: true,
    },
  ];

  // 2. Recent Mocks Data (Exact matching UI Data)
  const recentMocks = [
    {
      test: "Full Mock #46",
      subject: "GS Paper I",
      score: "118/200",
      accuracy: "71%",
      rank: "#892",
    },
    {
      test: "Polity Sprint #08",
      subject: "Polity",
      score: "42/50",
      accuracy: "84%",
      rank: "#142",
    },
    {
      test: "Modern History Test",
      subject: "History",
      score: "22/30",
      accuracy: "73%",
      rank: "#410",
    },
    {
      test: "Full Mock #45",
      subject: "GS Paper I",
      score: "104/200",
      accuracy: "62%",
      rank: "#1,580",
    },
  ];

  // 3. Framer Motion Animation Settings
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };

  const itemVariants = {
    hidden: { y: 10, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.3, ease: "easeOut" },
    },
  };

  return (
    <div className="min-h-screen bg-white">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="bg-slate-50/30 pb-12"
      >
        <div className="mx-auto max-w-[1600px] space-y-6 p-6 md:p-8">
          {/* ⭐ Top Header Section */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-end"
          >
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-slate-900">
                Operations overview
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button className="flex items-center gap-1.5 rounded-xl bg-[#F5A524] px-4 py-2 text-sm font-bold text-black shadow-sm transition-all hover:bg-[#e09621] [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0">
                Resume Mock
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14"></path>
                  <path d="m12 5 7 7-7 7"></path>
                </svg>
              </button>
            </div>
          </motion.div>

          {/* ⭐ 4 Columns Analytics Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4">
            {summaryCards.map((card, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="relative flex h-29 flex-col justify-between overflow-hidden rounded-[20px] border border-slate-200/60 bg-white p-5 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)]"
              >
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-[11px] font-bold tracking-widest text-slate-500 uppercase">
                    {card.title}
                  </p>
                  {typeof card.icon === "string" ? (
                    <span className="text-sm font-semibold text-slate-400">
                      $
                    </span>
                  ) : (
                    <card.icon size={16} className="text-slate-400" />
                  )}
                </div>
                <div>
                  <h3 className="mb-2 text-[28px] leading-none font-bold tracking-tight text-slate-900">
                    {card.value}
                  </h3>
                  <p className="text-[13px] font-bold text-emerald-600">
                    {card.change}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* ⭐ ROW 1: Performance Trajectory & Daily Streak (From Previous Code) */}
          <motion.div
            variants={itemVariants}
            className="mt-6 grid gap-6 lg:grid-cols-3"
          >
            {/* Performance trajectory (Col Span 2) */}
            <div className="bg-card shadow-soft rounded-2xl border p-6 lg:col-span-2">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold">
                    Performance trajectory
                  </h3>
                  <p className="text-muted-foreground text-xs">
                    Last 12 mocks · score out of 200
                  </p>
                </div>
                <select className="bg-background rounded-lg border px-3 py-1.5 text-xs focus:outline-none">
                  <option>12 mocks</option>
                  <option>30 days</option>
                  <option>All time</option>
                </select>
              </div>

              <div className="mt-6 h-64">
                <svg viewBox="0 0 600 220" className="h-full w-full">
                  <defs>
                    <linearGradient id="ga" x1="0" x2="0" y1="0" y2="1">
                      <stop
                        offset="0%"
                        stopColor="oklch(0.78 0.16 75)"
                        stopOpacity="0.4"
                      ></stop>
                      <stop
                        offset="100%"
                        stopColor="oklch(0.78 0.16 75)"
                        stopOpacity="0"
                      ></stop>
                    </linearGradient>
                  </defs>

                  {/* Grid Lines */}
                  <line
                    x1="40"
                    x2="590"
                    y1="40"
                    y2="40"
                    stroke="oklch(0.92 0.01 255)"
                    strokeDasharray="2 4"
                  ></line>
                  <line
                    x1="40"
                    x2="590"
                    y1="80"
                    y2="80"
                    stroke="oklch(0.92 0.01 255)"
                    strokeDasharray="2 4"
                  ></line>
                  <line
                    x1="40"
                    x2="590"
                    y1="120"
                    y2="120"
                    stroke="oklch(0.92 0.01 255)"
                    strokeDasharray="2 4"
                  ></line>
                  <line
                    x1="40"
                    x2="590"
                    y1="160"
                    y2="160"
                    stroke="oklch(0.92 0.01 255)"
                    strokeDasharray="2 4"
                  ></line>

                  {/* Chart Paths */}
                  <path
                    d="M40,170 L90,150 L140,160 L190,130 L240,140 L290,110 L340,120 L390,95 L440,100 L490,75 L540,85 L590,55 L590,200 L40,200 Z"
                    fill="url(#ga)"
                  ></path>
                  <path
                    d="M40,170 L90,150 L140,160 L190,130 L240,140 L290,110 L340,120 L390,95 L440,100 L490,75 L540,85 L590,55"
                    fill="none"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2.5"
                  ></path>

                  {/* Chart Data Points */}
                  <circle
                    cx="40"
                    cy="170"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="90"
                    cy="150"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="140"
                    cy="160"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="190"
                    cy="130"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="240"
                    cy="140"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="290"
                    cy="110"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="340"
                    cy="120"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="390"
                    cy="95"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="440"
                    cy="100"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="490"
                    cy="75"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="540"
                    cy="85"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                  <circle
                    cx="590"
                    cy="55"
                    r="4"
                    fill="oklch(0.22 0.08 265)"
                    stroke="oklch(0.78 0.16 75)"
                    strokeWidth="2"
                  ></circle>
                </svg>
              </div>
            </div>

            {/* Daily Streak (Col Span 1) */}
            <div className="text-primary-foreground shadow-elegant relative overflow-hidden rounded-2xl bg-[#050f2c] p-6">
              <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#F5A524]/20 blur-3xl"></div>

              <div className="relative">
                <div className="flex items-center gap-2 text-xs tracking-widest text-white uppercase">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="lucide lucide-flame h-4 w-4 text-[#F5A524]"
                    aria-hidden="true"
                  >
                    <path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4 "></path>
                  </svg>
                  Daily streak
                </div>

                <div className="font-display mt-4 text-6xl font-bold text-[#F5A524]">
                  24
                </div>
                <div className="mt-1 text-white">days in a row</div>

                {/* 7 columns grid for streak (28 days max -> 4 rows) */}
                <div className="mt-6 grid grid-cols-7 gap-1.5">
                  {Array.from({ length: 28 }).map((_, i) => (
                    <div
                      key={i}
                      className={`aspect-square rounded ${i < 24 ? "bg-[#F5A524]" : "bg-white/10"}`}
                    ></div>
                  ))}
                </div>

                <p className="mt-4 mb-4 text-xs text-white">
                  Solve today's quiz to keep the streak alive. ⏳ 6h 12m left.
                </p>
                <button className="w-full rounded bg-[#F5A524] px-1 py-1 text-sm font-bold text-black">
                  Today's Daily Quiz
                </button>
              </div>
            </div>
          </motion.div>

          {/* ⭐ ROW 2: NEW Weak Area Analysis & Upcoming */}
          <motion.div
            variants={itemVariants}
            className="mt-6 grid gap-6 lg:grid-cols-3"
          >
            {/* Weak area analysis (Col Span 2) */}
            <div className="bg-card shadow-soft rounded-2xl border p-6 lg:col-span-2">
              <h3 className="font-display text-foreground text-lg font-bold">
                Weak area analysis
              </h3>
              <p className="text-muted-foreground text-xs">
                Topics ranked by lowest accuracy
              </p>

              <div className="mt-5 space-y-4">
                {/* Economy */}
                <div>
                  <div className="text-foreground flex items-center justify-between text-sm">
                    <span>Economy · Banking & Monetary</span>
                    <span className="font-semibold">42%</span>
                  </div>
                  <div className="bg-muted mt-1.5 h-2 overflow-hidden rounded-full">
                    {/* bg-danger ko replace karke bg-[oklch(60%_0.22_25)] kar diya hai */}
                    <div
                      className="h-full bg-[oklch(60%_0.22_25)]"
                      style={{ width: "42%" }}
                    ></div>
                  </div>
                </div>
                {/* Geography */}
                <div>
                  <div className="text-foreground flex items-center justify-between text-sm">
                    <span>Geography · Climatology</span>
                    <span className="font-semibold">51%</span>
                  </div>
                  <div className="bg-muted mt-1.5 h-2 overflow-hidden rounded-full">
                    <div
                      className="bg-warning h-full"
                      style={{ width: "51%" }}
                    ></div>
                  </div>
                </div>
                {/* Polity */}
                <div>
                  <div className="text-foreground flex items-center justify-between text-sm">
                    <span>Polity · Constitutional Bodies</span>
                    <span className="font-semibold">58%</span>
                  </div>
                  <div className="bg-muted mt-1.5 h-2 overflow-hidden rounded-full">
                    <div
                      className="bg-warning h-full"
                      style={{ width: "58%" }}
                    ></div>
                  </div>
                </div>
                {/* Environment */}
                <div>
                  <div className="text-foreground flex items-center justify-between text-sm">
                    <span>Environment · Acts & Conventions</span>
                    <span className="font-semibold">64%</span>
                  </div>
                  <div className="bg-muted mt-1.5 h-2 overflow-hidden rounded-full">
                    <div
                      className="bg-gold h-full"
                      style={{ width: "64%" }}
                    ></div>
                  </div>
                </div>
                {/* History */}
                <div>
                  <div className="text-foreground flex items-center justify-between text-sm">
                    <span>History · Modern · Post-1857</span>
                    <span className="font-semibold">71%</span>
                  </div>
                  <div className="bg-muted mt-1.5 h-2 overflow-hidden rounded-full">
                    <div
                      className="bg-success h-full"
                      style={{ width: "71%" }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Upcoming (Col Span 1) */}
            <div className="bg-card shadow-soft rounded-2xl border p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-foreground text-lg font-bold">
                  Upcoming
                </h3>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-calendar text-muted-foreground h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M8 2v4"></path>
                  <path d="M16 2v4"></path>
                  <rect width="18" height="18" x="3" y="4" rx="2"></rect>
                  <path d="M3 10h18"></path>
                </svg>
              </div>

              <div className="mt-4 space-y-3">
                {/* Item 1 */}
                <div className="bg-background flex items-start gap-3 rounded-xl border p-3">
                  <div className="bg-gold/15 text-gold grid h-10 w-10 shrink-0 place-items-center rounded-lg">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-clock h-4 w-4"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M12 6v6l4 2"></path>
                    </svg>
                  </div>
                  <div className="text-foreground flex-1 leading-tight">
                    <div className="text-sm font-semibold">
                      All-India Full Mock #13
                    </div>
                    <div className="text-muted-foreground text-xs">
                      Sat · 9 AM
                    </div>
                  </div>
                  <span className="bg-danger/15 text-danger rounded-full px-2 py-0.5 text-[10px] font-semibold">
                    Live
                  </span>
                </div>

                {/* Item 2 */}
                <div className="bg-background flex items-start gap-3 rounded-xl border p-3">
                  <div className="bg-gold/15 text-gold grid h-10 w-10 shrink-0 place-items-center rounded-lg">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-clock h-4 w-4"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M12 6v6l4 2"></path>
                    </svg>
                  </div>
                  <div className="text-foreground flex-1 leading-tight">
                    <div className="text-sm font-semibold">
                      Polity Sprint Test
                    </div>
                    <div className="text-muted-foreground text-xs">
                      Mon · 6 PM
                    </div>
                  </div>
                  <span className="bg-success/15 text-success rounded-full px-2 py-0.5 text-[10px] font-semibold">
                    Free
                  </span>
                </div>

                {/* Item 3 */}
                <div className="bg-background flex items-start gap-3 rounded-xl border p-3">
                  <div className="bg-gold/15 text-gold grid h-10 w-10 shrink-0 place-items-center rounded-lg">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="lucide lucide-clock h-4 w-4"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M12 6v6l4 2"></path>
                    </svg>
                  </div>
                  <div className="text-foreground flex-1 leading-tight">
                    <div className="text-sm font-semibold">
                      Economy Crash Mock
                    </div>
                    <div className="text-muted-foreground text-xs">
                      Wed · 10 AM
                    </div>
                  </div>
                  <span className="bg-primary/15 text-primary rounded-full px-2 py-0.5 text-[10px] font-semibold">
                    Pro
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default MainDashboard;
