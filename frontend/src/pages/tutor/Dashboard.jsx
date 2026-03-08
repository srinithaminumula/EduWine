import { useState, useEffect } from 'react';
import { 
  Users, 
  BookOpen, 
  FileCheck, 
  IndianRupee, 
  TrendingUp, 
  UploadCloud, 
  ChevronRight, 
  Star,
  Clock,
  PlusCircle,
  FileText,
  Loader2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios'; // 🍷 Added for real-time registry sync
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const TutorDashboard = () => {
  const { user, token } = useAuth();
  const [loading, setLoading] = useState(true);
  
  const [stats, setStats] = useState({
    activeCourses: 0,
    totalStudents: 0,
    testsHosted: 0,
    monthlyEarnings: 0,
  });

  const [recentActivities, setRecentActivities] = useState([]);
  const [excellence, setExcellence] = useState(0);

  useEffect(() => {
    const fetchTutorDashboard = async () => {
      try {
        setLoading(true);
        // 🍷 Connecting to the Tutor Chancellor backend
        const response = await axios.get('http://localhost:3000/api/tutor/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });

        const { kpis, logs, excellenceLevel } = response.data;

        // 🍷 Mapping backend rows to frontend state
        setStats({
          activeCourses: kpis.active_courses || 0,
          totalStudents: kpis.total_scholars || 0,
          testsHosted: kpis.assessments_hosted || 0,
          monthlyEarnings: kpis.monthly_revenue?.toLocaleString() || 0,
        });

        setRecentActivities(logs || []);
        setExcellence(excellenceLevel || 0);
      } catch (err) {
        console.error("Failed to decant tutor metrics:", err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchTutorDashboard();
  }, [token]);

  const statCards = [
    { label: 'Active Courses', value: stats.activeCourses, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Enrolled Scholars', value: stats.totalStudents, icon: Users, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Assessments Hosted', value: stats.testsHosted, icon: FileCheck, color: 'text-[#722F37]', bg: 'bg-red-50' },
    { label: 'Monthly Revenue', value: `₹${stats.monthlyEarnings}`, icon: IndianRupee, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  // Helper to pick icons for logs
  const getActivityIcon = (type) => {
    switch(type) {
      case 'material': return UploadCloud;
      case 'assessment': return FileText;
      default: return Users;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          
          {/* Header Section */}
          <header className="mb-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">
                Tutor Chancellor Terminal
              </h1>
              <p className="text-gray-500 font-sans italic mt-1">
                Greetings, {user?.name || 'Academic Lead'}. Your digital classroom is decanting perfectly.
              </p>
            </div>
            <Link 
              to="/tutor/post-course" 
              className="inline-flex items-center justify-center gap-2 bg-[#722F37] text-white px-8 py-3.5 rounded-full font-bold font-sans text-sm hover:bg-[#4A0E0E] transition-all shadow-xl"
            >
              <PlusCircle size={18} className="text-amber-400" />
              Decant New Course
            </Link>
          </header>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-12 h-12 text-[#722F37] animate-spin mb-4" />
              <p className="text-[#722F37] font-serif italic">Accessing the Chancellor's Registry...</p>
            </div>
          ) : (
            <>
              {/* Stats Overview */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 font-sans">
                {statCards.map((stat, index) => (
                  <div key={index} className="bg-white rounded-3xl p-7 shadow-sm border border-red-50 hover:shadow-xl transition-all">
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                        <stat.icon size={28} />
                      </div>
                      <div className="px-3 py-1 bg-gray-100 rounded-full text-[9px] font-black text-gray-400 uppercase tracking-widest">Live Status</div>
                    </div>
                    <div className="text-3xl font-black text-[#4A0E0E] mb-1">{stat.value}</div>
                    <div className="text-xs font-bold text-gray-400 uppercase tracking-widest">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Main Layout Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Recent Activity Log */}
                <div className="lg:col-span-2 bg-white rounded-[2rem] p-6 md:p-10 shadow-sm border border-red-50">
                  <div className="flex items-center justify-between mb-10">
                    <h2 className="text-2xl font-bold text-[#4A0E0E]">Learning Vault Logs</h2>
                    <button className="text-[#722F37] text-xs font-black hover:underline font-sans uppercase tracking-widest">
                      View Archive
                    </button>
                  </div>

                  <div className="space-y-6">
                    {recentActivities.length > 0 ? recentActivities.map((activity, index) => {
                      const Icon = getActivityIcon(activity.type);
                      return (
                        <div key={index} className="flex items-center justify-between p-5 bg-red-50/20 rounded-2xl border border-transparent hover:border-red-100 hover:bg-white transition-all group">
                          <div className="flex items-center gap-5">
                            <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-[#722F37] group-hover:bg-[#722F37] group-hover:text-white transition-colors">
                              <Icon size={24} />
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-900 text-base md:text-lg">{activity.title}</h4>
                              <p className="text-xs text-[#722F37] font-bold uppercase tracking-wide italic">{activity.course_name}</p>
                            </div>
                          </div>
                          <div className="text-right flex flex-col items-end gap-2">
                             <span className="text-[10px] text-gray-400 font-sans flex items-center gap-1.5 uppercase font-bold tracking-tighter">
                               <Clock size={12} /> {new Date(activity.created_at).toLocaleDateString()}
                             </span>
                             <button className="p-2 text-gray-300 group-hover:text-[#722F37] transition-colors">
                               <ChevronRight size={20} />
                             </button>
                          </div>
                        </div>
                      );
                    }) : (
                      <p className="text-center py-10 text-gray-400 italic">No recent activities archived in your vault.</p>
                    )}
                  </div>
                </div>

                {/* Right Side Management Cards */}
                <div className="space-y-8">
                  {/* Institutional Authority Score */}
                  <div className="bg-[#4A0E0E] rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
                    <div className="relative z-10">
                      <h3 className="text-xl font-bold mb-2">Chancellor Authority</h3>
                      <div className="flex items-center gap-2 mb-8 text-amber-400 font-sans">
                        <Star size={18} fill="currentColor" />
                        <Star size={18} fill="currentColor" />
                        <Star size={18} fill="currentColor" />
                        <Star size={18} fill="currentColor" />
                        <Star size={18} className="opacity-40" />
                        <span className="text-sm font-bold text-white/80 ml-2">4.9 Score</span>
                      </div>
                      <div className="bg-white/10 h-2 rounded-full w-full mb-3">
                        <div 
                          className="bg-amber-400 h-full rounded-full shadow-[0_0_10px_#fbbf24] transition-all duration-1000" 
                          style={{ width: `${excellence}%` }}
                        />
                      </div>
                      <p className="text-[10px] text-amber-100/60 font-sans uppercase font-bold tracking-[0.2em]">Excellence Level: {excellence}%</p>
                    </div>
                    <BookOpen className="absolute -right-8 -bottom-8 w-40 h-40 text-white/5 -rotate-12" />
                  </div>

                  {/* Action Registry */}
                  <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-red-50">
                    <h3 className="font-black text-[#4A0E0E] mb-8 uppercase text-[10px] tracking-[0.3em]">Management Registry</h3>
                    <div className="space-y-3">
                       {[
                         { label: 'Preserve Materials', to: '/tutor/materials', icon: UploadCloud, sub: 'Manage lecture vault' },
                         { label: 'Host Assessments', to: '/tutor/tests', icon: FileCheck, sub: 'Create online tests' },
                         { label: 'Academic Merits', to: '/tutor/marks', icon: TrendingUp, sub: 'Registry & Marks upload' },
                       ].map((item, i) => (
                         <Link 
                           key={i} 
                           to={item.to} 
                           className="flex items-center justify-between p-4 hover:bg-red-50 rounded-2xl transition-all group border border-transparent hover:border-red-100"
                         >
                           <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-red-50 text-[#722F37] rounded-lg flex items-center justify-center flex-shrink-0">
                                <item.icon size={20} />
                             </div>
                             <div>
                                <div className="text-sm font-bold text-gray-800">{item.label}</div>
                                <div className="text-[10px] text-gray-400 font-medium italic">{item.sub}</div>
                             </div>
                           </div>
                           <ChevronRight size={16} className="text-gray-300 group-hover:text-[#722F37]" />
                         </Link>
                       ))}
                    </div>
                  </div>
                </div>

              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default TutorDashboard;