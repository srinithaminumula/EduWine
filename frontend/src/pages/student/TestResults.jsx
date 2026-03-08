import { useState, useEffect } from 'react';
import { 
  FileBarChart, 
  Award, 
  TrendingUp, 
  ChevronRight, 
  Download, 
  CheckCircle, 
  Star,
  Search,
  Calendar,
  BookOpen,
  RefreshCw
} from 'lucide-react';
import axios from 'axios';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const TestResults = () => {
  const { token } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🍷 Real-time Merit Synchronization
  useEffect(() => {
    const fetchMeritRecords = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/student/marks', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setResults(res.data);
      } catch (err) {
        console.error("Failed to retrieve academic collection:", err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchMeritRecords();
  }, [token]);

  // Dynamic Statistics Calculation
  const stats = {
    overallGPA: results.length > 0 
      ? (results.reduce((acc, curr) => acc + curr.score, 0) / (results.length * 20)).toFixed(1) 
      : '0.0',
    testsTaken: results.length,
    highestMerit: results.length > 0 
      ? `${Math.max(...results.map(r => r.score))}%` 
      : '0%',
    completionRate: '100%'
  };

  const filteredResults = results.filter(res => 
    res.testName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    res.vintage.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#FDF2F2]">
        <RefreshCw className="animate-spin text-[#722F37]" size={48} />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0 max-w-6xl mx-auto">
          
          {/* Header */}
          <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Merit Registry</h1>
              <p className="text-gray-500 font-sans italic mt-1">"The formal record of your academic maturation and achievements."</p>
            </div>
          </header>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 font-sans">
            {[
              { label: 'Overall GPA', val: stats.overallGPA, icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
              { label: 'Assessments', val: stats.testsTaken, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Peak Merit', val: stats.highestMerit, icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
              { label: 'Completion', val: stats.completionRate, icon: Award, color: 'text-[#722F37]', bg: 'bg-red-50' },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-3xl p-6 border border-red-50 shadow-sm hover:shadow-md transition-all">
                <div className={`w-10 h-10 ${stat.bg} ${stat.color} rounded-xl flex items-center justify-center mb-4`}>
                  <stat.icon size={20} />
                </div>
                <div className="text-2xl font-black text-[#4A0E0E]">{stat.val}</div>
                <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Search & Results Table */}
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-red-50 overflow-hidden font-sans">
            <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
               <h3 className="text-xl font-bold text-[#4A0E0E] font-serif">Transcript History</h3>
               <div className="relative w-full md:w-72">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                  <input 
                    type="text" 
                    placeholder="Search records..." 
                    className="w-full pl-10 pr-4 py-2 bg-gray-50 border-none rounded-xl text-sm focus:ring-1 focus:ring-[#722F37] outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
               </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Reference</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Assessment & Vintage</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Merit Score</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Grade</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredResults.map((res) => (
                    <tr key={res.reference} className="hover:bg-red-50/20 transition-colors group">
                      <td className="py-5 px-8">
                        <span className="text-xs font-bold text-gray-400 group-hover:text-[#722F37] transition-colors">{res.reference}</span>
                      </td>
                      <td className="py-5 px-8">
                        <div className="font-bold text-gray-900 group-hover:text-[#722F37] transition-colors">{res.testName}</div>
                        <div className="text-[10px] text-[#722F37] font-bold uppercase italic tracking-tighter">{res.vintage}</div>
                      </td>
                      <td className="py-5 px-8 text-center">
                        <div className="inline-flex flex-col">
                           <span className="text-lg font-black text-[#4A0E0E]">{res.score}</span>
                           <span className="text-[10px] text-gray-400 font-bold">/ 100</span>
                        </div>
                      </td>
                      <td className="py-5 px-8 text-center">
                        <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                          res.grade === 'DISTINCTION' 
                          ? 'bg-amber-50 text-amber-700 border-amber-100' 
                          : 'bg-red-50 text-[#722F37] border-red-100'
                        }`}>
                          {res.grade}
                        </span>
                      </td>
                      <td className="py-5 px-8 text-right font-bold text-gray-400 text-sm">
                        {res.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredResults.length === 0 && (
              <div className="p-20 text-center text-gray-400 italic font-serif">
                No merit records were found in the current selection.
              </div>
            )}
          </div>

          {/* Verification Badge */}
          <div className="mt-8 flex items-center justify-center gap-2 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
             <CheckCircle size={14} className="text-green-500" /> ALL RECORDS ARE DIGITALLY DECANTED AND VERIFIED BY THE EDUWINE REGISTRAR.
          </div>
        </div>
      </main>
    </div>
  );
};

export default TestResults;