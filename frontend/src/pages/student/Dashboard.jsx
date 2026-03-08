import { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Clock, 
  Award, 
  TrendingUp, 
  PlayCircle, 
  DownloadCloud, 
  ChevronRight, 
  Star,
  Calendar,
  Search,
  MessageSquare,
  RefreshCw 
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';
import axios from 'axios';

const StudentDashboard = () => {
  const { user, token } = useAuth(); 
  
  const [stats, setStats] = useState({
    enrolledCourses: 0,
    completedLessons: 0,
    certificatesEarned: 0,
    averageMerit: 0,
  });

  const [currentCourses, setCurrentCourses] = useState([]);
  const [upcomingTests, setUpcomingTests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 🍷 Real Registry Synchronization from studentController
        const response = await axios.get('http://localhost:3000/api/student/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });

        const { stats: dbStats, continuingStudies, upcomingTests: dbTests } = response.data;

        // 🍷 Mapping DB results to Dashboard Cards
        setStats({
          enrolledCourses: dbStats.active_vintages || 0,
          completedLessons: dbStats.lessons_completed || 0,
          certificatesEarned: dbStats.merit_certificates || 0,
          averageMerit: dbStats.scholar_rating || '0.0',
        });

        // Map DB titles to thumbnail letters (e.g., "Physics" -> "P")
        setCurrentCourses(continuingStudies.map(course => ({
          ...course,
          thumbnail: course.title ? course.title.charAt(0).toUpperCase() : 'V'
        })));

        setUpcomingTests(dbTests);
      } catch (err) {
        console.error("Registry access failed:", err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchDashboardData();
  }, [token]);

  const statCards = [
    { label: 'Active Vintages', value: stats.enrolledCourses, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Lessons Completed', value: stats.completedLessons, icon: PlayCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Scholar Rating', value: stats.averageMerit, icon: Star, color: 'text-amber-500', bg: 'bg-amber-50' },
    { label: 'Merit Certificates', value: stats.certificatesEarned, icon: Award, color: 'text-[#722F37]', bg: 'bg-red-50' },
  ];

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
          
          <header className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">
                Scholar Terminal
              </h1>
              <p className="text-gray-500 font-sans italic mt-1">
                Welcome back, {user?.full_name || 'Scholar'}. Your academic palette is expanding beautifully.
              </p>
            </div>
            <Link 
              to="/student/browse-courses" 
              className="inline-flex items-center justify-center gap-2 bg-[#722F37] text-white px-8 py-3.5 rounded-full font-bold font-sans text-sm hover:bg-[#4A0E0E] transition-all shadow-xl"
            >
              <Search size={18} className="text-amber-400" />
              Browse New Vintages
            </Link>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 font-sans">
            {statCards.map((stat, index) => (
              <div key={index} className="bg-white rounded-3xl p-7 shadow-sm border border-red-50 hover:shadow-md transition-all">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${stat.bg} ${stat.color}`}>
                  <stat.icon size={24} />
                </div>
                <div className="text-3xl font-black text-[#4A0E0E] mb-1">{stat.value}</div>
                <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center justify-between px-2">
                <h2 className="text-2xl font-bold text-[#4A0E0E]">Continuing Studies</h2>
                <Link to="/student/my-courses" className="text-[#722F37] text-xs font-black uppercase tracking-widest hover:underline">View All</Link>
              </div>

              {currentCourses.length > 0 ? currentCourses.map((course) => (
                <div key={course.id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-red-50 group hover:shadow-xl transition-all">
                  <div className="flex flex-col md:flex-row gap-6 items-center">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#722F37] to-[#4A0E0E] flex items-center justify-center text-amber-400 text-3xl font-bold shadow-lg">
                      {course.thumbnail}
                    </div>
                    
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#722F37] transition-colors">{course.title}</h3>
                      <p className="text-sm text-gray-500 font-sans italic">Taught by {course.instructor || 'Lead Vintner'}</p>
                      
                      <div className="mt-4 flex items-center gap-4 font-sans">
                        <div className="flex-1 bg-gray-100 h-2 rounded-full overflow-hidden">
                          <div 
                            className="bg-[#722F37] h-full transition-all duration-1000" 
                            style={{ width: `${course.progress}%` }}
                          />
                        </div>
                        <span className="text-xs font-black text-[#722F37]">{course.progress}%</span>
                      </div>
                    </div>

                    <Link 
                      to={`/student/course/${course.id}`}
                      className="p-4 bg-red-50 text-[#722F37] rounded-2xl group-hover:bg-[#722F37] group-hover:text-white transition-all shadow-sm"
                    >
                      <PlayCircle size={24} />
                    </Link>
                  </div>
                </div>
              )) : (
                <div className="text-center py-12 bg-white rounded-[2rem] border border-dashed border-gray-200">
                  <p className="text-gray-400 italic font-sans">No active vintages found in your cellar.</p>
                </div>
              )}
            </div>

            <div className="space-y-8">
              <div className="bg-[#4A0E0E] rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Calendar size={20} className="text-amber-400" /> Upcoming Tests
                  </h3>
                  <div className="space-y-4 font-sans">
                    {upcomingTests.length > 0 ? upcomingTests.map((test, i) => (
                      <div key={i} className={`${i === 0 ? 'bg-white/10' : 'bg-white/5'} p-4 rounded-2xl border border-white/10 backdrop-blur-sm`}>
                        <p className={`text-xs font-bold ${i === 0 ? 'text-amber-400' : 'text-gray-400'} uppercase tracking-widest mb-1`}>
                          {new Date(test.scheduled_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
                        </p>
                        <p className="text-sm font-bold">{test.test_name}</p>
                      </div>
                    )) : (
                      <p className="text-xs text-white/50 italic">No scheduled assessments.</p>
                    )}
                  </div>
                  <Link to="/student/online-test" className="mt-8 block text-center py-3 bg-amber-400 text-[#4A0E0E] rounded-full font-bold text-xs uppercase tracking-widest hover:bg-amber-300 transition-all">
                    Enter Test Hall
                  </Link>
                </div>
                <Award className="absolute -right-8 -bottom-8 w-40 h-40 text-white/5 -rotate-12" />
              </div>

              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-red-50">
                <h3 className="font-black text-[#4A0E0E] mb-6 uppercase text-[10px] tracking-[0.3em]">Merit Registry</h3>
                <div className="space-y-3 font-sans">
                    {[
                      { label: 'Download Materials', to: '/student/resources', icon: DownloadCloud },
                      { label: 'View Merit Marks', to: '/student/results', icon: TrendingUp },
                      { label: 'Submit Feedback', to: '/student/feedback', icon: MessageSquare },
                    ].map((item, i) => (
                      <Link 
                        key={i} 
                        to={item.to} 
                        className="flex items-center justify-between p-4 hover:bg-red-50 rounded-2xl transition-all group"
                      >
                        <div className="flex items-center gap-4 text-sm font-bold text-gray-700">
                           <item.icon size={18} className="text-[#722F37]" />
                           {item.label}
                        </div>
                        <ChevronRight size={16} className="text-gray-300 group-hover:text-[#722F37]" />
                      </Link>
                    ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default StudentDashboard;