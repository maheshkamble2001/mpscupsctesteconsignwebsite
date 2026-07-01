  // import React, { useEffect, useState, useCallback, useMemo } from "react";
  // import { Link, useLocation } from "react-router-dom";
  // import {
  //   FileText,
  //   Clock,
  //   Award,
  //   PlayCircle,
  //   Globe,
  //   AlertCircle,
  //   Search,
  //   SlidersHorizontal,
  //   ChevronDown,
  // } from "lucide-react";
  // import { getMockTestList } from "api/allApis/exam";

  // const DIFFICULTY_CONFIG = {
  //   easy: {
  //     label: "Easy",
  //     dotClass: "bg-emerald-400",
  //     textClass: "text-emerald-600 bg-emerald-50",
  //   },
  //   medium: {
  //     label: "Medium",
  //     dotClass: "bg-amber-400",
  //     textClass: "text-amber-600 bg-amber-50",
  //   },
  //   hard: {
  //     label: "Hard",
  //     dotClass: "bg-red-400",
  //     textClass: "text-red-600 bg-red-50",
  //   },
  // };

  // const TYPE_CONFIG = {
  //   live: "bg-emerald-100 text-emerald-700",
  //   practice: "bg-amber-100 text-amber-700",
  // };

  // function getTypePillClass(type = "") {
  //   return TYPE_CONFIG[type.toLowerCase()] || "bg-[#FFF8E6] text-[#f5a524]";
  // }

  // function getDifficultyConfig(level = "") {
  //   return DIFFICULTY_CONFIG[level.toLowerCase()] || null;
  // }

  // function StatCell({ icon: Icon, label, value, bordered }) {
  //   return (
  //     <div
  //       className={`flex flex-col items-center justify-center px-2 py-2.5 text-center ${bordered ? "border-x border-slate-100" : ""}`}
  //     >
  //       <Icon className="mb-1 h-3.5 w-3.5 text-slate-400" />
  //       <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">
  //         {label}
  //       </span>
  //       <span className="mt-0.5 text-sm font-bold text-slate-800">{value}</span>
  //     </div>
  //   );
  // }

  // function TestCard({ test, examIdFromState }) {
  //   const testId = test.TestId;
  //   const title = test.TestName || "Unnamed Test";
  //   const type = test.TestType || "Test";
  //   const desc = test.Description || "";
  //   const qCount = test.noOfQuestions || 0;
  //   const duration = test.Duration || 0;
  //   const posMarks = test.marksPerQuestion || 0;
  //   const negMarks = test.negativeMarks || 0;
  //   const totalMarks = qCount * posMarks;

  //   const customTags = test.Tags
  //     ? test.Tags.split(",")
  //         .map((t) => t.trim())
  //         .filter(Boolean)
  //     : [];
  //   const languages = test.languages
  //     ? test.languages
  //         .split(",")
  //         .map((l) => l.trim())
  //         .filter(Boolean)
  //     : ["English"];

  //   const startLinkExamId = examIdFromState || test.ExamId || "";
  //   const diffConfig = getDifficultyConfig(test.Difficulty || "");

  //   return (
  //     <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg">
  //       <div className="flex items-center justify-between px-5 pt-4 pb-0">
  //         <span
  //           className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ${getTypePillClass(type)}`}
  //         >
  //           {type}
  //         </span>
  //         {diffConfig && (
  //           <span
  //             className={`flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${diffConfig.textClass}`}
  //           >
  //             <span
  //               className={`h-1.5 w-1.5 rounded-full ${diffConfig.dotClass}`}
  //             />
  //             {diffConfig.label}
  //           </span>
  //         )}
  //       </div>

  //       {/* ── Card body ── */}
  //       <div className="flex flex-grow flex-col border-b border-slate-100 p-5 pt-3">
  //         {/* Tags */}
  //         {customTags.length > 0 && (
  //           <div className="mb-2.5 flex flex-wrap gap-1.5">
  //             {customTags.map((tag, i) => (
  //               <span
  //                 key={i}
  //                 className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase"
  //               >
  //                 {tag}
  //               </span>
  //             ))}
  //           </div>
  //         )}

  //         {/* Title */}
  //         <h3 className="mb-1.5 line-clamp-2 text-base leading-snug font-bold text-slate-900 transition-colors group-hover:text-[#f5a524]">
  //           {title}
  //         </h3>

  //         {/* Description */}
  //         {desc && (
  //           <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-slate-500">
  //             {desc}
  //           </p>
  //         )}

  //         {/* Languages */}
  //         <div className="mt-auto flex items-center gap-1.5 text-xs font-medium text-slate-500">
  //           <Globe className="h-3.5 w-3.5 shrink-0 text-[#f5a524]" />
  //           <span>{languages.join(" · ")}</span>
  //         </div>
  //       </div>

  //       {/* ── Card footer ── */}
  //       <div className="flex flex-col gap-4 bg-slate-50/60 p-5 pt-4">
  //         {/* Stats grid */}
  //         <div className="grid grid-cols-3 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
  //           <StatCell icon={FileText} label="Questions" value={qCount} />
  //           <StatCell
  //             icon={Award}
  //             label="Max Marks"
  //             value={totalMarks}
  //             bordered
  //           />
  //           <StatCell icon={Clock} label="Minutes" value={duration} />
  //         </div>

  //         {/* Marks indicators */}
  //         <div className="flex items-center justify-between px-1">
  //           <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
  //             +{posMarks} correct
  //           </span>
  //           {negMarks > 0 ? (
  //             <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-500">
  //               −{negMarks} incorrect
  //             </span>
  //           ) : (
  //             <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-400">
  //               No penalty
  //             </span>
  //           )}
  //         </div>

  //         {/* CTA */}
  //         <Link
  //           to={`/exam/take?testId=${testId}&examId=${startLinkExamId}`}
  //           className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5A524] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#F09210] hover:shadow-orange-300/50 active:scale-[0.98]"
  //         >
  //           <PlayCircle className="h-4 w-4" />
  //           Start test
  //         </Link>
  //       </div>
  //     </div>
  //   );
  // }

  // //  Filter Tab
  // function FilterTab({ label, active, onClick }) {
  //   return (
  //     <button
  //       onClick={onClick}
  //       className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all focus:ring-2 focus:ring-[#f5a524] focus:outline-none ${
  //         active
  //           ? "border-[#f5a524] bg-[#f5a524] text-white shadow-sm"
  //           : "border-slate-200 bg-white text-slate-500 hover:border-[#f5a524] hover:text-[#f5a524]"
  //       }`}
  //     >
  //       {label}
  //     </button>
  //   );
  // }

  // //  Loading Skeleton
  // function SkeletonCard() {
  //   return (
  //     <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white">
  //       <div className="p-5">
  //         <div className="mb-3 flex justify-between">
  //           <div className="h-5 w-16 rounded-full bg-slate-100" />
  //           <div className="h-5 w-14 rounded-full bg-slate-100" />
  //         </div>
  //         <div className="mb-2 h-4 w-3/4 rounded bg-slate-100" />
  //         <div className="mb-4 h-4 w-1/2 rounded bg-slate-100" />
  //         <div className="mb-1.5 h-3 w-full rounded bg-slate-100" />
  //         <div className="h-3 w-4/5 rounded bg-slate-100" />
  //       </div>
  //       <div className="flex flex-col gap-3 bg-slate-50 p-5 pt-4">
  //         <div className="h-16 rounded-xl bg-slate-100" />
  //         <div className="h-10 rounded-xl bg-slate-100" />
  //       </div>
  //     </div>
  //   );
  // }

  // // ─── Main Component
  // export default function MockTestList() {
  //   const location = useLocation();
  //   const examIdFromState = location.state?.ExamId;

  //   const [testList, setTestList] = useState([]);
  //   const [loading, setLoading] = useState(true);
  //   const [errorLog, setErrorLog] = useState(null);

  //   // Filter / search / sort state
  //   const [search, setSearch] = useState("");
  //   const [typeFilter, setTypeFilter] = useState("all");
  //   const [sortBy, setSortBy] = useState("default");

  //   // ── Fetch
  //   const fetchExams = useCallback(async () => {
  //     setLoading(true);
  //     setErrorLog(null);
  //     try {
  //       const payload = examIdFromState ? { ExamId: examIdFromState } : {};
  //       const res = await getMockTestList(payload);

  //       if (res?.code === 200) {
  //         const safeData = Array.isArray(res?.data?.tests) ? res.data.tests : [];
  //         setTestList(safeData);
  //       } else {
  //         setErrorLog(res?.message || "Failed to load tests.");
  //       }
  //     } catch (err) {
  //       console.error("API Error in MockTestList:", err);
  //       setErrorLog(err.message || "Something went wrong while fetching tests.");
  //     } finally {
  //       setLoading(false);
  //     }
  //   }, [examIdFromState]);

  //   useEffect(() => {
  //     fetchExams();
  //   }, [fetchExams]);

  //   // ── Unique types for filter tabs
  //   const uniqueTypes = useMemo(() => {
  //     const types = [...new Set(testList.map((t) => t.TestType).filter(Boolean))];
  //     return types;
  //   }, [testList]);

  //   // ── Filtered + sorted list
  //   const displayList = useMemo(() => {
  //     let data = [...testList];

  //     if (typeFilter !== "all") {
  //       data = data.filter(
  //         (t) => (t.TestType || "").toLowerCase() === typeFilter.toLowerCase(),
  //       );
  //     }

  //     if (search.trim()) {
  //       const q = search.trim().toLowerCase();
  //       data = data.filter(
  //         (t) =>
  //           (t.TestName || "").toLowerCase().includes(q) ||
  //           (t.Tags || "").toLowerCase().includes(q) ||
  //           (t.Description || "").toLowerCase().includes(q),
  //       );
  //     }

  //     if (sortBy === "ques")
  //       data.sort((a, b) => (b.noOfQuestions || 0) - (a.noOfQuestions || 0));
  //     if (sortBy === "dur")
  //       data.sort((a, b) => (b.Duration || 0) - (a.Duration || 0));
  //     if (sortBy === "marks")
  //       data.sort(
  //         (a, b) =>
  //           (b.noOfQuestions || 0) * (b.marksPerQuestion || 0) -
  //           (a.noOfQuestions || 0) * (a.marksPerQuestion || 0),
  //       );

  //     return data;
  //   }, [testList, typeFilter, search, sortBy]);

  //   // ── Render
  //   return (
  //     <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800">
  //       <div className="mx-auto max-w-[1200px] space-y-8 px-6 py-8 lg:px-10 lg:py-12">
  //         {/* ── Page Header ── */}
  //         <div className="space-y-5 border-b border-slate-200 pb-7">
  //           <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
  //             <div>
  //               <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
  //                 My mock tests
  //               </h1>
  //             </div>

  //             {!loading && !errorLog && (
  //               <div className="flex items-center gap-2 self-start rounded-xl border border-[#f5a524]/20 bg-[#FFF8E6] px-4 py-2 text-sm font-bold text-[#f5a524] md:self-auto">
  //                 <span className="h-2 w-2 rounded-full bg-[#f5a524]" />
  //                 {displayList.length} of {testList.length} test
  //                 {testList.length !== 1 ? "s" : ""}
  //               </div>
  //             )}
  //           </div>

  //           {/* ── Controls: Search + Filter + Sort ── */}
  //           {!loading && !errorLog && testList.length > 0 && (
  //             <div className="flex flex-wrap items-center gap-3">
  //               {/* Search */}
  //               <div className="relative min-w-[200px] flex-1">
  //                 <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
  //                 <input
  //                   type="text"
  //                   placeholder="Search by name or tag…"
  //                   value={search}
  //                   onChange={(e) => setSearch(e.target.value)}
  //                   className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-4 pl-9 text-sm placeholder-slate-400 transition focus:border-transparent focus:ring-2 focus:ring-[#f5a524] focus:outline-none"
  //                 />
  //               </div>

  //               {/* Type filter tabs */}
  //               <div className="flex flex-wrap items-center gap-2">
  //                 <FilterTab
  //                   label="All"
  //                   active={typeFilter === "all"}
  //                   onClick={() => setTypeFilter("all")}
  //                 />
  //                 {uniqueTypes.map((type) => (
  //                   <FilterTab
  //                     key={type}
  //                     label={type}
  //                     active={typeFilter === type}
  //                     onClick={() => setTypeFilter(type)}
  //                   />
  //                 ))}
  //               </div>

  //               {/* Sort */}
  //               <div className="relative">
  //                 <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
  //                 <select
  //                   value={sortBy}
  //                   onChange={(e) => setSortBy(e.target.value)}
  //                   className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2 pr-8 pl-8 text-sm text-slate-600 transition focus:border-transparent focus:ring-2 focus:ring-[#f5a524] focus:outline-none"
  //                 >
  //                   <option value="default">Sort: Default</option>
  //                   <option value="ques">Most Questions</option>
  //                   <option value="dur">Longest Duration</option>
  //                   <option value="marks">Highest Marks</option>
  //                 </select>
  //                 <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
  //               </div>
  //             </div>
  //           )}
  //         </div>

  //         {/* ── States ── */}

  //         {/* Loading skeletons */}
  //         {loading ? (
  //           <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
  //             {[1, 2, 3].map((i) => (
  //               <SkeletonCard key={i} />
  //             ))}
  //           </div>
  //         ) : errorLog ? (
  //           /* Error */
  //           <div className="flex min-h-[300px] items-center justify-center">
  //             <div className="flex max-w-md items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-6 font-semibold text-red-600 shadow-sm">
  //               <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
  //               <div>
  //                 <p className="mb-1 font-bold">Something went wrong</p>
  //                 <p className="text-sm font-normal text-red-500">{errorLog}</p>
  //                 <button
  //                   onClick={fetchExams}
  //                   className="mt-3 text-sm font-bold text-red-600 underline underline-offset-2 transition hover:text-red-800"
  //                 >
  //                   Try again
  //                 </button>
  //               </div>
  //             </div>
  //           </div>
  //         ) : testList.length === 0 ? (
  //           /* No tests at all */
  //           <div className="flex min-h-[300px] items-center justify-center">
  //             <div className="flex max-w-xs flex-col items-center rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
  //               <div className="mb-4 rounded-full bg-slate-50 p-4">
  //                 <FileText className="h-9 w-9 text-slate-300" />
  //               </div>
  //               <h3 className="text-base font-bold text-slate-700">
  //                 No tests available
  //               </h3>
  //               <p className="mt-1 text-sm text-slate-400">
  //                 Check back later for new mock tests.
  //               </p>
  //             </div>
  //           </div>
  //         ) : displayList.length === 0 ? (
  //           /* Search/filter returned nothing */
  //           <div className="flex min-h-[260px] items-center justify-center">
  //             <div className="flex max-w-xs flex-col items-center rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
  //               <div className="mb-4 rounded-full bg-slate-50 p-4">
  //                 <Search className="h-8 w-8 text-slate-300" />
  //               </div>
  //               <h3 className="text-base font-bold text-slate-700">
  //                 No matches found
  //               </h3>
  //               <p className="mt-1 text-sm text-slate-400">
  //                 Try a different keyword or clear the filters.
  //               </p>
  //               <button
  //                 onClick={() => {
  //                   setSearch("");
  //                   setTypeFilter("all");
  //                   setSortBy("default");
  //                 }}
  //                 className="mt-4 text-sm font-bold text-[#f5a524] underline underline-offset-2 transition hover:text-[#d48d00]"
  //               >
  //                 Clear all filters
  //               </button>
  //             </div>
  //           </div>
  //         ) : (
  //           /* Card Grid */
  //           <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:gap-8">
  //             {displayList.map((test) => (
  //               <TestCard
  //                 key={test.TestId}
  //                 test={test}
  //                 examIdFromState={examIdFromState}
  //               />
  //             ))}
  //           </div>
  //         )}
  //       </div>
  //     </div>
  //   );
  // }

  import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FileText,
  Clock,
  Award,
  PlayCircle,
  Globe,
  AlertCircle,
  Search,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";
