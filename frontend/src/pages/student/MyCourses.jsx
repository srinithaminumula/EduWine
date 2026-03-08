import { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Clock, 
  PlayCircle, 
  CheckCircle, 
  ChevronRight, 
  Star,
  Trophy,
  Filter,
  Search,
  MoreVertical,
  RefreshCw
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import axios from 'axios';
import { useAuth } from '../../context/useAuth';

const MyCourses = () => {
  const { token } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [loading, setLoading] = useState(true);
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  // 🍷 Fetch real Scholar records on load
  useEffect(() => {
    const fetchEnrolledVintages = async () => {
      try {
        // Update this endpoint once your enrollment registry is ready
        const response = await axios.get('http://localhost:3000/api/student/my-courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setEnrolledCourses(response.data);
      } catch (err) {
        console.error("Vault retrieval failed:", err.message);
        // Fallback to empty if registry is not yet populated
        setEnrolledCourses([]);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchEnrolledVintages();
  }, [token]);

  const filteredCourses = enrolledCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || course.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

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
        <div className="pt-14 md:pt-0">
          
          {/* Header */}
          <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">My Academic Vault</h1>
              <p className="text-gray-500 font-sans italic mt-1">"Managing your personal collection of aged knowledge."</p>
            </div>
            
            <div className="flex bg-white p-1.5 rounded-2xl shadow-sm border border-red-50 font-sans">
               {['all', 'ongoing', 'completed'].map((status) => (
                 <button 
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${
                      filterStatus === status ? 'bg-[#722F37] text-white shadow-md' : 'text-gray-400 hover:text-[#722F37]'
                    }`}
                 >
                   {status}
                 </button>
               ))}
            </div>
          </header>

          {/* Search Bar */}
          <div className="relative mb-8 font-sans max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
            <input 
              type="text" 
              placeholder="Search your collection..." 
              className="w-full pl-12 pr-4 py-4 bg-white border border-red-50 rounded-2xl shadow-sm focus:ring-2 focus:ring-[#722F37] outline-none"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
            {filteredCourses.map((course) => (
              <div key={course.id} className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-red-50 hover:shadow-xl transition-all duration-300 group">
                <div className="flex flex-col sm:flex-row gap-6">
                  
                  {/* Thumbnail / Progress Ring Placeholder */}
                  <div className="relative flex-shrink-0">
                    <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#722F37] to-[#4A0E0E] flex items-center justify-center text-amber-400 text-4xl font-black shadow-lg">
                      {course.thumbnail || course.title[0]}
                    </div>
                    {course.status === 'completed' && (
                      <div className="absolute -top-2 -right-2 bg-green-500 text-white p-1.5 rounded-full border-4 border-white shadow-md">
                        <CheckCircle size={16} />
                      </div>
                    )}
                  </div>

                  {/* Course Details */}
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#722F37] transition-colors leading-tight">
                            {course.title}
                          </h3>
                          <p className="text-sm text-gray-400 font-sans italic">Instruction by {course.tutor || 'Institutional Lead'}</p>
                        </div>
                        <button className="text-gray-300 hover:text-[#722F37]"><MoreVertical size={20}/></button>
                    </div>

                    <div className="flex items-center gap-6 mt-4 mb-6 font-sans">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase">
                          <Clock size={14} className="text-[#722F37]" /> {course.lastAccessed || 'Recently'}
                        </div>
                        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-400 uppercase">
                          <BookOpen size={14} className="text-[#722F37]" /> {course.completed_lessons || course.completedLessons || 0}/{course.totalLessons || 1} Lessons
                        </div>
                    </div>

                    {/* Progress Area */}
                    <div className="space-y-3 font-sans">
                        <div className="flex justify-between items-end">
                          <span className="text-[10px] font-black text-[#722F37] uppercase tracking-[0.2em]">Merit Progress</span>
                          <span className="text-sm font-black text-[#4A0E0E]">{course.progress || 0}%</span>
                        </div>
                        <div className="h-2 bg-red-50 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-1000 ${course.status === 'completed' ? 'bg-green-500' : 'bg-[#722F37]'}`}
                            style={{ width: `${course.progress || 0}%` }}
                          />
                        </div>
                    </div>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-8 pt-6 border-t border-gray-50 flex items-center justify-between">
                    {course.status === 'completed' ? (
                      <button className="flex items-center gap-2 text-green-600 font-sans font-bold text-xs uppercase tracking-widest border border-green-100 bg-green-50 px-5 py-2 rounded-full hover:bg-green-100 transition-all">
                         <Trophy size={14} /> Download Certificate
                      </button>
                    ) : (
                      <div className="text-[10px] text-gray-400 font-bold uppercase italic tracking-tighter">
                        Next: {course.nextLesson || 'Reviewing Previous Lecture'}
                      </div>
                    )}
                    
                    <Link 
                     to={`/student/course/${course.id}`}
                     className="flex items-center gap-2 bg-[#722F37] text-white px-8 py-2.5 rounded-full font-bold font-sans text-xs uppercase tracking-widest hover:bg-[#4A0E0E] transition-all shadow-md"
                    >
                      {course.status === 'completed' ? 'Review Vault' : 'Resume Study'} <ChevronRight size={14} />
                    </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredCourses.length === 0 && (
            <div className="p-20 text-center text-gray-400 italic font-serif border-2 border-dashed border-red-100 rounded-[3rem]">
              No academic vintages found in your current selection.
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MyCourses;