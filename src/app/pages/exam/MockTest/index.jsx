import React, { useState, useEffect, useCallback } from "react";
import {
  Clock,
  Pause,
  Play,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Flag,
  Languages,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

// ----------------------------------------------------------------------------------
// QUESTION BANK
// ----------------------------------------------------------------------------------
const QUESTIONS = [
  {
    subject: "Polity",
    text: "Consider the following statements regarding the Finance Commission of India:",
    statements: [
      "It is a quasi-judicial body constituted by the President of India every fifth year.",
      "Its recommendations on devolution of taxes are binding on the Government of India.",
      "The Chairman must have specialised knowledge of finance and accounts of the government.",
    ],
    prompt: "Which of the statements given above are correct?",
    options: ["1 only", "1 and 3 only", "2 and 3 only", "1, 2 and 3"],
    correctIndex: 0,
  },
  {
    subject: "Polity",
    text: "Consider the following statements regarding Fundamental Rights:",
    statements: [
      "The Right to Property is a Fundamental Right under Part III of the Constitution.",
      "The Right against Exploitation prohibits traffic in human beings and forced labour.",
      "The Right to Constitutional Remedies allows a person to approach courts for enforcement of Fundamental Rights.",
    ],
    prompt: "Which of the statements given above is/are correct?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correctIndex: 1,
  },
  {
    subject: "Geography",
    text: "Consider the following factors:",
    statements: [
      "Differential heating of land and sea",
      "The Tibetan Plateau acting as a heat source",
      "El Niño and La Niña events in the Pacific Ocean",
    ],
    prompt:
      "Which of the above factors influence the onset and behaviour of the Indian Monsoon?",
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    correctIndex: 3,
  },
  {
    subject: "History",
    text: 'Which among the following Mughal emperors is credited with abolishing the "jizya" tax levied on non-Muslims?',
    statements: [],
    prompt: "Select the correct answer.",
    options: ["Akbar", "Jahangir", "Shah Jahan", "Aurangzeb"],
    correctIndex: 0,
  },
  {
    subject: "Economy",
    text: "Consider the following instruments:",
    statements: ["Repo Rate", "Cash Reserve Ratio", "Open Market Operations"],
    prompt:
      "Which of the above are used by the RBI to manage liquidity in the banking system?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correctIndex: 3,
  },
  {
    subject: "Environment",
    text: "How many of the world's recognised biodiversity hotspots are found, wholly or partly, within India?",
    statements: [],
    prompt: "Select the correct answer.",
    options: ["Two", "Three", "Four", "Five"],
    correctIndex: 2,
  },
  {
    subject: "Polity",
    text: 'Consider the following statements regarding a "Money Bill":',
    statements: [
      "It can be introduced only in the Lok Sabha.",
      "It requires the prior recommendation of the President.",
      "The Rajya Sabha can amend a Money Bill.",
    ],
    prompt: "Which of the statements given above is/are correct?",
    options: ["1 only", "1 and 2 only", "2 and 3 only", "1, 2 and 3"],
    correctIndex: 1,
  },
  {
    subject: "History",
    text: 'The "Poona Pact" of 1932 was signed between',
    statements: [],
    prompt: "Select the correct answer.",
    options: [
      "Mahatma Gandhi and B. R. Ambedkar",
      "Mahatma Gandhi and M. A. Jinnah",
      "Jawaharlal Nehru and B. R. Ambedkar",
      "Mahatma Gandhi and Lord Irwin",
    ],
    correctIndex: 0,
  },
  {
    subject: "Economy",
    text: "Consider the following taxes:",
    statements: ["Central Excise Duty", "Service Tax", "Customs Duty"],
    prompt:
      "Which of the above have been subsumed under the Goods and Services Tax (GST)?",
    options: ["1 and 2 only", "2 and 3 only", "1 and 3 only", "1, 2 and 3"],
    correctIndex: 0,
  },
  {
    subject: "Geography",
    text: "The Gulf Stream, a warm ocean current, is found in which of the following oceans?",
    statements: [],
    prompt: "Select the correct answer.",
    options: [
      "Pacific Ocean",
      "Atlantic Ocean",
      "Indian Ocean",
      "Arctic Ocean",
    ],
    correctIndex: 1,
  },
];

const TOTAL = QUESTIONS.length;
const DURATION_SECONDS = 90 * 60; // 90-minute mock
const MARKS_CORRECT = 2;
const MARKS_WRONG = -0.66;

const STATUS = {
  NOT_VISITED: "not-visited",
  NOT_ANSWERED: "not-answered",
  ANSWERED: "answered",
  MARKED: "marked",
  ANSWERED_MARKED: "answered-marked",
};

const LETTERS = ["A", "B", "C", "D", "E", "F"];

function formatTime(totalSeconds) {
  const s = Math.max(0, totalSeconds);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return [h, m, sec].map((v) => String(v).padStart(2, "0")).join(":");
}

export default function MockTest() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(() => Array(TOTAL).fill(null));
  const [marked, setMarked] = useState(() => Array(TOTAL).fill(false));
  const [visited, setVisited] = useState(() => {
    const v = Array(TOTAL).fill(false);
    v[0] = true;
    return v;
  });
  const [timeLeft, setTimeLeft] = useState(DURATION_SECONDS);
  const [paused, setPaused] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [translated, setTranslated] = useState(false);

  useEffect(() => {
    if (submitted || paused) return;
    if (timeLeft <= 0) {
      finalizeSubmit();
      return;
    }
    const id = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, paused, submitted]);

  const getStatus = useCallback(
    (i) => {
      const isAnswered = answers[i] !== null;
      const isMarked = marked[i];
      if (isMarked && isAnswered) return STATUS.ANSWERED_MARKED;
      if (isMarked) return STATUS.MARKED;
      if (isAnswered) return STATUS.ANSWERED;
      if (visited[i]) return STATUS.NOT_ANSWERED;
      return STATUS.NOT_VISITED;
    },
    [answers, marked, visited],
  );

  const summary = useCallback(() => {
    let answered = 0,
      notAnswered = 0,
      markedCount = 0,
      notVisited = 0;
    for (let i = 0; i < TOTAL; i++) {
      const st = getStatus(i);
      if (st === STATUS.ANSWERED || st === STATUS.ANSWERED_MARKED) answered++;
      if (st === STATUS.NOT_ANSWERED) notAnswered++;
      if (st === STATUS.MARKED || st === STATUS.ANSWERED_MARKED) markedCount++;
      if (st === STATUS.NOT_VISITED) notVisited++;
    }
    return { answered, notAnswered, markedCount, notVisited };
  }, [getStatus]);

  const computeScore = useCallback(() => {
    let correct = 0,
      incorrect = 0,
      unattempted = 0,
      score = 0;
    QUESTIONS.forEach((q, i) => {
      if (answers[i] === null) unattempted++;
      else if (answers[i] === q.correctIndex) {
        correct++;
        score += MARKS_CORRECT;
      } else {
        incorrect++;
        score += MARKS_WRONG;
      }
    });
    return {
      correct,
      incorrect,
      unattempted,
      score: Math.round(score * 100) / 100,
    };
  }, [answers]);

  const goTo = (i) => {
    if (i < 0 || i >= TOTAL) return;
    setVisited((v) => {
      if (v[i]) return v;
      const next = [...v];
      next[i] = true;
      return next;
    });
    setCurrent(i);
  };

  const selectOption = (optIdx) => {
    if (submitted) return;
    setAnswers((a) => {
      const next = [...a];
      next[current] = optIdx;
      return next;
    });
  };

  const clearResponse = () => {
    if (submitted) return;
    setAnswers((a) => {
      const next = [...a];
      next[current] = null;
      return next;
    });
  };

  const toggleMark = () => {
    if (submitted) return;
    setMarked((m) => {
      const next = [...m];
      next[current] = !next[current];
      return next;
    });
  };

  const saveAndNext = () => {
    if (current < TOTAL - 1) goTo(current + 1);
  };

  const goPrev = () => goTo(current - 1);

  const finalizeSubmit = () => {
    setSubmitted(true);
    setShowConfirm(false);
    setShowResult(true);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const q = QUESTIONS[current];
  const stats = summary();
  const result = submitted ? computeScore() : null;

  const paletteClasses = (i) => {
    const isCurrent = i === current;
    let base =
      "flex items-center justify-center h-10 w-10 rounded-md text-[13px] font-semibold transition-colors select-none";

    if (isCurrent && !submitted) {
      return (
        base +
        " bg-[#0c1e3e] text-white ring-2 ring-amber-500 ring-offset-2 cursor-pointer"
      );
    }

    if (submitted) {
      const ans = answers[i];
      const q2 = QUESTIONS[i];
      if (ans === null)
        base += " bg-white text-slate-500 border border-slate-300";
      else if (ans === q2.correctIndex) base += " bg-emerald-500 text-white";
      else base += " bg-red-500 text-white";
    } else {
      const st = getStatus(i);
      switch (st) {
        case STATUS.ANSWERED:
          base += " bg-emerald-500 text-white";
          break;
        case STATUS.NOT_ANSWERED:
          base += " bg-red-500 text-white";
          break;
        case STATUS.MARKED:
          base += " bg-amber-500 text-white";
          break;
        case STATUS.ANSWERED_MARKED:
          base += " bg-indigo-500 text-white";
          break;
        default:
          base += " bg-white text-slate-600 border border-slate-300";
      }
    }

    if (isCurrent) base += " ring-2 ring-amber-500 ring-offset-2";
    return base + " cursor-pointer hover:opacity-90";
  };

  const optionClasses = (optIdx) => {
    let base =
      "flex items-center gap-4 rounded-xl border px-5 py-4 transition-all duration-200";
    if (submitted) {
      if (optIdx === q.correctIndex)
        base += " border-emerald-400 bg-emerald-50 ring-1 ring-emerald-400";
      else if (optIdx === answers[current])
        base += " border-red-400 bg-red-50 ring-1 ring-red-400";
      else base += " border-slate-200 bg-white opacity-60";
      base += " cursor-default";
    } else {
      if (answers[current] === optIdx)
        base +=
          " border-amber-500 bg-amber-50 ring-1 ring-amber-500 shadow-sm transform scale-[1.01]";
      else
        base +=
          " border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 hover:shadow-sm";
      base += " cursor-pointer";
    }
    return base;
  };

  const optionLetterClasses = (optIdx) => {
    let base =
      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-sm font-bold shadow-sm transition-colors";
    if (submitted) {
      if (optIdx === q.correctIndex)
        base += " bg-emerald-500 text-white border-emerald-500";
      else if (optIdx === answers[current])
        base += " bg-red-500 text-white border-red-500";
      else base += " bg-slate-100 text-slate-500 border-slate-200";
    } else if (answers[current] === optIdx) {
      base += " bg-amber-500 text-white border-amber-500";
    } else {
      base += " bg-slate-100 text-slate-600 border-slate-200";
    }
    return base;
  };

  return (
    <div className="flex h-screen w-full flex-col bg-slate-50 font-sans text-slate-900">
      {/* ---------------- Top bar ---------------- */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="text-[15px] font-semibold">
            UPSC CSE Prelims · GS Paper I · Mock #47
          </span>
          {!submitted ? (
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold tracking-wider text-emerald-700 uppercase">
              LIVE
            </span>
          ) : (
            <span className="rounded-full bg-slate-200 px-2 py-0.5 text-[11px] font-bold tracking-wider text-slate-600 uppercase">
              SUBMITTED
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <select
            className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-amber-500 focus:outline-none"
            defaultValue="en"
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>

          <div className="flex items-center gap-2 rounded-full bg-[#0c1e3e] px-4 py-1.5 text-sm font-semibold text-white shadow-sm">
            <Clock size={14} />
            {formatTime(timeLeft)}
          </div>

          <button
            onClick={() => setPaused((p) => !p)}
            disabled={submitted}
            title={paused ? "Resume timer" : "Pause timer"}
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-50 disabled:opacity-40"
          >
            {paused ? <Play size={16} /> : <Pause size={16} />}
          </button>

          <button
            onClick={toggleFullscreen}
            title="Toggle fullscreen"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-50"
          >
            <Maximize2 size={16} />
          </button>

          <button
            onClick={() => setShowConfirm(true)}
            disabled={submitted}
            className="flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-5 py-1.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:opacity-40"
          >
            <X size={16} strokeWidth={2.5} /> Submit
          </button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-[3px] w-full bg-slate-200">
        <div
          className="h-[3px] bg-amber-500 transition-all duration-300"
          style={{ width: `${((current + 1) / TOTAL) * 100}%` }}
        />
      </div>

      {/* ---------------- Body ---------------- */}
      <div className="flex flex-1 overflow-hidden">
        {/* Question panel - CENTERED & CONSTRAINED */}
        <div className="flex flex-1 flex-col items-center overflow-y-auto bg-slate-50/50 px-6 py-8 md:px-12">
          <div className="flex w-full max-w-4xl flex-1 flex-col rounded-2xl">
            {/* TAGS & TRANSLATE */}
            <div className="mb-2 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="rounded-full bg-[#0c1e3e] px-4 py-1.5 text-xs font-bold tracking-wide text-white shadow-sm">
                  Q {current + 1} of {TOTAL}
                </span>
                <span className="rounded-full bg-amber-100 px-4 py-1.5 text-xs font-bold tracking-wide text-amber-700">
                  {q.subject}
                </span>
                <span className="ml-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-extrabold tracking-wide text-slate-500 shadow-sm">
                  <span className="text-emerald-600">+{MARKS_CORRECT}</span> /{" "}
                  <span className="text-red-500">{MARKS_WRONG}</span>
                </span>
              </div>
            </div>

            {/* QUESTION TEXT */}
            <h2 className="mb-6 text-lg leading-relaxed font-bold text-slate-900 md:text-xl">
              {q.text}
            </h2>

            {/* STATEMENTS */}
            {q.statements.length > 0 && (
              <ol className="mb-2 list-decimal space-y-3 pl-6 text-base leading-relaxed font-medium text-slate-700">
                {q.statements.map((s, i) => (
                  <li key={i} className="pl-2">
                    {s}
                  </li>
                ))}
              </ol>
            )}

            {/* PROMPT */}
            <p className="mb-3 text-base font-bold text-slate-800">
              {q.prompt}
            </p>

            {/* OPTIONS (Width Constraint) */}
            <div className="flex w-full max-w-3xl flex-col gap-4">
              {q.options.map((opt, idx) => (
                <div
                  key={idx}
                  onClick={() => selectOption(idx)}
                  className={optionClasses(idx)}
                >
                  <span className={optionLetterClasses(idx)}>
                    {LETTERS[idx]}
                  </span>
                  <span className="text-base font-semibold text-slate-700">
                    {opt}
                  </span>
                  {submitted && idx === q.correctIndex && (
                    <span className="ml-auto rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold tracking-wide text-emerald-700 uppercase">
                      Correct Answer
                    </span>
                  )}
                  {submitted &&
                    idx === answers[current] &&
                    idx !== q.correctIndex && (
                      <span className="ml-auto rounded-full bg-red-100 px-3 py-1 text-[11px] font-bold tracking-wide text-red-700 uppercase">
                        Your Answer
                      </span>
                    )}
                </div>
              ))}
            </div>

            {submitted && (
              <div className="mt-8 w-full max-w-3xl rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm font-medium text-slate-600 shadow-sm">
                Test submitted — responses are locked. You can still browse
                questions using Previous / Next or the question palette to
                review your answers.
              </div>
            )}

            {/* Spacer to push bottom bar down if content is small */}
            <div className="flex-1" />

            {/* BOTTOM ACTION BAR */}
            <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-6 pb-2">
              <div className="flex items-center gap-3">
                <button
                  onClick={goPrev}
                  disabled={current === 0}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-700 shadow-sm transition-colors hover:bg-slate-50 disabled:opacity-40"
                >
                  <ChevronLeft size={18} /> Previous
                </button>
                {!submitted && (
                  <>
                    <button
                      onClick={clearResponse}
                      className="flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 shadow-sm transition-colors hover:bg-slate-50"
                    >
                      Clear
                    </button>
                    <button
                      onClick={toggleMark}
                      className={`flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-bold shadow-sm transition-colors ${
                        marked[current]
                          ? "border-amber-500 bg-amber-50 text-amber-700"
                          : "border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      <Flag size={16} />{" "}
                      {marked[current] ? "Unmark review" : "Mark for review"}
                    </button>
                  </>
                )}
              </div>

              {!submitted ? (
                <button
                  onClick={saveAndNext}
                  disabled={current === TOTAL - 1}
                  className="flex items-center gap-2 rounded-xl bg-amber-500 px-8 py-3 text-sm font-bold text-white shadow-md shadow-amber-500/20 transition-all hover:bg-amber-600 disabled:opacity-40"
                >
                  Save &amp; Next <ChevronRight size={18} strokeWidth={3} />
                </button>
              ) : (
                <button
                  onClick={() => goTo(current + 1)}
                  disabled={current === TOTAL - 1}
                  className="flex items-center gap-2 rounded-xl bg-[#0c1e3e] px-8 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-slate-800 disabled:opacity-40"
                >
                  Next <ChevronRight size={18} strokeWidth={3} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* ---------------- Sidebar ---------------- */}
        <div className="z-10 flex w-[340px] shrink-0 flex-col border-l border-slate-200 bg-white shadow-[-4px_0_15px_-3px_rgba(0,0,0,0.02)]">
          <div className="flex items-center gap-4 border-b border-slate-100 bg-slate-50/50 px-6 py-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0c1e3e] text-sm font-bold text-white shadow-sm">
              AR
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">Arjun Reddy</p>
              <p className="mt-0.5 text-xs font-medium text-slate-400">
                Reg #UPSC26-04812
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-3 border-b border-slate-100 px-6 py-5 text-[11px] font-bold">
            <LegendRow
              color="bg-emerald-500"
              label="Answered"
              value={stats.answered}
            />
            <LegendRow
              color="bg-red-500"
              label="Not answered"
              value={stats.notAnswered}
            />
            <LegendRow
              color="bg-amber-500"
              label="Marked review"
              value={stats.markedCount}
            />
            <LegendRow
              color="bg-white border-2 border-slate-200"
              label="Not visited"
              value={stats.notVisited}
            />
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-5">
            <p className="mb-2 text-[11px] font-extrabold tracking-widest text-slate-400 uppercase">
              QUESTION PALETTE
            </p>
            <div className="grid grid-cols-5 gap-3">
              {QUESTIONS.map((_, i) => (
                <div
                  key={i}
                  className={paletteClasses(i)}
                  onClick={() => goTo(i)}
                >
                  {i + 1}
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-slate-100 bg-slate-50/50 p-6">
            {!submitted ? (
              <button
                onClick={() => setShowConfirm(true)}
                className="w-full rounded-xl bg-[#0c1e3e] py-3.5 text-sm font-bold tracking-wide text-white shadow-lg transition-all hover:bg-slate-800 active:scale-[0.98]"
              >
                Submit test
              </button>
            ) : (
              <button
                onClick={() => navigate('/student/analytics')}
                className="w-full rounded-xl bg-[#0c1e3e] py-3.5 text-sm font-bold tracking-wide text-white shadow-lg transition-all hover:bg-slate-800 active:scale-[0.98]"
              >
                View score: {result.score} marks
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ---------------- Submit confirmation modal ---------------- */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm">
          <div className="w-[440px] rounded-3xl bg-white p-8 shadow-2xl">
            <h3 className="mb-2 text-xl font-black text-slate-900">
              Submit the test?
            </h3>
            <p className="mb-8 text-sm font-medium text-slate-500">
              Once submitted, you won't be able to change any of your answers.
            </p>
            <div className="mb-8 grid grid-cols-2 gap-4 text-sm">
              <SummaryStat
                label="Answered"
                value={stats.answered}
                color="text-emerald-600"
              />
              <SummaryStat
                label="Not answered"
                value={stats.notAnswered}
                color="text-red-500"
              />
              <SummaryStat
                label="Marked for review"
                value={stats.markedCount}
                color="text-amber-500"
              />
              <SummaryStat
                label="Not visited"
                value={stats.notVisited}
                color="text-slate-400"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="rounded-xl border border-slate-300 px-6 py-3 text-sm font-bold text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={finalizeSubmit}
                className="rounded-xl bg-[#0c1e3e] px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:bg-slate-800 active:scale-95"
              >
                Yes, submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ---------------- Result modal ---------------- */}
      {showResult && result && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm">
          <div className="w-[440px] rounded-3xl bg-white p-8 shadow-2xl">
            <h3 className="mb-2 text-xl font-black text-slate-900">
              Test submitted
            </h3>
            <p className="mb-6 text-sm font-medium text-slate-500">
              Here's how you did. Scroll through the palette to review
              explanations.
            </p>
            <div className="mb-6 rounded-2xl bg-[#0c1e3e] px-6 py-6 text-center text-white shadow-inner">
              <p className="text-5xl font-black tracking-tight">
                {result.score}
              </p>
              <p className="mt-2 text-xs font-bold tracking-widest text-slate-300 uppercase">
                out of {TOTAL * MARKS_CORRECT} marks
              </p>
            </div>
            <div className="mb-8 grid grid-cols-3 gap-3 text-center text-sm">
              <SummaryStat
                label="Correct"
                value={result.correct}
                color="text-emerald-600"
              />
              <SummaryStat
                label="Incorrect"
                value={result.incorrect}
                color="text-red-500"
              />
              <SummaryStat
                label="Unattempted"
                value={result.unattempted}
                color="text-slate-400"
              />
            </div>
            <button
              onClick={() => navigate('/student/analytics')}
              className="w-full rounded-xl bg-amber-500 py-4 text-sm font-black tracking-wider text-white uppercase shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-600 active:scale-95"
            >
              View Detailed Analytics
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function LegendRow({ color, label, value }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`h-3 w-3 shrink-0 rounded-full ${color}`} />
      <span className="text-slate-500">{label}</span>
      <span className="ml-auto font-black text-slate-700">{value}</span>
    </div>
  );
}

function SummaryStat({ label, value, color }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 px-4 py-4 text-center">
      <p className={`text-2xl font-black ${color}`}>{value}</p>
      <p className="mt-1 text-[10px] font-extrabold tracking-widest text-slate-400 uppercase">
        {label}
      </p>
    </div>
  );
}
