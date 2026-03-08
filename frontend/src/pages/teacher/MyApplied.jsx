import { useState, useEffect } from 'react';
import { Send, Clock, CheckCircle, XCircle, Eye, FileText, Building2, MapPin, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import axios from 'axios'; // Ensure axios is installed

const MyApplied = () => {
  const [filter, setFilter] = useState('all');
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    shortlisted: 0,
    interview: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        // Updated to fetch from your new backend endpoint
        const token = localStorage.getItem('token');
        const response = await axios.get('http://localhost:3000/api/teacher/applications', {
          headers: { Authorization: `Bearer ${token}` }
        });

        if (response.data) {
          setApplications(response.data.applications);
          setStats({
            total: response.data.stats.total,
            pending: response.data.stats.underReview,
            shortlisted: response.data.stats.shortlisted,
            interview: response.data.stats.interviews,
          });
        }
      } catch (error) {
        console.error("Error fetching academic applications:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, []);

  const filteredApplications =
    filter === 'all'
      ? applications
      : applications.filter(a => a.status.toLowerCase() === filter);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Under Review': return <Clock className="w-5 h-5" />;
      case 'Shortlisted': return <GraduationCap className="w-5 h-5" />;
      case 'Interview': return <CheckCircle className="w-5 h-5" />;
      case 'Rejected': return <XCircle className="w-5 h-5" />;
      default: return <Clock className="w-5 h-5" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Under Review': return 'bg-amber-50 text-amber-700 border border-amber-200';
      case 'Shortlisted': return 'bg-blue-50 text-blue-700 border border-blue-200';
      case 'Interview': return 'bg-green-50 text-green-700 border border-green-200';
      case 'Rejected': return 'bg-red-50 text-red-700 border border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#722F37]"></div>
      </div>
    );
  }

  return (
    <div className="font-serif">
      <Sidebar />

      <div className="md:ml-64 min-h-screen bg-[#FDF2F2]/30 p-4 pt-20 md:pt-6 md:p-8">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#4A0E0E]">My Academic Applications</h1>
          <p className="text-gray-600 mt-2 font-sans italic">
            "Your journey to academic excellence is preserved here."
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <StatCard icon={<Send />} color="wine" label="Total Applied" value={stats.total} />
          <StatCard icon={<Clock />} color="amber" label="Under Review" value={stats.pending} />
          <StatCard icon={<GraduationCap />} color="blue" label="Shortlisted" value={stats.shortlisted} />
          <StatCard icon={<CheckCircle />} color="green" label="Interviews" value={stats.interview} />
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-2xl p-4 md:p-6 shadow-sm border border-red-100 mb-8">
          <div className="flex space-x-2 md:space-x-4 overflow-x-auto pb-2 font-sans no-scrollbar">
            {['all', 'under review', 'shortlisted', 'interview'].map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-6 py-2 rounded-full font-bold whitespace-nowrap transition-all duration-300 ${
                  filter === tab
                    ? 'bg-[#722F37] text-white shadow-md'
                    : 'text-gray-500 hover:bg-red-50 hover:text-[#722F37]'
                }`}
              >
                {tab === 'all' ? 'All Roles' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Applications List */}
        <div className="space-y-6">
          {filteredApplications.map((app) => (
            <div
              key={app.id}
              className="bg-white rounded-2xl p-5 md:p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 relative overflow-hidden group"
            >
              {/* Vintage Accent Line */}
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#722F37] opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

                {/* Left Section */}
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">{app.job_title}</h3>

                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 text-gray-500 font-sans text-sm md:text-base">
                    <InfoItem icon={<Building2 className="text-[#722F37]" />} text={app.institution} />
                    <InfoItem icon={<MapPin className="text-[#722F37]" />} text={app.location} />
                    <InfoItem icon={<Clock className="text-[#722F37]" />} text={`Applied: ${app.applied_date}`} />
                  </div>
                </div>

                {/* Status Badge */}
                <div className={`flex items-center self-start md:self-center space-x-2 px-6 py-2 rounded-full font-sans font-bold text-xs uppercase tracking-widest ${getStatusColor(app.status)}`}>
                  {getStatusIcon(app.status)}
                  <span>{app.status}</span>
                </div>
              </div>

              {/* Bottom Section */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-6 pt-6 border-t border-gray-50 gap-4">
                <span className="text-[#722F37] font-bold text-lg font-sans">{app.salary_range}</span>
                <Link
                  to={`/teacher/application/${app.id}`}
                  className="flex items-center justify-center space-x-2 bg-[#FDF2F2] text-[#722F37] px-6 py-2 rounded-lg font-bold font-sans text-sm hover:bg-[#722F37] hover:text-white transition-all shadow-sm"
                >
                  <Eye className="w-4 h-4" />
                  <span>Review Application</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredApplications.length === 0 && (
          <div className="bg-white rounded-3xl p-12 text-center shadow-lg border border-red-50">
            <FileText className="w-16 h-16 text-red-100 mx-auto mb-6" />
            <h3 className="text-2xl font-bold text-gray-900 mb-3">No Records Found</h3>
            <p className="text-gray-500 mb-8 font-sans">Begin your recruitment journey by browsing our curated job list.</p>
            <Link
              to="/jobs"
              className="inline-block bg-[#722F37] text-white px-10 py-3 rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-lg"
            >
              Browse Vintage Roles
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

/* Reusable Components */

const StatCard = ({ icon, label, value, color }) => {
  const colors = {
    wine: 'bg-red-50 text-[#722F37] border-red-100',
    amber: 'bg-amber-50 text-amber-600 border-amber-100',
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-green-50 text-green-600 border-green-100',
  };

  return (
    <div className={`bg-white rounded-2xl p-6 shadow-sm border ${colors[color]} border-opacity-50`}>
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colors[color]}`}>
          {icon}
        </div>
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-gray-500 font-sans font-medium text-sm">{label}</div>
    </div>
  );
};

const InfoItem = ({ icon, text }) => (
  <div className="flex items-center space-x-2">
    <span className="w-4 h-4 flex items-center">{icon}</span>
    <span>{text}</span>
  </div>
);

export default MyApplied;