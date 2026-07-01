// import React, { useEffect, useState, useCallback, useMemo } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   FileText,
//   Clock,
//   Award,
//   PlayCircle,
//   ArrowLeft,
//   Search,
//   SlidersHorizontal,
//   ChevronDown,
// } from "lucide-react";
// import { getExamList } from "api/allApis/exam";

// //  Filter Tab
// function FilterTab({ label, active, onClick }) {
//   return (
//     <button
//       onClick={onClick}
//       className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all focus:ring-2 focus:ring-[#FF9F1C] focus:outline-none ${
//         active
//           ? "border-[#FF9F1C] bg-[#FF9F1C] text-white shadow-sm"
//           : "border-slate-200 bg-white text-slate-500 hover:border-[#FF9F1C] hover:text-[#FF9F1C]"
//       }`}
//     >
//       {label}
//     </button>
//   );
// }

// export default function ExamList() {
//   const navigate = useNavigate();
//   const [testList, setTestList] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [errorLog, setErrorLog] = useState(null);

//   // Filter / search / sort state
//   const [search, setSearch] = useState("");
//   const [stageFilter, setStageFilter] = useState("all");
//   const [sortBy, setSortBy] = useState("default");

//   const fetchExams = useCallback(async () => {
//     setLoading(true);
//     setErrorLog(null);
//     try {
//       const res = await getExamList({});
//       if (res?.code === 200) {
//         let safeData = [];
//         if (Array.isArray(res?.data?.exam)) safeData = res.data.exam;
//         else if (Array.isArray(res?.data)) safeData = res.data;
//         setTestList(safeData);
//       } else {
//         setErrorLog("API did not return 200 OK");
//       }
//     } catch (err) {
//       console.error("API Error in ExamList:", err);
//       setErrorLog(err.message || "Unknown error");
//     } finally {
//       setLoading(false);
//     }
//   }, []);

//   useEffect(() => {
//     fetchExams();
//   }, [fetchExams]);

//   // ── Unique stages for filter tabs ──
//   const uniqueStages = useMemo(() => {
//     return [...new Set(testList.map((t) => t.Stage).filter(Boolean))];
//   }, [testList]);

//   // ── Filtered + sorted list ──
//   const displayList = useMemo(() => {
//     let data = [...testList];

//     if (stageFilter !== "all") {
//       data = data.filter(
//         (t) => (t.Stage || "").toLowerCase() === stageFilter.toLowerCase(),
//       );
//     }

//     if (search.trim()) {
//       const q = search.trim().toLowerCase();
//       data = data.filter((t) =>
//         [t.TestName, t.ExamName, t.Stage, t.ExamMedium, t.TestType]
//           .filter(Boolean)
//           .some((field) => field.toLowerCase().includes(q)),
//       );
//     }

//     if (sortBy === "ques")
//       data.sort(
//         (a, b) =>
//           (b.noOfQuestions || b.TotalQuestions || 0) -
//           (a.noOfQuestions || a.TotalQuestions || 0),
//       );
//     if (sortBy === "dur")
//       data.sort((a, b) => (b.Duration || 0) - (a.Duration || 0));
//     if (sortBy === "marks")
//       data.sort(
//         (a, b) =>
//           ((b.noOfQuestions || 0) * (b.marksPerQuestion || 0) ||
//             b.TotalMarks ||
//             0) -
//           ((a.noOfQuestions || 0) * (a.marksPerQuestion || 0) ||
//             a.TotalMarks ||
//             0),
//       );

//     return data;
//   }, [testList, stageFilter, search, sortBy]);

//   return (
//     <div className="min-h-screen bg-[#F3F6F9] p-6 font-sans text-slate-800 lg:p-10">
//       <div className="mx-auto max-w-[1300px] space-y-8">
//         {/* Header */}
//         <div className="space-y-5 border-b border-slate-200 pb-7">
//           <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
//             <div>
//               {/* Back Button */}
//               <button
//                 onClick={() => navigate(-1)}
//                 className="mb-3 flex items-center gap-1.5 text-sm font-bold text-slate-500 transition-colors hover:text-[#FF9F1C]"
//               >
//                 <ArrowLeft className="h-4 w-4" />
//                 Back
//               </button>

//               <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
//                 Available Exam Tests
//               </h1>
//             </div>

//             {!loading && !errorLog && testList.length > 0 && (
//               <div className="flex items-center gap-2 self-start rounded-xl border border-[#FF9F1C]/20 bg-[#FFF8E6] px-4 py-2 text-sm font-bold text-[#FF9F1C] md:self-auto">
//                 <span className="h-2 w-2 rounded-full bg-[#FF9F1C]" />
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
//                   placeholder="Search by name or stage…"
//                   value={search}
//                   onChange={(e) => setSearch(e.target.value)}
//                   className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-4 pl-9 text-sm placeholder-slate-400 transition focus:border-transparent focus:ring-2 focus:ring-[#FF9F1C] focus:outline-none"
//                 />
//               </div>

