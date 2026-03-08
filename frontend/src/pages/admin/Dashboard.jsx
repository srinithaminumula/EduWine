import { useState, useEffect } from 'react';
import {
  Users,
  Briefcase,
  Building2,
  TrendingUp,
  UserCheck,
  UserX,
  Clock,
  ShieldCheck,
  Activity,
  ChevronRight,
  Database
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/useAuth';
import Sidebar from '../../components/common/Sidebar';

const AdminDashboard = () => {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalJobs: 0,
    employers: 0,
    activeToday: 0,
  });

  const [recentActivity, setRecentActivity] = useState([]);

  const [scholarStats, setScholarStats] = useState({
    totalCandidates: 0,
    totalHRUsers: 0,
    totalEmployees: 0,
    applicationsToday: 0,
  });

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await fetch('http://localhost:3000/api/admin/dashboard', {
          headers: { 
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        
        const data = await response.json();

        // 🏛️ Update Main Cards
        setStats({
          totalUsers: data.totalUsers || 0,
          totalJobs: data.totalJobs || 0,
          employers: data.employers || 0,
          activeToday: data.activeToday || 0,
        });

        // 🏛️ Update Scholar Statistics
        if (data.scholarStats) {
          setScholarStats({
            totalCandidates: data.scholarStats.totalCandidates,
            totalHRUsers: data.scholarStats.totalHRUsers,
            totalEmployees: data.scholarStats.totalEmployees,
            applicationsToday: data.scholarStats.applicationsToday,
          });
        }

        // 🏛️ Map Recent Updates to UI format
        if (data.recentUpdates) {
          const formatted = data.recentUpdates.map((item, idx) => ({
            id: idx + 1,
            user: item.user,
            action: `registered as ${item.action}`,
            time: new Date(item.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            icon: item.action === 'employer' ? Building2 : UserCheck,
            bg: item.action === 'employer' ? 'bg-blue-100' : 'bg-green-100',
            text: item.action === 'employer' ? 'text-blue-600' : 'text-green-600',
          }));
          setRecentActivity(formatted);
        }
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      }
    };
    
    fetchDashboardData();
  }, []);

  const statCards = [
    {
      label: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      bg: 'bg-red-50',
      text: 'text-[#722F37]',
      link: '/admin/users',
    },
    {
      label: 'Active Jobs',
      value: stats.totalJobs,
      icon: Briefcase,
      bg: 'bg-amber-50',
      text: 'text-amber-600',
      link: '/admin/jobs',
    },
    {
      label: 'Employers',
      value: stats.employers,
      icon: Building2,
      bg: 'bg-emerald-50',
      text: 'text-emerald-600',
      link: '/admin/employers',
    },
    {
      label: 'Active Today',
      value: stats.activeToday,
      icon: Activity,
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      link: '/admin/analytics',
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 md:ml-64 pt-16 md:pt-8 px-4 sm:px-8">
        
        {/* Welcome Section */}
        <div className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">
              Cellar Master Terminal
            </h1>
            <p className="text-gray-500 mt-2 font-sans italic">
              Welcome back, Chancellor {user?.name || 'Admin'}. Monitoring the platform's academic aging.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-red-50 shadow-sm font-sans text-[10px] font-black text-[#722F37] uppercase tracking-widest">
             <ShieldCheck size={16} className="text-amber-500" /> System Integrity High
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {statCards.map((stat, index) => (
            <Link
              key={index}
              to={stat.link}
              className="bg-white rounded-[2rem] p-7 shadow-sm hover:shadow-xl transition-all border border-red-50 group"
            >
              <div className="flex items-center justify-between mb-5">
                <div className={`w-14 h-14 ${stat.bg} rounded-2xl flex items-center justify-center shadow-inner group-hover:scale-110 transition-transform`}>
                  <stat.icon className={`w-7 h-7 ${stat.text}`} />
                </div>
                <TrendingUp className="w-5 h-5 text-green-500 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <div className="text-3xl font-black text-[#4A0E0E] mb-1">
                {stat.value.toLocaleString()}
              </div>
              <div className="text-gray-400 text-xs font-bold uppercase tracking-widest font-sans">{stat.label}</div>
            </Link>
          ))}
        </div>

        {/* System Administration Quick Actions */}
        <div className="bg-[#4A0E0E] rounded-[2.5rem] p-8 md:p-10 mb-10 text-white shadow-2xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-3 flex items-center gap-3">
                <Database className="text-amber-400" /> Platform Governance
              </h3>
              <p className="text-amber-100/60 font-sans italic text-sm md:text-base max-w-xl">
                Maintain the highest standards of the EduWine registry. Oversee user permissions, verify academic vintages, and analyze platform health.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 font-sans">
              <Link
                to="/admin/users"
                className="bg-amber-400 text-[#4A0E0E] px-8 py-3.5 rounded-full hover:bg-amber-300 font-bold text-xs uppercase tracking-widest text-center transition-all shadow-lg"
              >
                Users Registry
              </Link>
              <Link
                to="/admin/reports"
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-8 py-3.5 rounded-full hover:bg-white/20 font-bold text-xs uppercase tracking-widest text-center transition-all"
              >
                Platform Analytics
              </Link>
            </div>
          </div>
          <ShieldCheck className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5 -rotate-12 pointer-events-none" />
        </div>

        {/* Bottom Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-12">
          
          {/* Recent Activity */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-red-50">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-[#4A0E0E]">
                Recent Registry Updates
              </h2>
              <Link
                to="/admin/activity"
                className="text-[#722F37] hover:underline font-black text-[10px] uppercase tracking-[0.2em] font-sans"
              >
                Full Archive →
              </Link>
            </div>

            <div className="space-y-5">
              {recentActivity.length > 0 ? recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center space-x-4 p-4 hover:bg-red-50/50 rounded-2xl transition-all border border-transparent hover:border-red-50 group"
                >
                  <div className={`w-12 h-12 ${activity.bg} rounded-xl flex items-center justify-center flex-shrink-0`}>
                    <activity.icon className={`w-6 h-6 ${activity.text}`} />
                  </div>
                  <div className="font-sans">
                    <p className="text-gray-900 text-sm">
                      <span className="font-bold text-[#4A0E0E]">
                        {activity.user}
                      </span>{' '}
                      <span className="text-gray-500">{activity.action}</span>
                    </p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter mt-1">
                      {activity.time}
                    </p>
                  </div>
                </div>
              )) : (
                <p className="text-gray-400 italic font-sans text-center py-10">No recent updates decanted yet.</p>
              )}
            </div>
          </div>

          {/* System Statistics Breakdown */}
          <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-red-50">
            <h2 className="text-xl font-bold text-[#4A0E0E] mb-8">
              Scholar Statistics
            </h2>

            <div className="space-y-4 font-sans">
              {[
                { label: 'Total Candidates', val: scholarStats.totalCandidates.toLocaleString(), bg: 'bg-blue-50', text: 'text-blue-600' },
                { label: 'Total HR Users', val: scholarStats.totalHRUsers.toLocaleString(), bg: 'bg-[#722F37]/5', text: 'text-[#722F37]' },
                { label: 'Total Employees', val: scholarStats.totalEmployees.toLocaleString(), bg: 'bg-emerald-50', text: 'text-emerald-600' },
                { label: 'Applications Today', val: scholarStats.applicationsToday.toLocaleString(), bg: 'bg-amber-50', text: 'text-amber-600' }
              ].map((item, idx) => (
                <div key={idx} className={`flex justify-between items-center p-5 ${item.bg} rounded-2xl transition-transform hover:scale-[1.01]`}>
                  <span className="text-gray-700 font-bold text-sm uppercase tracking-wide">
                    {item.label}
                  </span>
                  <span className={`text-xl font-black ${item.text}`}>
                    {item.val}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;