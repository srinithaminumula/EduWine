import { useMemo, useState, useEffect } from 'react';
import {
  Search,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  Mail,
  Star,
  MapPin,
  GraduationCap,
  BookOpen,
  Users // 🍷 Fixed "not defined" error
} from 'lucide-react';
import axios from 'axios'; // 🍷 Synchronizing with the real-time registry
import Sidebar from '../../components/common/Sidebar';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/useAuth'; // 🍷 Using institutional token for access

const ViewApplicants = () => {
  const { token } = useAuth(); // 🍷 Authorized employer credentials
  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedJob, setSelectedJob] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const [successMessage, setSuccessMessage] = useState('');
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🏛️ State managed by live data from the PostgreSQL cellar
  const [applications, setApplications] = useState([]);
  const [availableJobs, setAvailableJobs] = useState([{ id: 'all', title: 'All Academic Roles' }]);

  // 🍷 Fetch every scholar registry entry from the PostgreSQL cellar
  const fetchTalentRegistry = async () => {
    try {
      setLoading(true);
      // 🍷 Calling the mounted route in index.js
      const response = await axios.get('http://localhost:3000/api/employer/applicants', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const decantedData = response.data.map(app => ({
        id: app.id,
        candidateName: app.name,
        candidateAvatar: app.name.charAt(0),
        jobTitle: app.role,
        experience: app.experience || 'N/A',
        qualification: app.qualification || 'Academic Merit',
        location: app.location || 'Remote',
        appliedDate: app.applied_date,
        status: app.status,
        rating: app.rating || 4.5,
        email: app.email,
      }));

      setApplications(decantedData);

      const uniqueJobs = [...new Set(decantedData.map(a => a.jobTitle))].map(title => ({
        id: title.toLowerCase().replace(/\s+/g, '-'),
        title
      }));
      setAvailableJobs([{ id: 'all', title: 'All Academic Roles' }, ...uniqueJobs]);

    } catch (err) {
      console.error("Failed to synchronize with the talent cellar:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchTalentRegistry();
  }, [token]);

  // 🍷 REFINED: Case-insensitive filtering for KPI stats
  const stats = useMemo(() => [
    { label: 'Total Candidates', value: applications.length.toString(), icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Pending Merit Review', value: applications.filter((a) => a.status?.toLowerCase() === 'pending').length.toString(), icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Shortlisted Merits', value: applications.filter((a) => a.status?.toLowerCase() === 'shortlisted').length.toString(), icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Decanted Applications', value: applications.filter((a) => a.status?.toLowerCase() === 'rejected').length.toString(), icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
  ], [applications]);

  const normalizeStatus = (s) => String(s).toLowerCase().trim().replace(/\s+/g, '-');

  const filteredApplications = useMemo(() => {
    const jobObj = availableJobs.find((j) => j.id === selectedJob);
    return applications.filter((app) => {
      const statusMatch = filterStatus === 'all' || normalizeStatus(app.status) === filterStatus;
      const jobMatch = selectedJob === 'all' || app.jobTitle === jobObj?.title;
      const q = searchTerm.trim().toLowerCase();
      const searchMatch = !q || app.candidateName.toLowerCase().includes(q) || app.jobTitle.toLowerCase().includes(q);
      return statusMatch && jobMatch && searchMatch;
    });
  }, [applications, filterStatus, selectedJob, searchTerm, availableJobs]);

  const getStatusBadge = (status) => {
    const displayStatus = status?.charAt(0).toUpperCase() + status?.slice(1).toLowerCase();
    const config = {
      Pending: { bg: 'bg-amber-50', text: 'text-amber-700', icon: Clock },
      Shortlisted: { bg: 'bg-green-50', text: 'text-green-700', icon: CheckCircle },
      'Interview Scheduled': { bg: 'bg-blue-50', text: 'text-blue-700', icon: Clock },
      Rejected: { bg: 'bg-red-50', text: 'text-red-700', icon: XCircle },
    }[displayStatus] || { bg: 'bg-gray-50', text: 'text-gray-600', icon: Clock };
    
    return (
      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border ${config.bg} ${config.text} inline-flex items-center gap-1`}>
        <config.icon className="w-3 h-3" />
        {displayStatus}
      </span>
    );
  };

  const handleUpdateStatus = async (app, newStatus) => {
    try {
      // 🍷 Updating institutional status via employerRoutes.js PUT /update-status
      await axios.put('http://localhost:3000/api/employer/update-status', {
        applicationId: app.id,
        status: newStatus
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      // 🍷 Refetching to ensure all stats (KPIs) update in real-time
      fetchTalentRegistry(); 
      setSuccessMessage(`Academic profile of ${app.candidateName} marked as ${newStatus}.`);
      setShowSuccessModal(true);
    } catch (err) {
      alert("Error refining applicant status in the cellar.");
    }
  };

  const handleViewDetails = (app) => {
    setSelectedApplication(app);
    setShowDetailsModal(true);
  };

  return (
    <div className="font-serif">
      <Sidebar />

      <div className="min-h-screen bg-[#FDF2F2]/30 px-4 sm:px-8 py-6 pt-20 md:pt-8 md:ml-64">
        <header className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Talent Cellar</h1>
          <p className="text-gray-500 mt-2 font-sans italic">"Curating and reviewing the finest academic merits for your institution."</p>
        </header>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 font-sans">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-red-50 hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">{stat.label}</p>
                  <p className="text-3xl font-black text-gray-900">{stat.value}</p>
                </div>
                <div className={`${stat.bg} p-3 rounded-xl`}><stat.icon className={`w-6 h-6 ${stat.color}`} /></div>
              </div>
            </div>
          ))}
        </div>

        {/* Filters Panel */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-50 mb-8 font-sans">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search by Educator name or merit..." 
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
               <select 
                 className="px-4 py-3 bg-red-50 border-none rounded-xl text-[#722F37] font-bold text-sm outline-none"
                 value={selectedJob}
                 onChange={(e) => setSelectedJob(e.target.value)}
               >
                 {availableJobs.map(j => <option key={j.id} value={j.id}>{j.title}</option>)}
               </select>

               <div className="flex p-1 bg-gray-100 rounded-xl">
                  {['all', 'pending', 'shortlisted'].map(s => (
                    <button 
                      key={s}
                      onClick={() => setFilterStatus(s)}
                      className={`px-6 py-2 rounded-lg text-xs font-bold uppercase transition-all ${filterStatus === s ? 'bg-white text-[#722F37] shadow-sm' : 'text-gray-400'}`}
                    >
                      {s}
                    </button>
                  ))}
               </div>
            </div>
          </div>
        </div>

        {/* Talent Table */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden font-sans">
          {loading ? (
            <div className="p-20 text-center text-gray-400 italic font-serif">Accessing the recruitment vault...</div>
          ) : (
            <table className="w-full text-left hidden md:table">
              <thead className="bg-gray-50 border-b border-gray-100">
                <tr className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                  <th className="py-5 px-8">Educator</th>
                  <th className="py-5 px-8">Target Role</th>
                  <th className="py-5 px-8">Merits</th>
                  <th className="py-5 px-8 text-center">Status</th>
                  <th className="py-5 px-8 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredApplications.map((app) => (
                  <tr key={app.id} className="hover:bg-red-50/20 transition-colors group">
                    <td className="py-5 px-8">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#722F37] to-[#4A0E0E] flex items-center justify-center text-amber-400 font-bold shadow-sm">{app.candidateAvatar}</div>
                        <div>
                          <div className="font-bold text-gray-900">{app.candidateName}</div>
                          <div className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">{app.location}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-8 font-medium text-gray-600">{app.jobTitle}</td>
                    <td className="py-5 px-8">
                      <div className="text-sm font-bold text-gray-900">{app.qualification}</div>
                      <div className="text-xs text-[#722F37]">{app.experience} EXP</div>
                    </td>
                    <td className="py-5 px-8 text-center">{getStatusBadge(app.status)}</td>
                    <td className="py-5 px-8 text-right">
                      <div className="flex justify-end gap-2">
                         <button onClick={() => handleViewDetails(app)} className="p-2 text-gray-400 hover:text-[#722F37] hover:bg-white rounded-lg transition-all shadow-sm border border-transparent hover:border-red-100" title="View Details"><Eye size={18}/></button>
                         <button onClick={() => handleUpdateStatus(app, 'Shortlisted')} className="p-2 text-green-500 hover:bg-green-50 rounded-lg transition-all shadow-sm border border-transparent" title="Shortlist Candidate"><CheckCircle size={18}/></button>
                         <button onClick={() => handleUpdateStatus(app, 'Rejected')} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all shadow-sm border border-transparent" title="Reject Candidate"><XCircle size={18}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          
          {!loading && filteredApplications.length === 0 && (
            <div className="p-20 text-center text-gray-400 italic font-serif">
               No vintage academic records found in the current selection.
            </div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      {showDetailsModal && selectedApplication && (
        <Modal isOpen={showDetailsModal} onClose={() => setShowDetailsModal(false)} title="Candidate Merit Profile">
          <div className="space-y-8 font-sans p-2">
            <div className="flex items-center gap-6 pb-6 border-b border-red-50">
              <div className="w-20 h-20 rounded-2xl bg-[#722F37] flex items-center justify-center text-amber-400 text-3xl font-bold shadow-xl">{selectedApplication.candidateAvatar}</div>
              <div>
                <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">{selectedApplication.candidateName}</h3>
                <p className="text-[#722F37] font-bold text-sm uppercase tracking-widest">{selectedApplication.jobTitle}</p>
                <div className="flex items-center gap-1 text-amber-500 font-black mt-1"><Star size={16} fill="currentColor" /> {selectedApplication.rating} Candidate</div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-8">
               {[
                 { label: "Official Email", val: selectedApplication.email, icon: Mail },
                 { label: "Merit Tier", val: selectedApplication.qualification, icon: GraduationCap },
                 { label: "Campus History", val: selectedApplication.experience, icon: BookOpen },
                 { label: "Current Region", val: selectedApplication.location, icon: MapPin },
               ].map((item, i) => (
                 <div key={i}>
                   <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-1 flex items-center gap-2">
                     <item.icon size={12} className={`text-[#722F37]`} /> {item.label}
                   </p>
                   <p className="text-sm font-bold text-gray-900">{item.val}</p>
                 </div>
               ))}
            </div>

            <div className="flex justify-end gap-4 pt-6 border-t">
              <button onClick={() => setShowDetailsModal(false)} className="px-6 py-2 font-bold text-gray-400 shadow-sm border rounded-lg hover:bg-gray-50">Close</button>
              {/* 🍷 REMOVED: Download Resume button decanted from the registry */}
            </div>
          </div>
        </Modal>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <Modal isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)} title="Registry Updated">
          <div className="text-center py-10">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-green-100">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <p className="text-xl font-bold text-[#4A0E0E] font-serif mb-2">Operation Successful</p>
            <p className="text-gray-500 font-sans px-8">{successMessage}</p>
            <button onClick={() => setShowSuccessModal(false)} className="mt-10 px-12 py-3 bg-[#722F37] text-white rounded-full font-bold shadow-lg">Excellent</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default ViewApplicants;