//               {/* Stage filter tabs */}
//               <div className="flex flex-wrap items-center gap-2">
//                 <FilterTab
//                   label="All"
//                   active={stageFilter === "all"}
//                   onClick={() => setStageFilter("all")}
//                 />
//                 {uniqueStages.map((stage) => (
//                   <FilterTab
//                     key={stage}
//                     label={stage}
//                     active={stageFilter === stage}
//                     onClick={() => setStageFilter(stage)}
//                   />
//                 ))}
//               </div>

//               {/* Sort */}
//               <div className="relative">
//                 <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
//                 <select
//                   value={sortBy}
//                   onChange={(e) => setSortBy(e.target.value)}
//                   className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2 pr-8 pl-8 text-sm text-slate-600 transition focus:border-transparent focus:ring-2 focus:ring-[#FF9F1C] focus:outline-none"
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

//         {/* State Handlers */}
//         {loading ? (
//           <div className="flex min-h-[200px] items-center justify-center">
//             <div className="animate-pulse text-lg font-semibold text-[#FF9F1C]">
//               Loading tests...
//             </div>
//           </div>
//         ) : errorLog ? (
//           <div className="flex min-h-[200px] items-center justify-center">
//             <div className="rounded-xl border border-red-100 bg-red-50 p-4 font-semibold text-red-500">
//               {errorLog}
//             </div>
//           </div>
//         ) : testList.length === 0 ? (
//           <div className="flex min-h-[200px] items-center justify-center">
//             <div className="rounded-xl bg-slate-50 p-4 font-medium text-slate-500">
//               No exams available at the moment.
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
//                   setStageFilter("all");
//                   setSortBy("default");
//                 }}
//                 className="mt-4 text-sm font-bold text-[#FF9F1C] underline underline-offset-2 transition hover:text-[#d48d00]"
//               >
//                 Clear all filters
//               </button>
//             </div>
//           </div>
//         ) : (
//           // Exam List - Card Grid
//           <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
//             {displayList.map((test, idx) => {
//               const tags = [];
//               if (test.Stage) tags.push(test.Stage);
//               if (test.ExamMedium) {
//                 tags.push(test.ExamMedium.split(",")[0] || "English");
//               }
//               if (tags.length === 0) tags.push(test.TestType || "Full Length");

//               return (
//                 <div
//                   key={test.ExamId || test.TestId || idx}
//                   className="flex flex-col justify-between rounded-[20px] border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
//                 >
//                   <div>
//                     <div className="mb-3 flex flex-wrap gap-2">
//                       {tags.map((tag, tIdx) => (
//                         <span
//                           key={tIdx}
//                           className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-bold tracking-wider text-slate-600 uppercase"
//                         >
//                           {tag}
//                         </span>
//                       ))}
//                     </div>

//                     <h3 className="mb-4 text-xl font-bold text-slate-800">
//                       {test.TestName || test.ExamName || "Unnamed Test"}
//                     </h3>

//                     <div className="flex flex-col gap-2.5 text-sm font-medium text-slate-500">
//                       <div className="flex items-center gap-1.5">
//                         <FileText className="h-4 w-4 text-slate-400" />{" "}
//                         {test.noOfQuestions || test.TotalQuestions || 0}{" "}
//                         Questions
//                       </div>
//                       <div className="flex items-center gap-1.5">
//                         <Award className="h-4 w-4 text-slate-400" />{" "}
//                         {test.noOfQuestions * test.marksPerQuestion ||
//                           test.TotalMarks ||
//                           0}{" "}
//                         Marks
//                       </div>
//                       <div className="flex items-center gap-1.5">
//                         <Clock className="h-4 w-4 text-slate-400" />{" "}
//                         {test.Duration || 0} Minutes
//                       </div>
//                     </div>

//                     <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
//                       <div className="rounded-lg bg-green-50 px-3 py-2 font-semibold text-green-700">
//                         ✅ +{test.MarkPerCorrect}
//                       </div>

//                       <div className="rounded-lg bg-red-50 px-3 py-2 font-semibold text-red-600">
//                         ❌ {test.NegativeMark}
//                       </div>

//                       <div className="col-span-2 rounded-lg bg-blue-50 px-3 py-2 font-semibold text-blue-700">
//                         🎯 Cutoff : {test.CuttOff}
//                       </div>
//                     </div>
//                   </div>

