// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import {
//     Clock,
//     BookOpen,
//     Trophy,
//     Shield,
//     FileText,
//     Target,
//     Sparkles,
//     Activity,
//     Lightbulb,
//     Zap,
//     LayoutTemplate
// } from 'lucide-react';

// const ExamInstruction = () => {
//     const navigate = useNavigate();

//     return (
//         <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 p-6 lg:p-10">
//             <div className="max-w-[900px] mx-auto">
//                 {/* Breadcrumb */}
//                 <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8">
//                     <button onClick={() => navigate(-1)} className="hover:text-[#F5A524] transition-colors">
//                         Exams
//                     </button>
//                     <span>/</span>
//                     <span className="text-slate-800">SSC CGL: General Intelligence</span>
//                 </div>

//                 {/* Header */}
//                 <div className="flex flex-col items-center text-center mb-10">
//                     <div className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold text-red-500 uppercase tracking-widest mb-4 border border-red-100">
//                         <Target className="h-3 w-3" strokeWidth={2.5} />
//                         Medium Level
//                     </div>
//                     <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
//                         SSC CGL: General Intelligence
//                     </h1>
//                     <p className="text-slate-500 text-sm md:text-base max-w-xl font-medium">
//                         SSC CGL Tier-1 pattern General Intelligence & Reasoning section
//                     </p>
//                 </div>

//                 {/* Main Card */}
//                 <div className="bg-white rounded-[24px] p-6 md:p-8 shadow-sm border border-slate-200 mb-8">
//                     {/* Stats Grid */}
//                     <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
//                         <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-[16px]">
//                             <Clock className="h-6 w-6 text-[#F5A524] mb-2.5" />
//                             <span className="text-xl font-extrabold text-slate-800">20 minutes</span>
//                             <span className="text-xs font-semibold text-slate-400 mt-0.5">Duration</span>
//                         </div>
//                         <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-[16px]">
//                             <BookOpen className="h-6 w-6 text-blue-500 mb-2.5" />
//                             <span className="text-xl font-extrabold text-slate-800">25</span>
//                             <span className="text-xs font-semibold text-slate-400 mt-0.5">Questions</span>
//                         </div>
//                         <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-[16px]">
//                             <Trophy className="h-6 w-6 text-purple-500 mb-2.5" />
//                             <span className="text-xl font-extrabold text-slate-800">100</span>
//                             <span className="text-xs font-semibold text-slate-400 mt-0.5">Total Marks</span>
//                         </div>
//                         <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-[16px]">
//                             <Shield className="h-6 w-6 text-emerald-500 mb-2.5" />
//                             <span className="text-xl font-extrabold text-slate-800">Free</span>
//                             <span className="text-xs font-semibold text-slate-400 mt-0.5">No Cost</span>
//                         </div>
//                     </div>

//                     <div className="mb-6">
//                         <h3 className="text-sm font-bold text-slate-800">Subjects Covered:</h3>
//                     </div>

//                     {/* Instructions Box */}
//                     <div className="bg-slate-50 rounded-[16px] p-6 mb-8 border border-slate-100">
//                         <div className="flex items-center gap-2 mb-4">
//                             <FileText className="h-5 w-5 text-rose-500" />
//                             <h3 className="font-bold text-slate-800">Exam Instructions</h3>
//                         </div>
//                         <ul className="space-y-3 text-sm font-medium text-slate-600 list-disc pl-5 marker:text-[#F5A524]">
//                             <li>This is a timed exam. Timer will start when you begin.</li>
//                             <li>You can navigate between questions freely using the question palette.</li>
//                             <li>Your answers are auto-saved every second. No need to manually save.</li>
//                             <li>You can mark questions for review and come back to them later.</li>
//                             <li>Results will be displayed immediately after submission.</li>
//                             <li>Once submitted, you cannot change your answers.</li>
//                         </ul>
//                     </div>

//                     {/* Buttons */}
//                     <div className="flex flex-col sm:flex-row gap-4">
//                         <button
//                             onClick={() =>
//                                 navigate(`/exam/take`)
//                             }
//                             className="flex-1 bg-[#F5A524] text-white py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:bg-[#e0931d] shadow-sm shadow-[#F5A524]/20 active:scale-[0.98]"
//                         >
//                             <LayoutTemplate className="h-4 w-4" />
//                             Start Exam Now 
//                         </button>
//                         <button
//                             onClick={() => navigate(-1)}
//                             className="flex-1 bg-white border border-slate-200 text-slate-700 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98]">
//                             Browse All Exams
//                         </button>
//                     </div>
//                 </div>

