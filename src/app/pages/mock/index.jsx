import React, { useEffect, useState, useCallback, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FileText,
  Clock,
  Lock,
  List,
  AlertCircle,
  Search,
  SlidersHorizontal,
  ChevronDown,
  ArrowLeft
} from "lucide-react";
import { getMockTestList } from "api/allApis/exam";
import { PaginationSection } from "components/shared/table/PaginationSection";

function TestCard({ test, examIdFromState }) {
  const testId = test.TestId;
  const title = test.TestName || "Unnamed Test";
  const qCount = test.noOfQuestions || 0;
  const duration = test.Duration || 0;

  const customTags = test.Tags
    ? test.Tags.split(",")
      .map((t) => t.trim())
      .filter(Boolean)
    : [];

  const startLinkExamId = examIdFromState || test.ExamId || "";
  const displayTag = customTags.length > 0 ? customTags[0] : "MOCK TEST";

  return (
    <div className="group flex flex-col overflow-hidden rounded-[20px] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200">
      {/* Top Row: Icon & Login */}
      <div className="mb-4 flex items-start justify-between">
        <div className="flex h-[38px] w-[38px] items-center justify-center rounded-xl bg-[#FFF8E6] text-[#f5a524]">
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
        
      </div>

      {/* Middle Row: Tag & Title */}
      <div className="mb-4 flex-grow">
        <div className="mb-1.5 text-[11px] font-bold text-[#f5a524] uppercase tracking-wider">
          {displayTag}
        </div>
        <h3 className="line-clamp-2 text-[17px] font-bold leading-snug text-slate-800 transition-colors">
          {title}
        </h3>
      </div>

      {/* Stats Row: Q & Min */}
      <div className="mb-5 flex items-center gap-5 text-[13px] font-semibold text-slate-500">
        <div className="flex items-center gap-1.5">
          <List className="h-4 w-4 text-slate-400" />
          <span>{qCount} Q</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-4 w-4 text-slate-400" />
          <span>{duration} min</span>
        </div>
      </div>

      {/* Attempt Button - SOLID ORANGE BUTTON AS REQUESTED */}
      <div className="mt-auto">
        <Link
          to={`/exam/instruction`}
          className="flex w-full items-center justify-center gap-1.5 rounded-[12px] border border-[#F5A524] bg-[#F5A524] py-3 text-[14px] font-bold text-white shadow-md shadow-[#F5A524]/30 transition-all duration-200 hover:bg-[#E89A14] hover:border-[#E89A14] hover:shadow-lg hover:shadow-[#F5A524]/40 active:scale-[0.98]"
        >
          <span>Start Test &rarr;</span>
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
          ? "border-[#f5a524] bg-[#f5a524] text-white shadow-sm"
          : "border-slate-200 bg-white text-slate-500 hover:border-[#f5a524]/50 hover:text-[#f5a524] hover:bg-slate-50"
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
      <div className="h-[46px] w-full rounded-[12px] bg-slate-100" />
    </div>
  );
}

// ─── Main Component
export default function MockTestList() {
    const navigate = useNavigate();
  const location = useLocation();
  const examIdFromState = location.state?.ExamId;

  const [testList, setTestList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorLog, setErrorLog] = useState(null);

  // Pagination states
  const [total, setTotal] = useState(0);
  const [activePage, setActivePage] = useState(1);
  const [limit, setLimit] = useState(12);

  // Filter / search / sort state
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sortBy, setSortBy] = useState("default");

  // ── Fetch
  const fetchExams = useCallback(
    async (page = activePage, pageSize = limit, searchQuery = search) => {
      setLoading(true);
      setErrorLog(null);
      try {
        const payload = examIdFromState ? { ExamId: examIdFromState } : {};
        payload.search = searchQuery;
        payload.page = page;
        payload.limit = pageSize;

        const res = await getMockTestList(payload);

        if (res?.code === 200) {
          const safeData = Array.isArray(res?.data?.tests) ? res.data.tests : [];
          setTestList(safeData);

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
    [examIdFromState, activePage, limit]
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

  const uniqueTypes = useMemo(() => {
    const types = [...new Set(testList.map((t) => t.TestType).filter(Boolean))];
    return types;
  }, [testList]);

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
  }, [testList, typeFilter, sortBy]);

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
                Explore all tests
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
                <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search by name or tag…"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setActivePage(1);
                  }}
                  className="w-full rounded-[14px] border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm placeholder-slate-400 transition focus:border-[#f5a524] focus:ring-2 focus:ring-[#f5a524]/20 focus:outline-none"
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
                <SlidersHorizontal className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="cursor-pointer appearance-none w-full rounded-[14px] border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm font-semibold text-slate-600 transition focus:border-[#f5a524] focus:ring-2 focus:ring-[#f5a524]/20 focus:outline-none"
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

        {/* ── States ── */}

        {/* Loading skeletons */}
        {loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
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
            {/* Card Grid - 4 COLUMN LAYOUT NOW! */}
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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
