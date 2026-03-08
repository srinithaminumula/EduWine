import { useState, useEffect } from 'react';
import { 
  Timer, 
  ShieldCheck, 
  ChevronRight, 
  ChevronLeft, 
  AlertCircle, 
  CheckCircle,
  FileText,
  HelpCircle,
  RefreshCw
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const OnlineTest = () => {
  const navigate = useNavigate();
  const { testId } = useParams(); // 🍷 Retrieves ID from URL
  const { token } = useAuth();
  
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [timeLeft, setTimeLeft] = useState(1800); // 30 minutes in seconds
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [score, setScore] = useState(null);

  // 🍷 Real Registry Synchronization
  useEffect(() => {
    const fetchAssessment = async () => {
      try {
        const res = await axios.get(`http://localhost:3000/api/student/test/${testId || 1}/questions`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setQuestions(res.data);
      } catch (err) {
        console.error("Inquiry bank access failed:", err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchAssessment();
  }, [token, testId]);

  // Timer Logic
  useEffect(() => {
    if (timeLeft <= 0) {
      handleFinalSubmit(true); // Auto-submit on zero
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  const handleSelect = (qId, optionIdx) => {
    // 🍷 Map index 0,1,2,3 to A,B,C,D for the merit validation
    const optionLetter = String.fromCharCode(65 + optionIdx);
    setAnswers({ ...answers, [qId]: optionLetter });
  };

  const handleFinalSubmit = async (isAuto = false) => {
    if (!isAuto && !window.confirm("Do you wish to submit your academic synthesis to the registry?")) return;

    try {
      const res = await axios.post('http://localhost:3000/api/student/test/submit', {
        testId: testId || 1,
        answers: answers
      }, { headers: { Authorization: `Bearer ${token}` } });
      
      setScore(res.data.score);
      setIsSubmitted(true);
    } catch (err) {
      alert("Synthesis submission failed. Please check your cellar connection.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#FDF2F2]">
        <RefreshCw className="animate-spin text-[#722F37]" size={48} />
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
        <Sidebar />
        <main className="flex-1 md:ml-64 p-4 md:p-8 flex items-center justify-center">
          <div className="bg-white rounded-[3rem] p-12 shadow-2xl border border-red-50 text-center max-w-lg animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold text-[#4A0E0E] mb-2">Assessment Archived</h2>
            <div className="text-4xl font-black text-[#722F37] mb-4">{score} Merits</div>
            <p className="text-gray-500 font-sans italic mb-8">
              "Your answers have been synchronized with the Merit Registry. Your performance has been graded."
            </p>
            <button 
              onClick={() => navigate('/student/dashboard')}
              className="bg-[#722F37] text-white px-10 py-4 rounded-full font-bold font-sans uppercase tracking-widest text-xs hover:bg-[#4A0E0E] transition-all"
            >
              Return to Terminal
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0 max-w-5xl mx-auto">
          
          <header className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6 bg-[#4A0E0E] p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <p className="text-amber-400 text-[10px] font-black uppercase tracking-[0.3em] mb-1">Active Assessment</p>
              <h1 className="text-2xl md:text-3xl font-bold">Quantum Logic & Merit Synthesis</h1>
              <p className="text-white/60 font-sans text-xs italic text-amber-50">Advanced Physics Vintage</p>
            </div>
            
            <div className="relative z-10 flex items-center gap-4 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/10">
               <Timer className={`${timeLeft < 300 ? 'text-red-400 animate-pulse' : 'text-amber-400'}`} />
               <span className="text-2xl font-black font-sans tabular-nums">
                 {formatTime(timeLeft)}
               </span>
            </div>
            <FileText className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 -rotate-12" />
          </header>

          <div className="flex flex-wrap gap-2 mb-8 bg-white p-4 rounded-2xl border border-red-50 shadow-sm">
            {questions.map((q, idx) => (
              <button
                key={q.id}
                onClick={() => setCurrentQuestion(idx)}
                className={`w-10 h-10 rounded-xl font-sans font-bold text-xs transition-all ${
                  currentQuestion === idx 
                  ? 'bg-[#722F37] text-white shadow-lg scale-110' 
                  : answers[q.id] 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-gray-50 text-gray-400 hover:bg-red-50'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          {questions.length > 0 && (
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-red-50 relative">
              <div className="flex items-center gap-2 text-[#722F37] font-black uppercase tracking-[0.2em] text-[10px] mb-6">
                 <HelpCircle size={14} /> Inquiry {currentQuestion + 1} of {questions.length}
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-[#4A0E0E] leading-relaxed mb-10">
                {questions[currentQuestion].questionText}
              </h2>

              <div className="grid grid-cols-1 gap-4 font-sans text-sm md:text-base">
                {['optionA', 'optionB', 'optionC', 'optionD'].map((key, idx) => (
                  <button
                    key={key}
                    onClick={() => handleSelect(questions[currentQuestion].id, idx)}
                    className={`flex items-center gap-4 p-6 rounded-2xl border-2 transition-all text-left ${
                      answers[questions[currentQuestion].id] === String.fromCharCode(65 + idx)
                      ? 'border-[#722F37] bg-red-50/50 shadow-md translate-x-2'
                      : 'border-gray-50 bg-gray-50/30 hover:border-red-100 hover:bg-white'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs ${
                      answers[questions[currentQuestion].id] === String.fromCharCode(65 + idx) ? 'bg-[#722F37] text-white' : 'bg-white text-gray-300 border border-gray-100'
                    }`}>
                      {String.fromCharCode(65 + idx)}
                    </div>
                    <span className={`font-bold ${answers[questions[currentQuestion].id] === String.fromCharCode(65 + idx) ? 'text-[#722F37]' : 'text-gray-600'}`}>
                      {questions[currentQuestion][key]}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 px-4">
             <div className="flex gap-4">
               <button 
                onClick={() => setCurrentQuestion(prev => Math.max(0, prev - 1))}
                disabled={currentQuestion === 0}
                className="flex items-center gap-2 font-sans font-bold text-gray-400 hover:text-[#722F37] disabled:opacity-30"
               >
                 <ChevronLeft size={20} /> Previous
               </button>
               <button 
                onClick={() => setCurrentQuestion(prev => Math.min(questions.length - 1, prev + 1))}
                disabled={currentQuestion === questions.length - 1}
                className="flex items-center gap-2 font-sans font-bold text-gray-400 hover:text-[#722F37] disabled:opacity-30"
               >
                 Next <ChevronRight size={20} />
               </button>
             </div>

             <div className="flex items-center gap-6 w-full sm:w-auto">
               <div className="flex items-center gap-2 text-amber-600 text-[10px] font-black uppercase tracking-widest italic">
                  <ShieldCheck size={14} /> Integrity Mode Active
               </div>
               <button 
                onClick={() => handleFinalSubmit(false)}
                className="flex-1 sm:flex-none bg-[#722F37] text-white px-12 py-4 rounded-full font-bold shadow-xl hover:bg-[#4A0E0E] transition-all font-sans uppercase tracking-widest text-sm"
               >
                 Submit Synthesis
               </button>
             </div>
          </div>

          <div className="mt-12 flex items-center justify-center gap-2 text-gray-400 text-xs font-sans italic border-t border-red-50 pt-8">
             <AlertCircle size={14} /> 
             Do not refresh this page. Progress is cached locally but submission requires a stable cellar connection.
          </div>

        </div>
      </main>
    </div>
  );
};

export default OnlineTest;