import { getMockTestList } from "api/allApis/exam";
import { PaginationSection } from "components/shared/table/PaginationSection"; // Pagination Component Imported

const DIFFICULTY_CONFIG = {
  easy: {
    label: "Easy",
    dotClass: "bg-emerald-400",
    textClass: "text-emerald-600 bg-emerald-50",
  },
  medium: {
    label: "Medium",
    dotClass: "bg-amber-400",
    textClass: "text-amber-600 bg-amber-50",
  },
  hard: {
    label: "Hard",
    dotClass: "bg-red-400",
    textClass: "text-red-600 bg-red-50",
  },
};

const TYPE_CONFIG = {
  live: "bg-emerald-100 text-emerald-700",
  practice: "bg-amber-100 text-amber-700",
};

function getTypePillClass(type = "") {
  return TYPE_CONFIG[type.toLowerCase()] || "bg-[#FFF8E6] text-[#f5a524]";
}

function getDifficultyConfig(level = "") {
  return DIFFICULTY_CONFIG[level.toLowerCase()] || null;
}

function StatCell({ icon: Icon, label, value, bordered }) {
  return (
    <div
      className={`flex flex-col items-center justify-center px-2 py-2.5 text-center ${bordered ? "border-x border-slate-100" : ""}`}
    >
      <Icon className="mb-1 h-3.5 w-3.5 text-slate-400" />
      <span className="text-[9px] font-bold tracking-wider text-slate-400 uppercase">
        {label}
      </span>
      <span className="mt-0.5 text-sm font-bold text-slate-800">{value}</span>
    </div>
  );
}

