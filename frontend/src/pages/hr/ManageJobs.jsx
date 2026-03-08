import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  MapPin, 
  Users, 
  Eye, 
  Edit2, 
  Trash2, 
  Clock, 
  X, 
  GraduationCap, 
  School,
  PlusCircle
} from 'lucide-react';
import axios from 'axios'; // 🍷 Added for real-time registry sync
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const ManageJobs = () => {
  const { token } = useAuth(); // 🍷 Authorized employer credentials
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState('all');
  const [selectedJob, setSelectedJob] = useState(null);
  const [loading, setLoading] = useState(true);

  // Modals
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Edit form state
  const [editForm, setEditForm] = useState({
    title: '',
    department: '',
    location: '',
    type: 'Full-time',
    positions: 1,
    status: 'active',
    deadline: '',
  });

  // 🍷 Fetch Employer's specific postings from the PostgreSQL registry
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3000/api/employer/manage-jobs', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setJobs(response.data);
    } catch (err) {
      console.error("Failed to decant job postings:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchJobs();
  }, [token]);

  // 🍷 REFINED: Case-insensitive filtering to ensure 'active' matches correctly
  const filteredJobs = jobs.filter((job) => 
    filter === 'all' || job.status?.toLowerCase() === filter.toLowerCase()
  );

  const getStatusBadge = (status) => {
    const styles = {
      active: 'bg-green-100 text-green-700 border border-green-200',
      closed: 'bg-red-100 text-red-700 border border-red-200',
      draft: 'bg-amber-100 text-amber-700 border border-amber-200',
    };
    return styles[status?.toLowerCase()] || styles.active;
  };

  const openEdit = (job) => {
    setSelectedJob(job);
    setEditForm({ 
      title: job.job_title, 
      department: job.department || job.educational_board, 
      location: job.location, 
      type: job.job_type, 
      positions: job.positions || 1, 
      status: job.status, 
      deadline: job.deadline 
    });
    setShowEditModal(true);
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm((prev) => ({ ...prev, [name]: value }));
  };

  const saveEdit = async () => {
    try {
      // 🍷 Preserving refined role details in the registry
      await axios.put(`http://localhost:3000/api/employer/update-job/${selectedJob.id}`, editForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchJobs();
      setShowEditModal(false);
    } catch (err) {
      alert("Error refining institutional role.");
    }
  };

  const confirmDelete = async () => {
    try {
      // 🍷 Permanent decanting of a position from the cellar
      await axios.delete(`http://localhost:3000/api/employer/delete-job/${selectedJob.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchJobs();
      setShowDeleteModal(false);
    } catch (err) {
      alert("Error performing institutional erasure.");
    }
  };

  const closeAllModals = () => {
    setShowViewModal(false);
    setShowEditModal(false);
    setShowDeleteModal(false);
    setSelectedJob(null);
  };

  const ModalShell = ({ title, children, onClose, footer }) => (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-red-50 overflow-hidden font-sans">
        <div className="flex items-center justify-between px-8 py-5 border-b border-red-50 bg-red-50/30">
          <h3 className="text-xl font-bold text-[#4A0E0E] font-serif">{title}</h3>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white text-gray-400 hover:text-[#722F37] transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-8">{children}</div>
        {footer && <div className="px-8 py-5 border-t border-red-50 bg-gray-50">{footer}</div>}
      </div>
    </div>
  );

  return (
    <div className="flex font-serif">
      <Sidebar />

      <div className="w-full min-h-screen bg-[#FDF2F2]/30 p-4 sm:p-8 mt-16 md:mt-0 md:ml-64">
        {/* Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Job Cellar</h1>
            <p className="text-gray-600 mt-2 font-sans italic">"Managing your institution's premium academic vacancies."</p>
          </div>

          <Link
            to="/employer/post-job"
            className="flex items-center justify-center gap-2 bg-[#722F37] text-white px-8 py-3 rounded-full font-bold font-sans shadow-lg hover:bg-[#4A0E0E] transition-all"
          >
            <PlusCircle size={20} className="text-amber-400" />
            Post New Role
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 font-sans">
          {[
            { label: 'Total Postings', val: jobs.length, color: 'text-gray-900' },
            { label: 'Active Roles', val: jobs.filter(j => j.status?.toLowerCase() === 'active').length, color: 'text-green-600' },
            { label: 'Closed/Aged', val: jobs.filter(j => j.status?.toLowerCase() === 'closed').length, color: 'text-red-600' },
            { label: 'Total Applicants', val: jobs.reduce((s, j) => s + (parseInt(j.applicant_count) || 0), 0), color: 'text-[#722F37]' }
          ].map((stat, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm border border-red-50">
              <div className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">{stat.label}</div>
              <div className={`text-3xl font-black ${stat.color}`}>{stat.val}</div>
            </div>
          ))}
        </div>

        {/* Filter Navigation */}
        <div className="mb-8 flex flex-wrap gap-4 font-sans">
          {['all', 'active', 'closed', 'draft'].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              className={`px-6 py-2 rounded-full font-bold transition-all text-sm uppercase tracking-wide border ${
                filter === status
                  ? 'bg-[#722F37] text-white border-[#722F37] shadow-md'
                  : 'bg-white text-gray-500 border-gray-100 hover:bg-red-50'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Jobs List */}
        <div className="space-y-6">
          {loading ? (
            <p className="text-center font-sans text-gray-400 italic">Accessing the registry...</p>
          ) : filteredJobs.map((job) => (
            <div key={job.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#722F37] opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#722F37] transition-colors">{job.job_title}</h3>
                    <span className={`px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${getStatusBadge(job.status)}`}>
                      {job.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-500 font-sans">
                    <div className="flex items-center gap-2"><School size={16} className="text-[#722F37]" /> {job.educational_board || 'All Boards'}</div>
                    <div className="flex items-center gap-2"><MapPin size={16} className="text-[#722F37]" /> {job.location}</div>
                    <div className="flex items-center gap-2 font-bold text-gray-700"><Users size={16} className="text-[#722F37]" /> {job.applicant_count || 0} Applicants</div>
                    <div className="flex items-center gap-2"><Clock size={16} className="text-[#722F37]" /> {job.deadline || 'No Deadline'}</div>
                  </div>
                </div>

                <div className="flex gap-3 bg-red-50/50 p-2 rounded-xl">
                  <button onClick={() => setSelectedJob(job) || setShowViewModal(true)} className="p-3 text-[#722F37] hover:bg-white rounded-lg transition-all" title="View Details"><Eye size={20} /></button>
                  <button onClick={() => openEdit(job)} className="p-3 text-blue-600 hover:bg-white rounded-lg transition-all" title="Edit Role"><Edit2 size={20} /></button>
                  <button onClick={() => setSelectedJob(job) || setShowDeleteModal(true)} className="p-3 text-red-600 hover:bg-white rounded-lg transition-all" title="Remove Role"><Trash2 size={20} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EDIT MODAL */}
      {showEditModal && (
        <ModalShell title="Refine Institutional Role" onClose={closeAllModals} footer={
          <div className="flex gap-4 justify-end">
            <button onClick={closeAllModals} className="px-8 py-2 font-bold text-gray-400">Cancel</button>
            <button onClick={saveEdit} className="px-8 py-2 bg-[#722F37] text-white rounded-full font-bold shadow-lg hover:bg-[#4A0E0E]">Preserve Changes</button>
          </div>
        }>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans">
            <div className="sm:col-span-2">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Role Title</label>
              <input name="title" value={editForm.title} onChange={handleEditChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Department</label>
              <input name="department" value={editForm.department} onChange={handleEditChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2 block">Engagement Type</label>
              <select name="type" value={editForm.type} onChange={handleEditChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none text-[#722F37] font-bold">
                <option>Full-time</option><option>Part-time</option><option>Contract</option><option>Guest Lecturer</option>
              </select>
            </div>
          </div>
        </ModalShell>
      )}

      {/* DELETE MODAL */}
      {showDeleteModal && (
        <ModalShell title="Decant Position" onClose={closeAllModals} footer={
          <div className="flex gap-4 justify-end">
            <button onClick={closeAllModals} className="px-8 py-2 font-bold text-gray-400">Keep</button>
            <button onClick={confirmDelete} className="px-8 py-2 bg-red-600 text-white rounded-full font-bold">Confirm Deletion</button>
          </div>
        }>
          <p className="text-gray-600 leading-relaxed font-sans">Are you certain you wish to permanently remove the <span className="font-bold text-gray-900">{selectedJob?.job_title}</span> position? This action will archive all associated applicant data.</p>
        </ModalShell>
      )}
    </div>
  );
};

export default ManageJobs;