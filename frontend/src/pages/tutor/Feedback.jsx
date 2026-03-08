import { useState, useMemo } from 'react';
import { 
  BarChart3, 
  Star, 
  MessageSquare, 
  ThumbsUp, 
  TrendingUp, 
  Users, 
  Filter,
  Search,
  Quote
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const FeedbackAnalysis = () => {
  const [filterCourse, setFilterCourse] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock Feedback Data for EduWine Tutors
  const [feedbacks] = useState([
    {
      id: 1,
      studentName: 'Aman Sharma',
      course: 'Advanced Physics Vintage',
      rating: 5,
      date: '2026-03-01',
      comment: 'The depth of the lecture on Quantum Mechanics was exceptional. Truly aged knowledge delivered with modern clarity.',
      sentiment: 'Positive',
      avatar: 'AS'
    },
    {
      id: 2,
      studentName: 'Isha Reddy',
      course: 'Pure Mathematics Reserve',
      rating: 4,
      date: '2026-02-28',
      comment: 'Great material, but the online test difficulty was a bit high for a 45-minute window.',
      sentiment: 'Neutral',
      avatar: 'IR'
    },
    {
      id: 3,
      studentName: 'David Miller',
      course: 'Calculus 101',
      rating: 5,
      date: '2026-02-25',
      comment: 'Best tutor for Calculus. The visual aids provided in the materials upload are life-savers.',
      sentiment: 'Positive',
      avatar: 'DM'
    }
  ]);

  const courses = ['all', 'Advanced Physics Vintage', 'Pure Mathematics Reserve', 'Calculus 101'];

  const stats = useMemo(() => ({
    averageRating: 4.8,
    totalReviews: feedbacks.length,
    positiveSentiment: '92%',
    activeStudents: 245
  }), [feedbacks]);

  const filteredFeedback = feedbacks.filter(f => 
    (filterCourse === 'all' || f.course === filterCourse) &&
    (f.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || f.comment.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          
          {/* Header */}
          <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Feedback Analysis</h1>
              <p className="text-gray-500 font-sans italic mt-1">"Analyzing the resonance of your pedagogy in the student cellar."</p>
            </div>
            <div className="flex items-center gap-3 bg-white p-2 rounded-2xl shadow-sm border border-red-50">
               <TrendingUp className="text-green-500 w-5 h-5" />
               <span className="text-sm font-bold text-gray-700 font-sans">+4% Satisfaction this month</span>
            </div>
          </header>

          {/* Key Metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 font-sans">
            {[
              { label: 'Chancellor Rating', val: stats.averageRating, icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
              { label: 'Total Testimonials', val: stats.totalReviews, icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-50' },
              { label: 'Positive Sentiment', val: stats.positiveSentiment, icon: ThumbsUp, color: 'text-green-600', bg: 'bg-green-50' },
              { label: 'Scholars Engaged', val: stats.activeStudents, icon: Users, color: 'text-[#722F37]', bg: 'bg-red-50' },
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

          {/* Filtering Section */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-red-50 mb-8 font-sans flex flex-col md:flex-row gap-4 justify-between items-center">
             <div className="relative w-full md:w-96">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Search sentiment keywords..." 
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
             </div>
             <div className="flex items-center gap-3 w-full md:w-auto">
                <Filter size={18} className="text-gray-400" />
                <select 
                  className="flex-1 md:w-64 px-4 py-3 bg-red-50 border-none rounded-2xl text-[#722F37] font-bold text-sm outline-none cursor-pointer"
                  value={filterCourse}
                  onChange={(e) => setFilterCourse(e.target.value)}
                >
                  {courses.map(c => <option key={c} value={c}>{c === 'all' ? 'All Vintages' : c}</option>)}
                </select>
             </div>
          </div>

          {/* Feedback List */}
          <div className="space-y-6">
            {filteredFeedback.map((item) => (
              <div key={item.id} className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-red-50 hover:shadow-xl transition-all group">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#722F37] to-[#4A0E0E] flex items-center justify-center text-amber-400 text-xl font-bold shadow-lg">
                      {item.avatar}
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">{item.studentName}</h3>
                        <p className="text-xs text-[#722F37] font-black uppercase tracking-widest">{item.course}</p>
                      </div>
                      <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={12} fill={i < item.rating ? '#f59e0b' : 'none'} className={i < item.rating ? 'text-amber-500' : 'text-gray-300'} />
                        ))}
                        <span className="text-xs font-black text-amber-700 ml-1">{item.rating}.0</span>
                      </div>
                    </div>

                    <div className="relative">
                       <Quote className="absolute -left-2 -top-2 w-8 h-8 text-red-50 opacity-50 group-hover:text-red-100 transition-colors" />
                       <p className="text-gray-600 font-sans leading-relaxed italic relative z-10 pl-4">
                         "{item.comment}"
                       </p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-50 flex items-center justify-between">
                       <span className={`px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                         item.sentiment === 'Positive' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                       }`}>
                         Sentiment: {item.sentiment}
                       </span>
                       <span className="text-[10px] font-bold text-gray-400 uppercase font-sans">{item.date}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredFeedback.length === 0 && (
              <div className="p-20 text-center text-gray-400 italic font-serif bg-white rounded-[2rem] border border-dashed border-red-200">
                No scholarship feedback has been decanted for this selection.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default FeedbackAnalysis;