function TestCard({ test, examIdFromState }) {
  const testId = test.TestId;
  const title = test.TestName || "Unnamed Test";
  const type = test.TestType || "Test";
  const desc = test.Description || "";
  const qCount = test.noOfQuestions || 0;
  const duration = test.Duration || 0;
  const posMarks = test.marksPerQuestion || 0;
  const negMarks = test.negativeMarks || 0;
  const totalMarks = qCount * posMarks;

  const customTags = test.Tags
    ? test.Tags.split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];
  const languages = test.languages
    ? test.languages
        .split(",")
        .map((l) => l.trim())
        .filter(Boolean)
    : ["English"];

  const startLinkExamId = examIdFromState || test.ExamId || "";
  const diffConfig = getDifficultyConfig(test.Difficulty || "");

  return (
    <div className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-lg">
      <div className="flex items-center justify-between px-5 pt-4 pb-0">
        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ${getTypePillClass(type)}`}
        >
          {type}
        </span>
        {diffConfig && (
          <span
            className={`flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[10px] font-semibold ${diffConfig.textClass}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${diffConfig.dotClass}`}
            />
            {diffConfig.label}
          </span>
        )}
      </div>

      {/* ── Card body ── */}
      <div className="flex flex-grow flex-col border-b border-slate-100 p-5 pt-3">
        {/* Tags */}
        {customTags.length > 0 && (
          <div className="mb-2.5 flex flex-wrap gap-1.5">
            {customTags.map((tag, i) => (
              <span
                key={i}
                className="rounded bg-slate-100 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-slate-500 uppercase"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Title */}
        <h3 className="mb-1.5 line-clamp-2 text-base leading-snug font-bold text-slate-900 transition-colors group-hover:text-[#f5a524]">
          {title}
        </h3>

        {/* Description */}
        {desc && (
          <p className="mb-3 line-clamp-2 text-sm leading-relaxed text-slate-500">
            {desc}
          </p>
        )}

        {/* Languages */}
        <div className="mt-auto flex items-center gap-1.5 text-xs font-medium text-slate-500">
          <Globe className="h-3.5 w-3.5 shrink-0 text-[#f5a524]" />
          <span>{languages.join(" · ")}</span>
        </div>
      </div>

      {/* ── Card footer ── */}
      <div className="flex flex-col gap-4 bg-slate-50/60 p-5 pt-4">
        {/* Stats grid */}
        <div className="grid grid-cols-3 overflow-hidden rounded-xl border border-slate-100 bg-white shadow-sm">
          <StatCell icon={FileText} label="Questions" value={qCount} />
          <StatCell
            icon={Award}
            label="Max Marks"
            value={totalMarks}
            bordered
          />
          <StatCell icon={Clock} label="Minutes" value={duration} />
        </div>

        {/* Marks indicators */}
        <div className="flex items-center justify-between px-1">
          <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
            +{posMarks} correct
          </span>
          {negMarks > 0 ? (
            <span className="rounded-lg bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-500">
              −{negMarks} incorrect
            </span>
          ) : (
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-400">
              No penalty
            </span>
          )}
        </div>

        {/* CTA */}
        <Link
          to={`/exam/take?testId=${testId}&examId=${startLinkExamId}`}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F5A524] px-6 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#F09210] hover:shadow-orange-300/50 active:scale-[0.98]"
        >
          <PlayCircle className="h-4 w-4" />
          Start test
        </Link>
      </div>
    </div>
  );
}

//  Filter Tab
function FilterTab({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all focus:ring-2 focus:ring-[#f5a524] focus:outline-none ${
        active
          ? "border-[#f5a524] bg-[#f5a524] text-white shadow-sm"
          : "border-slate-200 bg-white text-slate-500 hover:border-[#f5a524] hover:text-[#f5a524]"
      }`}
    >
      {label}
    </button>
  );
}

