import React, { useState } from 'react';
import { 
  ClipboardCheck, 
  Search, 
  Filter, 
  Save, 
  Download, 
  FileUp, 
  CheckCircle, 
  AlertCircle,
  User,
  GraduationCap
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const MarksUpload = () => {
  const [selectedCourse, setSelectedCourse] = useState('Advanced Physics Vintage');
  const [selectedTest, setSelectedTest] = useState('Mid-Term Assessment');
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // Mock student list for the selected test
  const [students, setStudents] = useState([
    { id: 'SCH-001', name: 'Aman Sharma', currentMarks: 85, maxMarks: 100, status: 'Graded' },
    { id: 'SCH-002', name: 'Isha Reddy', currentMarks: 92, maxMarks: 100, status: 'Graded' },
    { id: 'SCH-003', name: 'David Miller', currentMarks: '', maxMarks: 100, status: 'Pending' },
    { id: 'SCH-004', name: 'Suresh Varma', currentMarks: 78, maxMarks: 100, status: 'Graded' },
    { id: 'SCH-005', name: 'Meera Nair', currentMarks: '', maxMarks: 100, status: 'Pending' },
  ]);

  const handleMarkChange = (id, value) => {
    const numericValue = value === '' ? '' : Math.min(100, Math.max(0, parseInt(value) || 0));
    setStudents(prev => prev.map(s => 
      s.id === id ? { ...s, currentMarks: numericValue, status: numericValue !== '' ? 'Graded' : 'Pending' } : s
    ));
  };

  const handleSaveRegistry = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          
          {/* Header */}
          <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Merit Registry</h1>
              <p className="text-gray-500 font-sans italic mt-1">"Recording and aging the academic achievements of your scholars."</p>
            </div>
            <div className="flex gap-3">
              <button className="flex items-center gap-2 px-6 py-2.5 border-2 border-gray-200 text-gray-500 rounded-full font-bold font-sans text-sm hover:bg-white transition-all">
                <FileUp size={18} /> Bulk CSV
              </button>
              <button 
                onClick={handleSaveRegistry}
                className="flex items-center gap-2 bg-[#722F37] text-white px-8 py-2.5 rounded-full font-bold font-sans text-sm hover:bg-[#4A0E0E] transition-all shadow-lg"
              >
                <Save size={18} className="text-amber-400" /> Preserve Marks
              </button>
            </div>
          </header>

          {/* Selection Filters */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 font-sans">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Select Vintage</label>
              <select 
                className="w-full px-4 py-3 bg-white border border-red-50 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-[#722F37] font-bold text-[#4A0E0E]"
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
              >
                <option>Advanced Physics Vintage</option>
                <option>Pure Mathematics Reserve</option>
                <option>Calculus 101</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Assessment Label</label>
              <select 
                className="w-full px-4 py-3 bg-white border border-red-50 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-[#722F37] font-bold text-[#4A0E0E]"
                value={selectedTest}
                onChange={(e) => setSelectedTest(e.target.value)}
              >
                <option>Mid-Term Assessment</option>
                <option>Quantum Logic Quiz</option>
                <option>Final Synthesis</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Search Scholar</label>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="ID or Name..." 
                  className="w-full pl-12 pr-4 py-3 bg-white border border-red-50 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-[#722F37]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Marks Table */}
          <div className="bg-white rounded-[2rem] shadow-sm border border-red-50 overflow-hidden font-sans">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Scholar Details</th>
                  <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Merit Points (Marks)</th>
                  <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Scale</th>
                  <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Registry Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-red-50/20 transition-colors">
                    <td className="py-5 px-8">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-[#722F37]">
                          <User size={20} />
                        </div>
                        <div>
                          <div className="font-bold text-gray-900">{student.name}</div>
                          <div className="text-[10px] text-gray-400 font-bold tracking-tight">{student.id}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-8">
                      <input 
                        type="number"
                        value={student.currentMarks}
                        onChange={(e) => handleMarkChange(student.id, e.target.value)}
                        placeholder="--"
                        className="w-24 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none text-center font-black text-[#722F37]"
                      />
                    </td>
                    <td className="py-5 px-8">
                      <span className="text-gray-400 font-medium">/ {student.maxMarks}</span>
                    </td>
                    <td className="py-5 px-8 text-center">
                      <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${
                        student.status === 'Graded' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                      }`}>
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredStudents.length === 0 && (
              <div className="p-20 text-center text-gray-400 italic">
                No scholars matching your query were found in this cellar.
              </div>
            )}
          </div>

          {/* Footer Info */}
          <div className="mt-8 flex items-center justify-between font-sans">
             <div className="flex items-center gap-2 text-gray-400 text-sm">
                <AlertCircle size={16} />
                <span>Changes are not synchronized until you click <strong>Preserve Marks</strong>.</span>
             </div>
             <button className="flex items-center gap-2 text-[#722F37] font-bold text-sm hover:underline">
               <Download size={18} /> Export Registry (PDF)
             </button>
          </div>
        </div>
      </main>

      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right font-sans">
          <div className="bg-[#4A0E0E] text-white flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border border-amber-400/30">
            <CheckCircle className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm">Academic merits preserved successfully in the registry.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MarksUpload;