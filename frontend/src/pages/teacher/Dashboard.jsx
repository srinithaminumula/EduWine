import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import {
  Briefcase,
  FileText,
  Eye,
  TrendingUp,
  Clock,
  MapPin,
  Building2,
  Send,
  GraduationCap,
  Award,
  CreditCard,
  User,
  Loader2
} from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import Sidebar from '../../components/common/Sidebar';

const TeacherDashboard = () => {
  const { user, token } = useAuth(); // 🍷 Accessing digital pass for the registry

  const [stats, setStats] = useState({
    applied: 0,
    shortlisted: 0,
    interviews: 0,
    profileViews: 0,
  });

  const [recentApplications, setRecentApplications] = useState([]);
  const [profileMaturity, setProfileMaturity] = useState(0);
  const [loading, setLoading] = useState(true);

  // 🍷 Fetching live academic merits from the backend cellar
  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3000/api/teacher/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const { kpis, recentApplications, profileMaturity } = response.data;
      
      setStats({
        applied: kpis.applied,
        shortlisted: kpis.shortlisted,
        interviews: kpis.interviews,
        profileViews: kpis.views,
      });

      setRecentApplications(recentApplications.map(app => ({
        id: app.id,
        title: app.job_title,
        company: app.institution,
        location: app.location,
        appliedDate: app.time_ago,
        status: app.status,
        logo: app.status === 'Shortlisted' ? '🎓' : app.status === 'Interview' ? '💻' : '🏫'
      })));

      setProfileMaturity(profileMaturity);
    } catch (err) {
      console.error("Registry Retrieval Error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchDashboardData();
  }, [token]);

  const statStyles = {
    wine: 'bg-red-50 text-[#722F37]',
    amber: 'bg-amber-50 text-amber-600',
    green: 'bg-green-50 text-green-600',
    purple: 'bg-purple-50 text-purple-600',
  };

  const statCards = [
    { label: 'My Applied', value: stats.applied, icon: Send, color: 'wine', link: '/teacher/applications' },
    { label: 'Shortlisted', value: stats.shortlisted, icon: Award, color: 'amber', link: '/teacher/shortlisted' },
    { label: 'Interviews', value: stats.interviews, icon: Briefcase, color: 'green', link: '/teacher/interviews' },
    { label: 'Profile Views', value: stats.profileViews, icon: Eye, color: 'purple', link: '/teacher/profile' },
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'Under Review': return 'bg-yellow-100 text-yellow-700';
      case 'Shortlisted': return 'bg-blue-100 text-blue-700';
      case 'Interview': return 'bg-green-100 text-green-700';
      case 'Rejected': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-50 items-center justify-center font-serif">
        <Loader2 className="w-12 h-12 text-[#722F37] animate-spin" />
        <span className="ml-4 text-xl italic text-gray-600">Decanting your academic merits...</span>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-50 font-serif">
      <Sidebar />

      <div className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          
          <div className="mb-8">
            <h1 className="text-2xl md:text-4xl font-bold text-[#4A0E0E]">
              Welcome back, {user?.name || 'Professor'}!
            </h1>
            <p className="text-gray-600 mt-2 font-sans italic">
              "Education, like fine wine, gets better with age." Track your vintage career growth.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 font-sans">
            {statCards.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <Link
                  key={index}
                  to={stat.link}
                  className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all border border-gray-100 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110 ${statStyles[stat.color]}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <TrendingUp className="w-5 h-5 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <div className="text-3xl font-bold text-gray-900 mb-1">
                    {stat.value}
                  </div>
                  <div className="text-gray-500 font-medium">{stat.label}</div>
                </Link>
              );
            })}
          </div>

          <div className="bg-gradient-to-r from-[#722F37] to-[#4A0E0E] rounded-2xl p-6 md:p-10 mb-8 shadow-xl relative overflow-hidden">
            <GraduationCap className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5 rotate-12" />
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between">
              <div className="text-white mb-6 md:mb-0">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  Upgrade Your Academic Merits
                </h3>
                <p className="text-amber-100/80 font-sans max-w-md">
                  Complete your vintage profile to appear in the top-tier search for premium institutions.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 font-sans">
                <Link
                  to="/jobs"
                  className="bg-amber-400 text-[#4A0E0E] px-8 py-3 rounded-full font-bold text-center hover:bg-amber-500 transition shadow-lg"
                >
                  Browse Roles
                </Link>
                <Link
                  to="/teacher/resume"
                  className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-3 rounded-full font-bold text-center hover:bg-white/20 transition"
                >
                  Refine Resume
                </Link>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold text-[#4A0E0E]">
                  Recent Applications
                </h2>
                <Link to="/teacher/applications" className="text-[#722F37] text-sm font-bold hover:underline">
                  View Full Cellar →
                </Link>
              </div>

              <div className="space-y-4 font-sans">
                {recentApplications.length === 0 ? (
                  <p className="text-center py-10 text-gray-400 italic">No applications currently aging in your registry.</p>
                ) : (
                  recentApplications.map((app) => (
                    <div
                      key={app.id}
                      className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-5 border border-gray-100 rounded-2xl hover:bg-red-50/30 hover:border-[#722F37]/20 transition group"
                    >
                      <div className="flex items-start space-x-5">
                        <div className="w-14 h-14 bg-gray-50 rounded-xl flex items-center justify-center text-3xl shadow-inner group-hover:bg-white transition-colors">
                          {app.logo}
                        </div>

                        <div>
                          <h3 className="font-bold text-gray-900 text-lg">
                            {app.title}
                          </h3>
                          <div className="flex flex-wrap gap-4 text-sm text-gray-500 mt-2">
                            <div className="flex items-center space-x-1">
                              <Building2 className="w-4 h-4 text-[#722F37]" />
                              <span>{app.company}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="w-4 h-4 text-[#722F37]" />
                              <span>{app.location}</span>
                            </div>
                            <div className="flex items-center space-x-1 font-medium text-gray-400">
                              <Clock className="w-4 h-4" />
                              <span>{app.appliedDate}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <span className={`mt-4 sm:mt-0 px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase ${getStatusColor(app.status)}`}>
                        {app.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-[#4A0E0E] mb-8">
                Quick Actions
              </h2>

              <div className="space-y-4 font-sans">
                {[
                  { to: "/teacher/profile", icon: User, label: "View Profile", sub: "Check your merits", color: "bg-red-50 text-[#722F37]" },
                  { to: "/teacher/payments", icon: CreditCard, label: "Payments", sub: "Track your salary", color: "bg-amber-50 text-amber-600" },
                  { to: "/teacher/shortlisted", icon: Award, label: "Shortlisted", sub: "View saved roles", color: "bg-purple-50 text-purple-600" }
                ].map((action, idx) => (
                  <Link
                    key={idx}
                    to={action.to}
                    className="flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition"
                  >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${action.color}`}>
                      <action.icon size={22} />
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">{action.label}</div>
                      <div className="text-xs text-gray-500">{action.sub}</div>
                    </div>
                  </Link>
                ))}
              </div>

              <div className="mt-10 p-5 bg-[#FDF2F2] rounded-2xl border border-red-100">
                  <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-bold text-[#722F37]">Profile Maturity</span>
                      <span className="text-xs font-bold text-[#722F37]">{profileMaturity}%</span>
                  </div>
                  <div className="w-full h-2 bg-white rounded-full overflow-hidden">
                      <div className="h-full bg-[#722F37]" style={{ width: `${profileMaturity}%` }}></div>
                  </div>
                  <p className="text-[10px] text-gray-500 mt-3 italic font-sans">
                    "Nearly aged to perfection. Complete your certifications to reach 100%."
                  </p>
              </div>
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;