//                   {/* ACTION BUTTON - YAHAN ROUTE '/student/mocks' AUR STATE ADD KI HAI */}
//                   <div className="mt-6 border-t border-slate-100 pt-5">
//                     <Link
//                       to="/student/mocks"
//                       state={{ ExamId: test.ExamId }}
//                       className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF9F1C] px-8 py-3.5 font-bold text-white shadow-sm shadow-[#FF9F1C]/20 transition-colors hover:bg-[#F09210]"
//                     >
//                       <PlayCircle className="h-5 w-5" />
//                       Take Test
//                     </Link>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FileText,
  Clock,
  Award,
  PlayCircle,
  ArrowLeft,
  Search,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";
import { getExamList } from "api/allApis/exam";
import { PaginationSection } from "components/shared/table/PaginationSection"; // Pagination Component Imported

//  Filter Tab
function FilterTab({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all focus:ring-2 focus:ring-[#FF9F1C] focus:outline-none ${
        active
          ? "border-[#FF9F1C] bg-[#FF9F1C] text-white shadow-sm"
          : "border-slate-200 bg-white text-slate-500 hover:border-[#FF9F1C] hover:text-[#FF9F1C]"
      }`}
    >
      {label}
    </button>
  );
}

export default function ExamList() {
  const navigate = useNavigate();
  const [testList, setTestList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorLog, setErrorLog] = useState(null);

  // Pagination states
  const [total, setTotal] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const [limit, setLimit] = useState(10);

  // Filter / search / sort state
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  // Fetch Examas Logic (Updated With Pagination & Search Query)
  const fetchExams = useCallback(
    async (page = activePage, pageSize = limit, searchQuery = search) => {
      setLoading(true);
      setErrorLog(null);
      try {
        const res = await getExamList({ search: searchQuery, limit: pageSize, page });
        if (res?.code === 200) {
          let safeData = [];
          if (Array.isArray(res?.data?.exam)) safeData = res.data.exam;
          else if (Array.isArray(res?.data)) safeData = res.data;
          
          setTestList(safeData);

          // Extract total records for pagination info
          const totalCount = res.data?.pagination?.totalRecords || res.data?.total || safeData.length || 0;
          setTotal(totalCount);
        } else {
          setTestList([]);
          setTotal(0);
          setErrorLog("API did not return 200 OK");
        }
      } catch (err) {
        console.error("API Error in ExamList:", err);
        setTestList([]);
        setTotal(0);
        setErrorLog(err.message || "Unknown error");
      } finally {
        setLoading(false);
      }
    },
    [activePage, limit, search]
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

  // ── Unique stages for filter tabs ──
  const uniqueStages = useMemo(() => {
    return [...new Set(testList.map((t) => t.Stage).filter(Boolean))];
  }, [testList]);

  // ── Filtered + sorted list ──
  const displayList = useMemo(() => {
    let data = [...testList];

    if (stageFilter !== "all") {
      data = data.filter(
        (t) => (t.Stage || "").toLowerCase() === stageFilter.toLowerCase(),
      );
    }

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      data = data.filter((t) =>
        [t.TestName, t.ExamName, t.Stage, t.ExamMedium, t.TestType]
          .filter(Boolean)
          .some((field) => field.toLowerCase().includes(q)),
      );
    }

    if (sortBy === "ques")
      data.sort(
        (a, b) =>
          (b.noOfQuestions || b.TotalQuestions || 0) -
          (a.noOfQuestions || a.TotalQuestions || 0),
      );
    if (sortBy === "dur")
      data.sort((a, b) => (b.Duration || 0) - (a.Duration || 0));
    if (sortBy === "marks")
      data.sort(
        (a, b) =>
          ((b.noOfQuestions || 0) * (b.marksPerQuestion || 0) ||
            b.TotalMarks ||
            0) -
          ((a.noOfQuestions || 0) * (a.marksPerQuestion || 0) ||
            a.TotalMarks ||
            0),
      );

    return data;
  }, [testList, stageFilter, search, sortBy]);

  return (
    <div className="min-h-screen bg-[#F3F6F9] p-6 font-sans text-slate-800 lg:p-10">
      <div className="mx-auto max-w-[1300px] space-y-8">
        {/* Header */}
        <div className="space-y-5 border-b border-slate-200 pb-7">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              {/* Back Button */}
              <button
                onClick={() => navigate(-1)}
                className="mb-3 flex items-center gap-1.5 text-sm font-bold text-slate-500 transition-colors hover:text-[#FF9F1C]"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </button>

              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Available Exam Tests
              </h1>
            </div>

            {!loading && !errorLog && testList.length > 0 && (
              <div className="flex items-center gap-2 self-start rounded-xl border border-[#FF9F1C]/20 bg-[#FFF8E6] px-4 py-2 text-sm font-bold text-[#FF9F1C] md:self-auto">
                <span className="h-2 w-2 rounded-full bg-[#FF9F1C]" />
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
                  placeholder="Search by name or stage…"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setActivePage(1); // Reset back to first page when searching
                  }}
                  className="w-full rounded-xl border border-slate-200 bg-white py-2 pr-4 pl-9 text-sm placeholder-slate-400 transition focus:border-transparent focus:ring-2 focus:ring-[#FF9F1C] focus:outline-none"
                />
              </div>

              {/* Stage filter tabs */}
              <div className="flex flex-wrap items-center gap-2">
                <FilterTab
                  label="All"
                  active={stageFilter === "all"}
                  onClick={() => { setStageFilter("all"); setActivePage(1); }}
                />
                {uniqueStages.map((stage) => (
                  <FilterTab
                    key={stage}
                    label={stage}
                    active={stageFilter === stage}
                    onClick={() => { setStageFilter(stage); setActivePage(1); }}
                  />
                ))}
              </div>

              {/* Sort */}
              <div className="relative">
                <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="cursor-pointer appearance-none rounded-xl border border-slate-200 bg-white py-2 pr-8 pl-8 text-sm text-slate-600 transition focus:border-transparent focus:ring-2 focus:ring-[#FF9F1C] focus:outline-none"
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

        {/* State Handlers */}
        {loading ? (
          <div className="flex min-h-[200px] items-center justify-center">
            <div className="animate-pulse text-lg font-semibold text-[#FF9F1C]">
              Loading tests...
            </div>
          </div>
        ) : errorLog ? (
          <div className="flex min-h-[200px] items-center justify-center">
            <div className="rounded-xl border border-red-100 bg-red-50 p-4 font-semibold text-red-500">
              {errorLog}
            </div>
          </div>
        ) : testList.length === 0 ? (
          <div className="flex min-h-[200px] items-center justify-center">
            <div className="rounded-xl bg-slate-50 p-4 font-medium text-slate-500">
              No exams available at the moment.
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
                  setStageFilter("all");
                  setSortBy("default");
                  setActivePage(1);
                }}
                className="mt-4 text-sm font-bold text-[#FF9F1C] underline underline-offset-2 transition hover:text-[#d48d00]"
              >
                Clear all filters
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            {/* Exam List - Card Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayList.map((test, idx) => {
                const tags = [];
                if (test.Stage) tags.push(test.Stage);
                if (test.ExamMedium) {
                  tags.push(test.ExamMedium.split(",")[0] || "English");
                }
                if (tags.length === 0) tags.push(test.TestType || "Full Length");

                return (
                  <div
                    key={test.ExamId || test.TestId || idx}
                    className="flex flex-col justify-between rounded-[20px] border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
                  >
                    <div>
                      <div className="mb-3 flex flex-wrap gap-2">
                        {tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-bold tracking-wider text-slate-600 uppercase"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="mb-4 text-xl font-bold text-slate-800">
                        {test.TestName || test.ExamName || "Unnamed Test"}
                      </h3>

                      <div className="flex flex-col gap-2.5 text-sm font-medium text-slate-500">
                        <div className="flex items-center gap-1.5">
                          <FileText className="h-4 w-4 text-slate-400" />{" "}
                          {test.noOfQuestions || test.TotalQuestions || 0}{" "}
                          Questions
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Award className="h-4 w-4 text-slate-400" />{" "}
                          {test.noOfQuestions * test.marksPerQuestion ||
                            test.TotalMarks ||
                            0}{" "}
                          Marks
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="h-4 w-4 text-slate-400" />{" "}
                          {test.Duration || 0} Minutes
                        </div>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-lg bg-green-50 px-3 py-2 font-semibold text-green-700">
                          ✅ +{test.MarkPerCorrect}
                        </div>

                        <div className="rounded-lg bg-red-50 px-3 py-2 font-semibold text-red-600">
                          ❌ {test.NegativeMark}
                        </div>

                        <div className="col-span-2 rounded-lg bg-blue-50 px-3 py-2 font-semibold text-blue-700">
                          🎯 Cutoff : {test.CuttOff}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 border-t border-slate-100 pt-5">
                      <Link
                        to="/student/mocks"
                        state={{ ExamId: test.ExamId }}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF9F1C] px-8 py-3.5 font-bold text-white shadow-sm shadow-[#FF9F1C]/20 transition-colors hover:bg-[#F09210]"
                      >
                        <PlayCircle className="h-5 w-5" />
                        Take Test
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Pagination Implementation */}
            {testList.length > 0 && (
              <div className="mt-4 rounded-[20px] bg-white p-4 shadow-sm border border-slate-200">
                <PaginationSection
  table={{ getState: () => ({ pagination: {} }) }} // Dummy table object pass kiya gaya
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