//                 {/* Purple AI Banner */}
//                 <div className="bg-[#F5F3FF] border border-[#EBE5FF] rounded-[24px] p-6 md:p-8 mb-8 flex flex-col md:flex-row gap-6 items-start shadow-sm">
//                     <div className="bg-[#8B5CF6] text-white p-3 rounded-[14px] shrink-0 shadow-sm shadow-purple-500/20">
//                         <Sparkles className="h-6 w-6" />
//                     </div>
//                     <div>
//                         <h3 className="text-base font-extrabold text-slate-900 mb-4">
//                             AI is your study buddy &mdash; built into every exam
//                         </h3>
//                         <ul className="space-y-3 text-[13px] font-medium leading-relaxed">
//                             <li className="flex items-start gap-3 text-slate-600">
//                                 <Lightbulb className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" strokeWidth={3} />
//                                 <p>
//                                     <strong className="text-slate-900 font-bold">AI hints when you're stuck</strong> &mdash; directional guidance that helps you think through the question without giving away the answer
//                                 </p>
//                             </li>
//                             <li className="flex items-start gap-3 text-slate-600">
//                                 <Zap className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" strokeWidth={3} />
//                                 <p>
//                                     <strong className="text-slate-900 font-bold">Instant AI explanations</strong> after every answer &mdash; concept, step-by-step solution, and the common mistake to avoid
//                                 </p>
//                             </li>
//                             <li className="flex items-start gap-3 text-slate-600">
//                                 <Activity className="h-4 w-4 text-[#8B5CF6] shrink-0 mt-0.5" strokeWidth={3} />
//                                 <p>
//                                     <strong className="text-slate-900 font-bold">AI-driven performance analysis</strong> after submission &mdash; pinpoints weak topics, ranks priorities, suggests what to study next
//                                 </p>
//                             </li>
//                         </ul>
//                     </div>
//                 </div>

//                 {/* Feature Cards */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12">
//                     <div className="bg-white p-6 rounded-[20px] border border-slate-200 text-center shadow-sm flex flex-col items-center transition-transform hover:-translate-y-1">
//                         <div className="bg-red-50 text-red-500 p-3.5 rounded-2xl mb-4 border border-red-100">
//                             <Target className="h-6 w-6" />
//                         </div>
//                         <h4 className="font-extrabold text-slate-900 mb-2">Real Exam Pattern</h4>
//                         <p className="text-xs font-medium text-slate-500 leading-relaxed">
//                             Questions follow the exact pattern and difficulty of actual exams
//                         </p>
//                     </div>

//                     <div className="bg-white p-6 rounded-[20px] border border-slate-200 text-center shadow-sm flex flex-col items-center transition-transform hover:-translate-y-1">
//                         <div className="bg-emerald-50 text-emerald-500 p-3.5 rounded-2xl mb-4 border border-emerald-100">
//                             <Clock className="h-6 w-6" />
//                         </div>
//                         <h4 className="font-extrabold text-slate-900 mb-2">Timed Practice</h4>
//                         <p className="text-xs font-medium text-slate-500 leading-relaxed">
//                             Practice with real exam time limits to improve speed and accuracy
//                         </p>
//                     </div>

//                     <div className="bg-white p-6 rounded-[20px] border border-slate-200 text-center shadow-sm flex flex-col items-center transition-transform hover:-translate-y-1">
//                         <div className="bg-purple-50 text-purple-500 p-3.5 rounded-2xl mb-4 border border-purple-100">
//                             <Activity className="h-6 w-6" />
//                         </div>
//                         <h4 className="font-extrabold text-slate-900 mb-2">Instant Results</h4>
//                         <p className="text-xs font-medium text-slate-500 leading-relaxed">
//                             Get detailed performance analysis and scores immediately after submission
//                         </p>
//                     </div>
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default ExamInstruction;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Clock,
    BookOpen,
    Trophy,
    Shield,
    FileText,
    Target,
    Sparkles,
    Activity,
    Lightbulb,
    Zap,
    LayoutTemplate,
    Loader2
} from 'lucide-react';

