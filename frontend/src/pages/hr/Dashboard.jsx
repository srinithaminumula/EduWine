import { useState, useEffect } from 'react';
import { 
  Users, 
  FilePlus, 
  CheckSquare, 
  Calendar, 
  TrendingUp, 
  ArrowUpRight, 
  Clock,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios'; // 🍷 Added for real-time registry sync
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const HRDashboard = () => {
  const { user, token } = useAuth(); // 🍷 Using token for authorized decanting

  const [stats, setStats] = useState({
    activeJobs: 0,
    totalApplicants: 0,
    shortlisted: 0,
    interviews: 0,
  });

  const [recentApplicants, setRecentApplicants] = useState([]);
  const [presence, setPresence] = useState(0); // 🍷 Added for institutional strength progress

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        // 🍷 Connecting to the Institution Command Center backend
        const response = await axios.get('http://localhost:3000/api/employer/dashboard', {
          headers: { Authorization: `Bearer ${token}` }
        });

        const { kpis, recentTalent, institutionalPresence } = response.data;

        // 🍷 FIXED: Mapping snake_case backend rows to camelCase frontend state
        setStats({
          activeJobs: kpis.active_postings || 0,
          totalApplicants: kpis.total_applicants || 0,
          shortlisted: kpis.shortlisted || 0,
          interviews: kpis.scheduled_interviews || 0,
        });

        setRecentApplicants(recentTalent || []);
        setPresence(institutionalPresence || 0);
      } catch (err) {
        console.error("Failed to synchronize with the talent cellar:", err.message);
      }
    };

    if (token) fetchDashboardData();
  }, [token]);

  const statCards = [
    { label: 'Active Postings', value: stats.activeJobs, icon: FilePlus, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Total Applicants', value: stats.totalApplicants, icon: Users, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Shortlisted', value: stats.shortlisted, icon: CheckSquare, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Interviews Scheduled', value: stats.interviews, icon: Calendar, color: 'text-[#722F37]', bg: 'bg-red-50' },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          
          <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#4A0E0E]">
                Institution Command Center
              </h1>
              <p className="text-gray-500 font-sans italic mt-1">
                Welcome back, {user?.name || 'Administrator'}. Managing your vintage talent cellar.
              </p>
            </div>
            <Link 
              to="/employer/post-job" 
              className="inline-flex items-center justify-center gap-2 bg-[#722F37] text-white px-6 py-3 rounded-full font-bold font-sans text-sm hover:bg-[#4A0E0E] transition-all shadow-lg"
            >
              <FilePlus size={18} />
              Post New Position
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 font-sans">
            {statCards.map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 group hover:shadow-md transition-all">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                    <stat.icon size={24} />
                  </div>
                  <ArrowUpRight className="text-gray-300 group-hover:text-[#722F37] transition-colors" size={20} />
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
                <div className="text-sm font-medium text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 overflow-hidden">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-[#4A0E0E]">Recent Talent Applicants</h2>
                <Link to="/employer/applicants" className="text-[#722F37] text-sm font-bold hover:underline font-sans">
                  View All Candidates
                </Link>
              </div>

              <div className="space-y-4 font-sans">
                {recentApplicants && recentApplicants.length > 0 ? recentApplicants.map((applicant) => (
                  <div key={applicant.id} className="flex items-center justify-between p-4 border border-gray-50 rounded-2xl hover:bg-red-50/20 transition-all group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#722F37] to-[#4A0E0E] rounded-xl flex items-center justify-center text-amber-400 font-bold shadow-sm uppercase">
                        {applicant.applicant_name?.charAt(0)}
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900">{applicant.applicant_name}</h3>
                        <p className="text-xs text-[#722F37] font-semibold uppercase tracking-wider">{applicant.job_title}</p>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-gray-400">
                          <Clock size={10} />
                          <span>Applied {applicant.applied_time}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="hidden md:block px-3 py-1 bg-white border border-gray-100 rounded-full text-[10px] font-bold text-gray-500 uppercase">
                        {applicant.status}
                      </span>
                      <button className="p-2 text-gray-300 group-hover:text-[#722F37] transition-colors">
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                )) : (
                  <p className="text-center py-10 text-gray-400 italic text-sm">No new talent has applied to the cellar yet.</p>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-[#4A0E0E] rounded-2xl p-6 shadow-xl text-white">
                <h3 className="text-lg font-bold mb-4">Institutional Presence</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-1 bg-white/10 h-2 rounded-full overflow-hidden">
                    <div className="bg-amber-400 h-full transition-all duration-1000" style={{ width: `${presence}%` }} />
                  </div>
                  <span className="text-amber-400 font-bold font-sans">{presence}%</span>
                </div>
                <p className="text-xs text-amber-100/60 font-sans leading-relaxed">
                  {presence < 100 ? "Your school profile is nearly perfect. Add a virtual campus tour to reach 100% excellence." : "Your institutional registry is at peak excellence."}
                </p>
              </div>

              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-bold text-[#4A0E0E] mb-6">Management Links</h3>
                <div className="space-y-3 font-sans">
                  {[
                    { to: "/employer/manage-jobs", icon: CheckSquare, label: "Manage Postings", sub: "Edit or close roles" },
                    { to: "/employer/shortlisted", icon: Users, label: "Merit Shortlist", sub: "Review top educators" },
                    { to: "/employer/interviews", icon: Calendar, label: "Schedule Box", sub: "Sync with calendars" },
                    { to: "/employer/payments", icon: TrendingUp, label: "Disbursements", sub: "Payment records" },
                  ].map((link, idx) => (
                    <Link 
                      key={idx} 
                      to={link.to} 
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 border border-transparent transition-all"
                    >
                      <div className="w-10 h-10 bg-red-50 text-[#722F37] rounded-lg flex items-center justify-center flex-shrink-0">
                        <link.icon size={20} />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900">{link.label}</div>
                        <div className="text-[10px] text-gray-400">{link.sub}</div>
                      </div>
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

export default HRDashboard;