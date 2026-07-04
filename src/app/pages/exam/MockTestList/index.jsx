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
import { PaginationSection } from "components/shared/table/PaginationSection";

function ExamCard({ test }) {
  const title = test.TestName || test.ExamName || "Unnamed Test";
  const qCount = test.noOfQuestions || test.TotalQuestions || 0;
  const duration = test.Duration || 0;

  const tags = [];
  if (test.Stage) tags.push(test.Stage);
  if (test.ExamMedium) tags.push(test.ExamMedium.split(",")[0] || "English");
  if (tags.length === 0) tags.push(test.TestType || "Full Length");

  const displayTag = tags.length > 0 ? tags[0] : "EXAM";

  return (
    <div className="group flex flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200">
      {/* Top Row: Icon & Badge */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-[#FFF8E6] text-[#FF9F1C]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <path d="M9 15h6" />
            <path d="M12 12v6" />
          </svg>
        </div>
        <div className="flex items-center gap-1 rounded-md bg-slate-50 px-2.5 py-1 text-[10px] font-extrabold text-slate-500 uppercase tracking-widest border border-slate-100">
          <Award className="h-3 w-3" strokeWidth={2.5} />
          <span>Exam</span>
        </div>
      </div>

      {/* Middle Row: Tag & Title */}
      <div className="mb-4 flex-grow">
        <div className="mb-1.5 text-[11px] font-bold text-[#FF9F1C] uppercase tracking-wider">
          {displayTag}
        </div>
        <h3 className="line-clamp-2 text-[17px] font-bold leading-snug text-slate-800 transition-colors">
          {title}
        </h3>
      </div>

      {/* Stats Row: Q & Min */}
      <div className="mb-4 flex items-center gap-5 text-[13px] font-semibold text-slate-500">
        <div className="flex items-center gap-1.5">
          <FileText className="h-4 w-4 text-slate-400" />
          <span>{qCount} Q</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-slate-400" />
          <span>{duration} min</span>
        </div>
      </div>



      {/* Attempt Button */}
      <div className="mt-auto">
        <Link
          to="/student/mocks"
          state={{ ExamId: test.ExamId }}
          className="flex w-full items-center justify-center gap-2 rounded-[14px] border border-[#F5A524] bg-[#F5A524] py-2.5 text-[14px] font-bold text-white shadow-md shadow-[#F5A524]/30 transition-all duration-200 hover:bg-[#E89A14] hover:border-[#E89A14] hover:shadow-lg hover:shadow-[#F5A524]/40 active:scale-[0.98]"
        >
          <span>Take Test</span>
        </Link>
      </div>
    </div>
  );
}

// Filter Tab
function FilterTab({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all focus:outline-none ${active
        ? "border-[#FF9F1C] bg-[#FF9F1C] text-white shadow-sm"
        : "border-slate-200 bg-white text-slate-500 hover:border-[#FF9F1C]/50 hover:text-[#FF9F1C] hover:bg-slate-50"
        }`}
    >
      {label}
    </button>
  );
}

// Loading Skeleton
function SkeletonCard() {
  return (
    <div className="animate-pulse flex flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white p-5">
      <div className="mb-4 flex justify-between">
        <div className="h-[38px] w-[38px] rounded-xl bg-slate-100" />
        <div className="h-6 w-16 rounded-md bg-slate-100" />
      </div>
      <div className="mb-2 h-3 w-1/3 rounded bg-slate-100" />
      <div className="mb-4 h-5 w-3/4 rounded bg-slate-100" />
      <div className="mb-6 flex gap-4">
        <div className="h-4 w-12 rounded bg-slate-100" />
        <div className="h-4 w-16 rounded bg-slate-100" />
      </div>
      <div className="mb-5 grid grid-cols-2 gap-2">
        <div className="h-6 rounded bg-slate-100" />
        <div className="h-6 rounded bg-slate-100" />
        <div className="col-span-2 h-6 rounded bg-slate-100" />
      </div>
      <div className="h-10 w-full rounded-[14px] bg-slate-100" />
    </div>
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
  const [limit, setLimit] = useState(12);

  // Filter / search / sort state
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");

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
    [activePage, limit]
  );

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  const handleLimitChange = (newLimit) => {
    setLimit(newLimit);
    setActivePage(1);
  };

  const handlePageChange = (newPage) => {
    setActivePage(newPage);
  };

  const uniqueStages = useMemo(() => {
    return [...new Set(testList.map((t) => t.Stage).filter(Boolean))];
  }, [testList]);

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
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800">
      <div className="mx-auto max-w-[1200px] space-y-8 px-6 py-8 lg:px-10 lg:py-12">
        {/* ── Page Header ── */}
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
              <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                Available Exam Tests
              </h1>
            </div>

            {!loading && !errorLog && (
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
                <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name or stage…"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setActivePage(1);
                  }}
                  className="w-full rounded-[14px] border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm placeholder-slate-400 transition focus:border-[#FF9F1C] focus:ring-2 focus:ring-[#FF9F1C]/20 focus:outline-none"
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
                <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="cursor-pointer appearance-none w-full rounded-[14px] border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm font-semibold text-slate-600 transition focus:border-[#FF9F1C] focus:ring-2 focus:ring-[#FF9F1C]/20 focus:outline-none"
                >
                  <option value="default">Sort: Default</option>
                  <option value="ques">Most Questions</option>
                  <option value="dur">Longest Duration</option>
                  <option value="marks">Highest Marks</option>
                </select>
                <ChevronDown className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
              </div>
            </div>
          )}
        </div>

        {/* State Handlers */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : errorLog ? (
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="flex max-w-md items-start gap-3 rounded-2xl border border-red-100 bg-red-50 p-6 font-semibold text-red-600 shadow-sm">
              <span className="mt-0.5 text-xl shrink-0">⚠️</span>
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
          <div className="flex min-h-[300px] items-center justify-center">
            <div className="flex max-w-xs flex-col items-center rounded-3xl border border-slate-200 bg-white p-12 text-center shadow-sm">
              <div className="mb-4 rounded-full bg-slate-50 p-4">
                <FileText className="h-9 w-9 text-slate-300" />
              </div>
              <h3 className="text-base font-bold text-slate-700">
                No exams available
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Check back later for new tests.
              </p>
            </div>
          </div>
        ) : displayList.length === 0 ? (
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
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayList.map((test, idx) => (
                <ExamCard key={test.ExamId || test.TestId || idx} test={test} />
              ))}
            </div>

            {/* Pagination Implementation */}
            {testList.length > 0 && (
              <div className="mt-2 rounded-[20px] bg-white p-4 shadow-sm border border-slate-200">
                <PaginationSection
                  table={{ getState: () => ({ pagination: {} }) }}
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