const ExamInstruction = () => {
    const navigate = useNavigate();

    // Test data aur loading state
    const [testData, setTestData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // TODO: Yaha par apni actual API call function ko call karein. 
        // Example: getTestDetailsById(testId) ya getMockTestList()
        const fetchTestDetails = async () => {
            try {
                // Aapka diya hua dummy JSON response
                const res = {
                    "code": 200,
                    "message": "Tests fetched successfully",
                    "data": {
                        "tests": [
                            {
                                "TestId": 23,
                                "TestName": "Maha TET Test",
                                "TestType": "Mock Test",
                                "ExamId": 18,
                                "Duration": 150,
                                "Attempts": 999,
                                "Description": "Maha TET",
                                "Tags": "TET",
                                "noOfQuestions": 150,
                                "marksPerQuestion": 1,
                                "negativeMarks": 0,
                                "languages": "Marathi",
                                "isShuffle": true,
                                "isAnswerShuffle": true,
                                "isAllowReview": true,
                                "isShowWarningTimer": true,
                                "isDisableRightClick": true,
                                "isDeleted": false,
                                "addedOn": "2026-06-30T05:41:51.000Z"
                            }
                        ],
                        "total": 1,
                        "page": 1,
                        "pageSize": 12
                    }
                };

                // JSON se test data nikal kar state me set karna
                if (res.code === 200 && res.data?.tests?.length > 0) {
                    setTestData(res.data.tests[0]);
                }
            } catch (error) {
                console.error("Error fetching test details:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTestDetails();
    }, []);

    // Jab tak data load ho raha hai, tab tak Loader dikhayenge
    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
                <Loader2 className="h-10 w-10 animate-spin text-[#F5A524]" />
            </div>
        );
    }

    // Agar kisi reason se testData nahi milta hai
    if (!testData) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[#F8FAFC]">
                <div className="text-slate-500 font-semibold text-lg">Test details not found.</div>
            </div>
        );
    }

    // Total marks calculation
    const totalMarks = (testData.noOfQuestions || 0) * (testData.marksPerQuestion || 1);

    return (
        <div className="min-h-screen bg-[#F8FAFC] font-sans text-slate-800 p-6 lg:p-10">
            <div className="max-w-[900px] mx-auto">

                {/* Breadcrumb - Dynamic */}
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-8">
                    <button onClick={() => navigate(-1)} className="hover:text-[#F5A524] transition-colors">
                        Exams
                    </button>
                    <span>/</span>
                    <span className="text-slate-800">{testData.TestName}</span>
                </div>

                {/* Header - Dynamic */}
                <div className="flex flex-col items-center text-center mb-10">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold text-red-500 uppercase tracking-widest mb-4 border border-red-100">
                        <Target className="h-3 w-3" strokeWidth={2.5} />
                        {testData.TestType || "Mock Test"}
                    </div>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
                        {testData.TestName}
                    </h1>
                    <p className="text-slate-500 text-sm md:text-base max-w-xl font-medium">
                        {testData.Description || "Complete the test within the given time duration."}
                    </p>
                </div>

                {/* Main Card */}
                <div className="bg-white rounded-[24px] p-6 md:p-8 shadow-sm border border-slate-200 mb-8">

                    {/* Stats Grid - Dynamic */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-[16px]">
                            <Clock className="h-6 w-6 text-[#F5A524] mb-2.5" />
                            <span className="text-xl font-extrabold text-slate-800">{testData.Duration} min</span>
                            <span className="text-xs font-semibold text-slate-400 mt-0.5">Duration</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-[16px]">
                            <BookOpen className="h-6 w-6 text-blue-500 mb-2.5" />
                            <span className="text-xl font-extrabold text-slate-800">{testData.noOfQuestions}</span>
                            <span className="text-xs font-semibold text-slate-400 mt-0.5">Questions</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-[16px]">
                            <Trophy className="h-6 w-6 text-purple-500 mb-2.5" />
                            <span className="text-xl font-extrabold text-slate-800">{totalMarks}</span>
                            <span className="text-xs font-semibold text-slate-400 mt-0.5">Total Marks</span>
                        </div>
                        <div className="flex flex-col items-center justify-center p-5 bg-slate-50 rounded-[16px]">
                            <Shield className="h-6 w-6 text-emerald-500 mb-2.5" />
                            <span className="text-xl font-extrabold text-slate-800">Free</span>
                            <span className="text-xs font-semibold text-slate-400 mt-0.5">No Cost</span>
                        </div>
                    </div>

                    <div className="mb-6">
                        <h3 className="text-sm font-bold text-slate-800">Subjects Covered: {testData.Tags}</h3>
                    </div>

                    {/* Instructions Box - Dynamic Rules */}
                    <div className="bg-slate-50 rounded-[16px] p-6 mb-8 border border-slate-100">
                        <div className="flex items-center gap-2 mb-4">
                            <FileText className="h-5 w-5 text-rose-500" />
                            <h3 className="font-bold text-slate-800">Exam Instructions</h3>
                        </div>
                        <ul className="space-y-3 text-sm font-medium text-slate-600 list-disc pl-5 marker:text-[#F5A524]">
                            <li>This is a timed exam of <strong>{testData.Duration} minutes</strong>. The timer will start when you begin.</li>
                            <li>There are a total of <strong>{testData.noOfQuestions} questions</strong> carrying {testData.marksPerQuestion} mark(s) each.</li>
                            {testData.negativeMarks > 0 ? (
                                <li>This test has negative marking. <strong>{testData.negativeMarks} marks</strong> will be deducted for each wrong answer.</li>
                            ) : (
                                <li>There is <strong>no negative marking</strong> in this test.</li>
                            )}
                            {testData.languages && (
                                <li>The test language is available in <strong>{testData.languages}</strong>.</li>
                            )}
                            <li>You can navigate between questions freely using the question palette.</li>
                            <li>Results will be displayed immediately after submission. Once submitted, you cannot change your answers.</li>
                        </ul>
                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button
                            onClick={() => navigate(`/exam/take?testId=${testData.TestId}&examId=${testData.ExamId}`)}
                            className="flex-1 bg-[#F5A524] text-white py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:bg-[#e0931d] shadow-sm shadow-[#F5A524]/20 active:scale-[0.98]"
                        >
                            <LayoutTemplate className="h-4 w-4" />
                            Start Exam Now
                        </button>
                        <button
                            onClick={() => navigate(-1)}
                            className="flex-1 bg-white border border-slate-200 text-slate-700 py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all hover:bg-slate-50 hover:border-slate-300 active:scale-[0.98]">
                            Browse All Exams
                        </button>
                    </div>
                </div>



                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12">
                    <div className="bg-white p-6 rounded-[20px] border border-slate-200 text-center shadow-sm flex flex-col items-center transition-transform hover:-translate-y-1">
                        <div className="bg-red-50 text-red-500 p-3.5 rounded-2xl mb-4 border border-red-100">
                            <Target className="h-6 w-6" />
                        </div>
                        <h4 className="font-extrabold text-slate-900 mb-2">Real Exam Pattern</h4>
                        <p className="text-xs font-medium text-slate-500 leading-relaxed">
                            Questions follow the exact pattern and difficulty of actual exams
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-[20px] border border-slate-200 text-center shadow-sm flex flex-col items-center transition-transform hover:-translate-y-1">
                        <div className="bg-emerald-50 text-emerald-500 p-3.5 rounded-2xl mb-4 border border-emerald-100">
                            <Clock className="h-6 w-6" />
                        </div>
                        <h4 className="font-extrabold text-slate-900 mb-2">Timed Practice</h4>
                        <p className="text-xs font-medium text-slate-500 leading-relaxed">
                            Practice with real exam time limits to improve speed and accuracy
                        </p>
                    </div>

                    <div className="bg-white p-6 rounded-[20px] border border-slate-200 text-center shadow-sm flex flex-col items-center transition-transform hover:-translate-y-1">
                        <div className="bg-purple-50 text-purple-500 p-3.5 rounded-2xl mb-4 border border-purple-100">
                            <Activity className="h-6 w-6" />
                        </div>
                        <h4 className="font-extrabold text-slate-900 mb-2">Instant Results</h4>
                        <p className="text-xs font-medium text-slate-500 leading-relaxed">
                            Get detailed performance analysis and scores immediately after submission
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ExamInstruction;

