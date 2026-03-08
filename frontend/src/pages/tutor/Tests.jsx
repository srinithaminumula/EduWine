import React, { useState } from 'react';
import { 
  BookOpen, 
  Plus, 
  Trash2, 
  Save, 
  Clock, 
  FileText, 
  CheckCircle,
  HelpCircle,
  ChevronDown,
  Settings,
  ShieldCheck
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const TestsUpload = () => {
  const [selectedCourse, setSelectedCourse] = useState('Advanced Physics Vintage');
  const [testTitle, setTestTitle] = useState('');
  const [duration, setDuration] = useState(45);
  const [showSuccess, setShowSuccess] = useState(false);

  // Initial Question State
  const [questions, setQuestions] = useState([
    {
      id: 1,
      questionText: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    }
  ]);

  const addQuestion = () => {
    setQuestions([...questions, {
      id: Date.now(),
      questionText: '',
      options: ['', '', '', ''],
      correctAnswer: 0
    }]);
  };

  const removeQuestion = (id) => {
    if (questions.length > 1) {
      setQuestions(questions.filter(q => q.id !== id));
    }
  };

  const handleQuestionChange = (id, field, value, optIndex = null) => {
    setQuestions(questions.map(q => {
      if (q.id === id) {
        if (optIndex !== null) {
          const newOptions = [...q.options];
          newOptions[optIndex] = value;
          return { ...q, options: newOptions };
        }
        return { ...q, [field]: value };
      }
      return q;
    }));
  };

  const handlePublishTest = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          
          {/* Header */}
          <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Assessment Architect</h1>
              <p className="text-gray-500 font-sans italic mt-1">"Crafting challenging merits to validate student scholarship."</p>
            </div>
            <div className="flex items-center gap-4 bg-white px-6 py-2 rounded-2xl border border-red-50 shadow-sm">
               <div className="flex items-center gap-2 text-[#722F37] font-sans font-bold text-sm border-r pr-4">
                  <Clock size={16} /> {duration} Mins
               </div>
               <div className="text-[#722F37] font-sans font-bold text-sm">
                  {questions.length} Questions
               </div>
            </div>
          </header>

          <form onSubmit={handlePublishTest} className="max-w-5xl space-y-8 font-sans">
            
            {/* Test Configuration */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-red-50 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2">
                <label className="block text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Test Title / Label</label>
                <input 
                  type="text" 
                  value={testTitle}
                  onChange={(e) => setTestTitle(e.target.value)}
                  placeholder="e.g. Quantum Mechanics Mid-Term Synthesis"
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none font-bold"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-black text-gray-400 uppercase tracking-[0.2em] mb-3">Time Limit (Mins)</label>
                <input 
                  type="number" 
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none text-center font-black text-[#722F37]"
                  required
                />
              </div>
            </div>

            {/* Questions Builder */}
            <div className="space-y-6">
              {questions.map((q, index) => (
                <div key={q.id} className="bg-white rounded-[2rem] p-8 shadow-sm border border-red-50 relative group">
                   <div className="flex items-center justify-between mb-6">
                      <span className="w-10 h-10 rounded-xl bg-red-50 text-[#722F37] flex items-center justify-center font-black text-sm border border-red-100">
                         {index + 1}
                      </span>
                      <button 
                        type="button" 
                        onClick={() => removeQuestion(q.id)}
                        className="text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                      >
                         <Trash2 size={20} />
                      </button>
                   </div>

                   <div className="mb-6">
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Inquiry Text</label>
                      <textarea 
                        value={q.questionText}
                        onChange={(e) => handleQuestionChange(q.id, 'questionText', e.target.value)}
                        placeholder="State your question clearly..."
                        className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-1 focus:ring-[#722F37] resize-none italic"
                        rows={2}
                        required
                      />
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {q.options.map((opt, optIdx) => (
                        <div key={optIdx} className="flex items-center gap-3 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                           <input 
                              type="radio" 
                              name={`correct-${q.id}`} 
                              checked={q.correctAnswer === optIdx}
                              onChange={() => handleQuestionChange(q.id, 'correctAnswer', optIdx)}
                              className="w-4 h-4 text-[#722F37] focus:ring-[#722F37]"
                           />
                           <input 
                              type="text" 
                              value={opt}
                              onChange={(e) => handleQuestionChange(q.id, 'options', e.target.value, optIdx)}
                              placeholder={`Option ${String.fromCharCode(65 + optIdx)}`}
                              className="bg-transparent border-none outline-none w-full text-sm font-medium"
                              required
                           />
                        </div>
                      ))}
                   </div>
                </div>
              ))}
            </div>

            {/* Bottom Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-6">
               <button 
                  type="button" 
                  onClick={addQuestion}
                  className="flex items-center gap-2 px-8 py-3 border-2 border-dashed border-[#722F37] text-[#722F37] rounded-full font-bold hover:bg-red-50 transition-all w-full sm:w-auto"
               >
                  <Plus size={20} /> Append Question
               </button>

               <div className="flex items-center gap-4 w-full sm:w-auto">
                  <button type="button" className="px-8 py-3 text-gray-400 font-bold hover:text-[#722F37]">Save as Draft</button>
                  <button 
                    type="submit"
                    className="flex-1 sm:flex-none flex items-center justify-center gap-2 bg-[#722F37] text-white px-10 py-4 rounded-full font-bold shadow-xl hover:bg-[#4A0E0E] transition-all"
                  >
                    <ShieldCheck size={20} className="text-amber-400" />
                    Deploy Assessment
                  </button>
               </div>
            </div>

          </form>
        </div>
      </main>

      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right font-sans">
          <div className="bg-[#4A0E0E] text-white flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border border-amber-400/30">
            <CheckCircle className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm">Assessment published to the student cellar.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TestsUpload;