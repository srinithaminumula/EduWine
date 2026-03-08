import { useState, useEffect } from 'react';
import { 
  Search, Filter, Star, Clock, BookOpen, IndianRupee, 
  ChevronRight, GraduationCap, Award, Zap, RefreshCw 
} from 'lucide-react'; // ✅ Corrected package name
import axios from 'axios';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const BrowseCourses = () => {
  const { token } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enrollingId, setEnrollingId] = useState(null); // 🍷 Track specific enrollment loading state

  // 🍷 Real Registry Synchronization
  useEffect(() => {
    const fetchCourses = async () => {
      setLoading(true);
      try {
        const response = await axios.get('http://localhost:3000/api/student/courses', {
          params: { 
            category: selectedCategory, 
            level: selectedLevel, 
            search: searchTerm 
          },
          headers: { Authorization: `Bearer ${token}` }
        });
        setCourses(response.data);
      } catch (err) {
        console.error("Error corking the course cellar:", err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchCourses();
  }, [token, selectedCategory, selectedLevel, searchTerm]);

  // 🍷 NEW: Handle Enrollment Action
  const handleEnroll = async (courseId) => {
    setEnrollingId(courseId);
    try {
      const response = await axios.post(
        'http://localhost:3000/api/student/enroll',
        { courseId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      // Institutional Success Notification
      alert(response.data.message);
    } catch (err) {
      alert(err.response?.data?.message || "Dossier synchronization failed.");
    } finally {
      setEnrollingId(null);
    }
  };

  const categories = ['All', 'Science', 'Mathematics', 'Humanities', 'Technology', 'Arts'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Professional'];

  if (loading && courses.length === 0) {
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
          
          <header className="mb-10 text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-bold text-[#4A0E0E]">Course Cellar</h1>
            <p className="text-gray-500 font-sans italic mt-2">
              "Discover premium academic vintages curated for your intellectual growth."
            </p>
          </header>

          <div className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-red-50 mb-10 font-sans">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              <div className="relative flex-1 w-full">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input 
                  type="text" 
                  placeholder="Search for subjects, tutors, or specific vintages..." 
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-gray-700"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap gap-4 w-full lg:w-auto justify-center">
                <div className="flex items-center gap-2">
                   <Filter size={18} className="text-[#722F37]" />
                   <select 
                     className="px-4 py-3 bg-red-50 border-none rounded-xl text-[#722F37] font-bold text-sm outline-none cursor-pointer"
                     value={selectedCategory}
                     onChange={(e) => setSelectedCategory(e.target.value)}
                   >
                     {categories.map(cat => <option key={cat} value={cat}>{cat} Category</option>)}
                   </select>
                </div>
                
                <select 
                  className="px-4 py-3 bg-red-50 border-none rounded-xl text-[#722F37] font-bold text-sm outline-none cursor-pointer"
                  value={selectedLevel}
                  onChange={(e) => setSelectedLevel(e.target.value)}
                >
                  {levels.map(lvl => <option key={lvl} value={lvl}>{lvl} Level</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="mb-6 px-2 flex items-center justify-between font-sans">
            <p className="text-gray-400 text-sm font-bold uppercase tracking-widest">
              Available Vintages: <span className="text-[#722F37]">{courses.length}</span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-[2.5rem] shadow-sm border border-red-50 overflow-hidden hover:shadow-2xl transition-all duration-500 group flex flex-col">
                
                <div className="relative h-48 bg-gradient-to-br from-[#722F37] to-[#4A0E0E] flex items-center justify-center overflow-hidden">
                  <span className="text-amber-400 text-7xl font-black opacity-20 group-hover:scale-125 transition-transform duration-700">
                    {course.thumbnail_letter || course.title.charAt(0)}
                  </span>
                  {course.rating >= 4.9 && (
                    <div className="absolute top-4 left-4 bg-amber-400 text-[#4A0E0E] px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1">
                      <Zap size={10} fill="currentColor" /> Premium Choice
                    </div>
                  )}
                  <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md text-white px-3 py-1 rounded-lg text-xs font-bold font-sans border border-white/20">
                    {course.category}
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col">
                  <div className="flex items-center gap-1 mb-2 font-sans">
                    <Star size={14} fill="#f59e0b" className="text-amber-500" />
                    <span className="text-sm font-black text-gray-900">{course.rating}</span>
                    <span className="text-xs text-gray-400 font-bold ml-1">({course.merits_count} Merits)</span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#722F37] transition-colors leading-tight mb-1">{course.title}</h3>
                  <p className="text-sm text-gray-500 font-sans italic mb-6">Instruction by {course.instructor}</p>

                  <div className="grid grid-cols-2 gap-4 mb-8 font-sans">
                    <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-tighter">
                      <Clock size={14} className="text-[#722F37]" /> {course.duration_weeks} Weeks
                    </div>
                    <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-tighter">
                      <GraduationCap size={14} className="text-[#722F37]" /> {course.level}
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-gray-50 flex items-center justify-between">
                    <div className="flex flex-col">
                       <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Enrollment Fee</span>
                       <div className="flex items-center text-2xl font-black text-[#4A0E0E]">
                          <IndianRupee size={18} className="text-[#722F37]" /> {Number(course.enrollment_fee).toLocaleString()}
                       </div>
                    </div>
                    <button 
                      onClick={() => handleEnroll(course.id)}
                      disabled={enrollingId === course.id}
                      className="bg-[#722F37] text-white p-4 rounded-2xl hover:bg-[#4A0E0E] transition-all shadow-lg group-hover:px-6 flex items-center gap-2 disabled:opacity-50"
                    >
                       <span className="hidden group-hover:block text-xs font-black font-sans uppercase tracking-widest">
                         {enrollingId === course.id ? 'Corking...' : 'Enroll Now'}
                       </span>
                       {enrollingId === course.id ? <RefreshCw size={20} className="animate-spin" /> : <ChevronRight size={20} />}
                    </button>
                  </div>
                </div>
              </div>
            ))}

            {courses.length === 0 && !loading && (
              <div className="col-span-full p-20 text-center text-gray-400 italic font-serif border-2 border-dashed border-red-100 rounded-[3rem]">
                No academic vintages matched your specific search criteria.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default BrowseCourses;