//  Loading Skeleton
function SkeletonCard() {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl border border-slate-200 bg-white">
      <div className="p-5">
        <div className="mb-3 flex justify-between">
          <div className="h-5 w-16 rounded-full bg-slate-100" />
          <div className="h-5 w-14 rounded-full bg-slate-100" />
        </div>
        <div className="mb-2 h-4 w-3/4 rounded bg-slate-100" />
        <div className="mb-4 h-4 w-1/2 rounded bg-slate-100" />
        <div className="mb-1.5 h-3 w-full rounded bg-slate-100" />
        <div className="h-3 w-4/5 rounded bg-slate-100" />
      </div>
      <div className="flex flex-col gap-3 bg-slate-50 p-5 pt-4">
        <div className="h-16 rounded-xl bg-slate-100" />
        <div className="h-10 rounded-xl bg-slate-100" />
      </div>
    </div>
  );
}

// ─── Main Component
export default function MockTestList() {
  const location = useLocation();
  const examIdFromState = location.state?.ExamId;

  const [testList, setTestList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorLog, setErrorLog] = useState(null);

  // Pagination states
  const [total, setTotal] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const [limit, setLimit] = useState(10);

  // Filter / search / sort state
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  // ── Fetch (Updated With Pagination & Search Query)
  const fetchExams = useCallback(
    async (page = activePage, pageSize = limit, searchQuery = search) => {
      setLoading(true);
      setErrorLog(null);
      try {
        // Backend API payloads ke andar search aur pagination fields add kar diye
        const payload = examIdFromState ? { ExamId: examIdFromState } : {};
        payload.search = searchQuery;
        payload.page = page;
        payload.limit = pageSize;

        const res = await getMockTestList(payload);

        if (res?.code === 200) {
          const safeData = Array.isArray(res?.data?.tests) ? res.data.tests : [];
          setTestList(safeData);

          // Extract total records for pagination info
          const totalCount = res.data?.pagination?.totalRecords || res.data?.total || safeData.length || 0;
          setTotal(totalCount);
        } else {
          setTestList([]);
          setTotal(0);
          setErrorLog(res?.message || "Failed to load tests.");
        }
      } catch (err) {
        console.error("API Error in MockTestList:", err);
        setTestList([]);
        setTotal(0);
        setErrorLog(err.message || "Something went wrong while fetching tests.");
      } finally {
        setLoading(false);
      }
    },
    [examIdFromState, activePage, limit, search]
  );

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  // Handle Page and Limit changes
  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setActivePage(1); // Reset back to first page when limit changes
  };

  const handlePageChange = (newPage) => {
    setActivePage(newPage);
  };

  // ── Unique types for filter tabs
  const uniqueTypes = useMemo(() => {
    const types = [...new Set(testList.map((t) => t.TestType).filter(Boolean))];
    return types;
  }, [testList]);

  // ── Filtered + sorted list
  const displayList = useMemo(() => {
    let data = [...testList];

    if (typeFilter !== "all") {
      data = data.filter(
        (t) => (t.TestType || "").toLowerCase() === typeFilter.toLowerCase(),
      );
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      data = data.filter(
        (t) =>
          (t.TestName || "").toLowerCase().includes(q) ||
          (t.Tags || "").toLowerCase().includes(q) ||
          (t.Description || "").toLowerCase().includes(q),
      );
    }

    if (sortBy === "ques")
      data.sort((a, b) => (b.noOfQuestions || 0) - (a.noOfQuestions || 0));
    if (sortBy === "dur")
      data.sort((a, b) => (b.Duration || 0) - (a.Duration || 0));
    if (sortBy === "marks")
      data.sort(
        (a, b) =>
          (b.noOfQuestions || 0) * (b.marksPerQuestion || 0) -
          (a.noOfQuestions || 0) * (a.marksPerQuestion || 0),
      );

    return data;
  }, [testList, typeFilter, search, sortBy]);

  // ── Render
  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800">
      <div className="mx-auto max-w-[1200px] space-y-8 px-6 py-8 lg:px-10 lg:py-12">
        {/* ── Page Header ── */}
        <div className="space-y-5 border-b border-slate-200 pb-7">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                My mock tests
              </h1>
            </div>

            {!loading && !errorLog && (
              <div className="flex items-center gap-2 self-start rounded-xl border border-[#f5a524]/20 bg-[#FFF8E6] px-4 py-2 text-sm font-bold text-[#f5a524] md:self-auto">
                <span className="h-2 w-2 rounded-full bg-[#f5a524]" />
                {displayList.length} of {total} test
                {total !== 1 ? "s" : ""}
              </div>
            )}
          </div>

          {/* ── Controls: Search + Filter + Sort ── */}
          {!loading && !errorLog && testList.length > 0 && (
            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative min-w-[200px] flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name or tag…"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setActivePage(1); // Reset page on search
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-4 pl-9 text-sm placeholder-slate-400 transition focus:border-transparent focus:ring-2 focus:ring-[#f5a524] focus:outline-none"
                />
              </div>

              {/* Type filter tabs */}
              <div className="flex flex-wrap items-center gap-2">
                <FilterTab
                  label="All"
                  active={typeFilter === "all"}
                  onClick={() => { setTypeFilter("all"); setActivePage(1); }}
                />
                {uniqueTypes.map((type) => (
                  <FilterTab
                    key={type}
                    label={type}
                    active={typeFilter === type}
                    onClick={() => { setTypeFilter(type); setActivePage(1); }}
                  />
                ))}
              </div>

              {/* Sort */}
              <div className="relative">
                <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2 pr-8 pl-8 text-sm text-slate-600 transition focus:border-transparent focus:ring-2 focus:ring-[#f5a524] focus:outline-none"
                >
                  <option value="default">Sort: Default</option>
                  <option value="ques">Most Questions</option>
                  <option value="dur">Longest Duration</option>
                  <option value="marks">Highest Marks</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-2.5 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          )}
        </div>

        {/* ── States ── */}

        {/* Loading skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : errorLog ? (
          /* Error */
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="flex max-w-md items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-6 font-semibold text-red-600 shadow-sm">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <div>
                <p className="mb-1 font-bold">Something went wrong</p>
                <p className="text-sm font-normal text-red-500">{errorLog}</p>
                <button
                  onClick={fetchExams}
                  className="mt-3 text-sm font-bold text-red-600 underline underline-offset-2 transition hover:text-red-800"
                >
                  Try again
                </button>
              </div>
            </div>
          </div>
        ) : testList.length === 0 ? (
          /* No tests at all */
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="flex max-w-xs flex-col items-center rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
              <div className="mb-4 rounded-full bg-slate-50 p-4">
                <FileText className="h-9 w-9 text-slate-300" />
              </div>
              <h3 className="text-base font-bold text-slate-700">
                No tests available
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Check back later for new mock tests.
              </p>
            </div>
          </div>
        ) : displayList.length === 0 ? (
          /* Search/filter returned nothing */
          <div className="flex min-h-[260px] items-center justify-center">
            <div className="flex max-w-xs flex-col items-center rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <div className="mb-4 rounded-full bg-slate-50 p-4">
                <Search className="h-8 w-8 text-slate-300" />
              </div>
              <h3 className="text-base font-bold text-slate-700">
                No matches found
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Try a different keyword or clear the filters.
              </p>
              <button
                onClick={() => {
                  setSearch("");
                  setTypeFilter("all");
                  setSortBy("default");
                  setActivePage(1);
                }}
                className="mt-4 text-sm font-bold text-[#f5a524] underline underline-offset-2 transition hover:text-[#d48d00]"
              >
                Clear all filters
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {/* Card Grid */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:gap-8">
              {displayList.map((test) => (
                <TestCard
                  key={test.TestId}
                  test={test}
                  examIdFromState={examIdFromState}
                />
              ))}
            </div>

            {/* Pagination Controls Component */}
            {testList.length > 0 && (
              <div className="mt-2 rounded-[20px] bg-white p-4 shadow-sm border border-slate-200">
                <PaginationSection
                  table={{ getState: () => ({ pagination: {} }) }} // Dummy table object pass kiya hai crash rokne ke liye
                  totalCount={total}
                  limit={limit}
                  activePage={activePage}
                  setLimit={handleLimitChange}
                  setActivePage={handlePageChange}
                />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
