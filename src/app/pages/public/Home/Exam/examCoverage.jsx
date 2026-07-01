import React, { useEffect, useState, useCallback } from 'react';
import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getExamList } from 'api/allApis/exam';

export function ExamCoverage() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorLog, setErrorLog] = useState(null);

  // Gradient colors to cycle through for the cards
  const colorGradients = [
    'bg-gradient-to-r from-[#FF9F1C] to-[#F97316]',
    'bg-gradient-to-r from-blue-500 to-indigo-500',
    'bg-gradient-to-r from-teal-400 to-emerald-500',
    'bg-gradient-to-r from-pink-500 to-rose-500',
    'bg-gradient-to-r from-purple-500 to-violet-500',
    'bg-gradient-to-r from-sky-400 to-blue-500'
  ];

  const fetchExams = useCallback(async () => {
    setLoading(true);
    try {
      const res = await getExamList({});
      console.log("Exam API Response:", res);
      if (res?.code === 200) {
        let safeData = [];
        if (Array.isArray(res?.data?.exam)) safeData = res.data.exam;
        else if (Array.isArray(res?.data)) safeData = res.data;
        else safeData = [];
        setExams(safeData);
      } else {
        setErrorLog("API did not return 200 OK");
      }
    } catch (err) {
      console.error("API Error in ExamCoverage:", err);
      setErrorLog(err.message || "Unknown error");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchExams();
  }, [fetchExams]);

  return (
    // Yaha par background white (bg-white) kiya gaya hai jo puri screen width lega
    <section className="relative z-10 w-full bg-white py-24">
      
      {/* Container jo content ko center mein align rakhega */}
      <div className="max-w-[1430px] mx-auto px-6 lg:px-12">
        
        {/* Header Section - Text ab dark color ka hoga */}
        <div className="flex flex-col items-center text-center mb-16">
          <h3 className="text-[#FF9F1C] text-[11px] font-bold tracking-widest uppercase mb-4">
            Exam Coverage
          </h3>
          <h2 className="text-5xl md:text-4xl font-bold text-slate-900 mb-5 leading-tight tracking-tight">
            One platform. Every exam that <br className="hidden md:block" /> matters.
          </h2>
          <p className="text-slate-500 text-base md:text-lg max-w-1xl">
            From UPSC CSE to state-level PSCs and SSC — pattern-perfect tests across the board.
          </p>
        </div>

        {/* Cards Grid or Loader */}
        {loading ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <div className="text-[#FF9F1C] font-semibold text-lg animate-pulse">Loading exams...</div>
          </div>
        ) : errorLog ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <div className="text-red-500 font-semibold bg-red-50 p-4 rounded-xl border border-red-100">
              {errorLog}
            </div>
          </div>
        ) : exams.length === 0 ? (
          <div className="flex justify-center items-center min-h-[200px]">
            <div className="text-slate-500 font-medium bg-slate-50 p-4 rounded-xl">
              No exams available at the moment.
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exams.map((exam, idx) => {
              const color = colorGradients[idx % colorGradients.length];
              return (
                <Link 
                  key={exam.ExamId || idx} 
                  to={`/student/tests?examId=${exam.ExamId}`}
                  className="group relative bg-white rounded-[20px] p-6 border border-slate-200 hover:border-slate-300 transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1.5 cursor-pointer overflow-hidden flex flex-col justify-between min-h-[150px]"
                >
                  {/* Dynamic Top Color Bar */}
                  <div className={`absolute top-0 left-0 right-0 h-1.5 ${color}`}></div>
                  
                  <div className="flex justify-between items-start mb-6 mt-1">
                    <div>
                      <h4 className="text-[22px] font-bold text-slate-900 mb-1.5">{exam.ExamName}</h4>
                      <p className="text-[13px] text-slate-500 font-medium">
                        {exam.TotalQuestions ? `${exam.TotalQuestions}+ Tests` : 'Explore Tests'} · Updated {new Date().getFullYear()}
                      </p>
                    </div>
                    {/* Icon box ab light gray hai */}
                    <div className="bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-slate-400 group-hover:text-slate-600 group-hover:bg-slate-100 transition-all duration-300">
                      <GraduationCap className="w-[18px] h-[18px]" />
                    </div>
                  </div>

                  {/* Explore Button */}
                  <div className="text-[14px] font-semibold flex items-center gap-1.5 text-[#FF9F1C] group-hover:gap-2.5 transition-all duration-300">
                    Explore <span className="text-[18px] leading-none mb-0.5">&rsaquo;</span>
                  </div>
                </Link>
              );
            })}
          </div>
        )}

        {/* View All Button */}
        {!loading && !errorLog && exams.length > 0 && (
          <div className="mt-12 flex justify-center">
            <Link 
              to="/student/tests" 
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-slate-900 text-white font-semibold text-[15px] hover:bg-slate-800 transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
            >
              View All Exams
              <span className="text-[18px] leading-none mb-0.5">&rsaquo;</span>
            </Link>
          </div>
        )}

      </div>
    </section>
  );
}