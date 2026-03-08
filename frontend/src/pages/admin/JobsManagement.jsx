import React, { useMemo, useState } from 'react';
import {
  Search,
  Edit2,
  Trash2,
  Eye,
  MapPin,
  Users,
  Briefcase,
  Download,
  X,
  CheckCircle,
  AlertCircle,
  Calendar,
  Filter,
  ShieldCheck,
  FileText
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const JobsManagement = () => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [notification, setNotification] = useState(null);

  const [jobsList, setJobsList] = useState([
    {
      id: 1,
      title: 'Senior Nurse - ICU',
      employer: 'MCARE Hospital',
      location: 'Guntur, AP',
      type: 'Full-time',
      posted: '2 days ago',
      applications: 2,
      status: 'Active',
      salary: '₹5,00,000 - ₹7,00,000',
      description: 'We are looking for an experienced ICU nurse to join our team.',
      requirements: 'Bachelor in Nursing, 3+ years ICU experience',
      applicants: [
        { id: 1, name: 'Anjali Reddy', email: 'anjali@gmail.com', resume: '/resumes/anjali_resume.pdf' },
        { id: 2, name: 'Kiran Kumar', email: 'kiran@gmail.com', resume: '/resumes/kiran_resume.pdf' },
      ],
    },
    {
      id: 2,
      title: 'Medical Officer',
      employer: 'City Hospital',
      location: 'Vijayawada, AP',
      type: 'Full-time',
      posted: '5 days ago',
      applications: 2,
      status: 'Active',
      salary: '₹8,00,000 - ₹12,00,000',
      description: 'Medical Officer position available for immediate joining.',
      requirements: 'MBBS, 2+ years experience',
      applicants: [
        { id: 1, name: 'kavya', email: 'kavya@gmail.com', resume: '/resumes/kavya_resume.pdf' },
        { id: 2, name: 'Yashwanth', email: 'yashwanth@gmail.com', resume: '/resumes/yashwanth_resume.pdf' },
      ],
    },
    {
      id: 3,
      title: 'Lab Technician',
      employer: 'Apollo Hospitals',
      location: 'Hyderabad, TS',
      type: 'Part-time',
      posted: '1 week ago',
      applications: 0,
      status: 'Active',
      salary: '₹3,00,000 - ₹4,50,000',
      description: 'Looking for a skilled lab technician for our diagnostic center.',
      requirements: 'Diploma in Medical Laboratory Technology',
    },
    {
      id: 4,
      title: 'Physiotherapist',
      employer: 'Care Hospital',
      location: 'Guntur, AP',
      type: 'Contract',
      posted: '2 weeks ago',
      applications: 0,
      status: 'Closed',
      salary: '₹4,00,000 - ₹6,00,000',
      description: 'Contract position for experienced physiotherapist.',
      requirements: 'Bachelor in Physiotherapy, 2+ years experience',
    },
  ]);

  const [editFormData, setEditFormData] = useState({
    title: '',
    employer: '',
    location: '',
    type: 'Full-time',
    status: 'Active',
    salary: '',
    description: '',
    requirements: '',
  });

  const stats = useMemo(
    () => [
      {
        label: 'Total Opportunity',
        value: jobsList.length.toString(),
        icon: Briefcase,
        color: 'text-blue-600',
        bg: 'bg-blue-50',
      },
      {
        label: 'Active Registry',
        value: jobsList.filter((j) => j.status === 'Active').length.toString(),
        icon: ShieldCheck,
        color: 'text-green-600',
        bg: 'bg-green-50',
      },
      {
        label: 'Closed Vintages',
        value: jobsList.filter((j) => j.status === 'Closed').length.toString(),
        icon: Calendar,
        color: 'text-gray-400',
        bg: 'bg-gray-50',
      },
      {
        label: 'Global Applicants',
        value: jobsList.reduce((sum, job) => sum + job.applications, 0).toString(),
        icon: Users,
        color: 'text-amber-600',
        bg: 'bg-amber-50',
      },
    ],
    [jobsList]
  );

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleViewJob = (job) => {
    setSelectedJob(job);
    setShowViewModal(true);
  };

  const handleEditJob = (job) => {
    setSelectedJob(job);
    setEditFormData({
      title: job.title,
      employer: job.employer,
      location: job.location,
      type: job.type,
      status: job.status,
      salary: job.salary,
      description: job.description,
      requirements: job.requirements,
    });
    setShowEditModal(true);
  };

  const handleDeleteJob = (job) => {
    setSelectedJob(job);
    setShowDeleteModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitEdit = (e) => {
    e.preventDefault();
    setJobsList((prev) =>
      prev.map((j) => (j.id === selectedJob.id ? { ...j, ...editFormData } : j))
    );
    setShowEditModal(false);
    showNotification(`Job "${editFormData.title}" updated in the registry.`);
  };

  const confirmDelete = () => {
    setJobsList((prev) => prev.filter((j) => j.id !== selectedJob.id));
    setShowDeleteModal(false);
    showNotification(`Opportunity "${selectedJob.title}" removed.`, 'info');
  };

  const filteredJobs = useMemo(() => {
    const byStatus =
      filterStatus === 'all'
        ? jobsList
        : jobsList.filter((job) => job.status.toLowerCase() === filterStatus);

    const q = searchTerm.trim().toLowerCase();
    if (!q) return byStatus;

    return byStatus.filter((job) => {
      const hay = `${job.title} ${job.employer} ${job.location} ${job.type} ${job.status}`.toLowerCase();
      return hay.includes(q);
    });
  }, [filterStatus, jobsList, searchTerm]);

  const downloadAllResumes = () => {
    if (!selectedJob?.applicants?.length) return;
    selectedJob.applicants.forEach((applicant) => {
      const link = document.createElement('a');
      link.href = applicant.resume;
      link.download = '';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
    showNotification('Applicant dossiers downloaded successfully!');
  };

  return (
    <div className="min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <div className="flex-1 md:ml-64 pt-20 md:pt-8 px-4 sm:px-8">
        <div className="mb-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Opportunity Registry</h1>
            <p className="text-gray-500 mt-2 font-sans italic">
              "Governing active placements and clinical recruitment across the ecosystem."
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-red-50 shadow-sm font-sans text-[10px] font-black text-[#722F37] uppercase tracking-widest">
             <ShieldCheck size={16} className="text-amber-500" /> Platform Integrity High
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10 font-sans">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-[2rem] p-6 shadow-sm border border-red-50 hover:shadow-md transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-3xl font-black text-[#4A0E0E]">{stat.value}</p>
                </div>
                <div className={`${stat.bg} p-4 rounded-2xl`}>
                  <stat.icon className={`w-7 h-7 ${stat.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filter & Search Panel */}
        <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-red-50 mb-10 font-sans">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3">
              {['all', 'active', 'closed'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                    filterStatus === status
                      ? 'bg-[#722F37] text-white shadow-lg'
                      : 'bg-gray-50 text-gray-400 hover:text-[#722F37]'
                  }`}
                >
                  {status === 'all' ? 'Full Registry' : status}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Filter by title, hospital, or region..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm"
              />
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white rounded-[2.5rem] shadow-sm border border-red-50 overflow-hidden font-sans mb-12">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Position Title</th>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Institution</th>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Type & Region</th>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Applicants</th>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Status</th>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredJobs.map((job) => (
                <tr key={job.id} className="hover:bg-red-50/20 transition-colors group">
                  <td className="py-5 px-8">
                    <div>
                      <p className="font-bold text-gray-900 group-hover:text-[#722F37] transition-colors">{job.title}</p>
                      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter italic">Posted {job.posted}</p>
                    </div>
                  </td>
                  <td className="py-5 px-8 font-bold text-[#4A0E0E]">{job.employer}</td>
                  <td className="py-5 px-8 text-sm">
                    <div className="flex flex-col">
                       <span className="font-bold text-gray-900">{job.type}</span>
                       <span className="text-xs text-gray-400 italic">{job.location}</span>
                    </div>
                  </td>
                  <td className="py-5 px-8 text-center">
                    <span className="px-4 py-1.5 bg-red-50 text-[#722F37] rounded-full text-[10px] font-black uppercase tracking-widest">
                      {job.applications} Applications
                    </span>
                  </td>
                  <td className="py-5 px-8 text-center">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                      job.status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-gray-50 text-gray-400 border-gray-100'
                    }`}>
                      {job.status}
                    </span>
                  </td>
                  <td className="py-5 px-8 text-right space-x-2">
                    <button onClick={() => handleViewJob(job)} className="p-2 text-gray-300 hover:text-[#722F37] hover:bg-white rounded-xl transition-all"><Eye size={18} /></button>
                    <button onClick={() => handleEditJob(job)} className="p-2 text-gray-300 hover:text-amber-500 hover:bg-white rounded-xl transition-all"><Edit2 size={18} /></button>
                    <button onClick={() => handleDeleteJob(job)} className="p-2 text-gray-300 hover:text-red-600 hover:bg-white rounded-xl transition-all"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile View */}
        <div className="lg:hidden space-y-6 pb-12">
          {filteredJobs.map((job) => (
            <div key={job.id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-red-50">
              <div className="flex justify-between items-start mb-4">
                <div className="min-w-0">
                  <p className="font-bold text-[#4A0E0E] text-lg leading-snug">{job.title}</p>
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">{job.employer}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                  job.status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-gray-100 text-gray-500 border-gray-100'
                }`}>
                  {job.status}
                </span>
              </div>
              <div className="flex items-center gap-4 text-xs font-sans text-gray-500 mb-6 bg-gray-50/50 p-4 rounded-2xl">
                 <div className="flex items-center gap-1"><MapPin size={14}/> {job.location}</div>
                 <div className="flex items-center gap-1"><Users size={14}/> {job.applications}</div>
              </div>
              <div className="flex items-center justify-end gap-2">
                <button onClick={() => handleViewJob(job)} className="p-3 bg-gray-50 text-gray-400 rounded-xl"><Eye size={18}/></button>
                <button onClick={() => handleEditJob(job)} className="p-3 bg-gray-50 text-amber-500 rounded-xl"><Edit2 size={18}/></button>
                <button onClick={() => handleDeleteJob(job)} className="p-3 bg-red-50 text-red-600 rounded-xl"><Trash2 size={18}/></button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* View Job Modal */}
      {showViewModal && selectedJob && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A0E0E]/60 backdrop-blur-sm font-sans overflow-y-auto">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-red-50">
            <div className="p-8 md:p-10">
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">{selectedJob.title}</h3>
                  <p className="text-gray-500 italic mt-1">{selectedJob.employer} • {selectedJob.location}</p>
                </div>
                <button onClick={() => setShowViewModal(false)} className="text-gray-300 hover:text-[#722F37]"><X size={28} /></button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                <div className="bg-red-50/50 p-4 rounded-2xl border border-red-50">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Fee Range</p>
                  <p className="text-xs font-bold text-[#722F37]">{selectedJob.salary}</p>
                </div>
                <div className="bg-red-50/50 p-4 rounded-2xl border border-red-50">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Contract</p>
                  <p className="text-xs font-bold text-[#722F37]">{selectedJob.type}</p>
                </div>
                <div className="bg-red-50/50 p-4 rounded-2xl border border-red-50">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Registrations</p>
                  <p className="text-xs font-bold text-[#722F37]">{selectedJob.applications}</p>
                </div>
                <div className="bg-red-50/50 p-4 rounded-2xl border border-red-50">
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Aging</p>
                  <p className="text-xs font-bold text-[#722F37]">{selectedJob.posted}</p>
                </div>
              </div>

              <div className="space-y-6 mb-10">
                <div>
                  <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Pedagogical Overview</h5>
                  <p className="text-sm text-gray-600 leading-relaxed italic">"{selectedJob.description}"</p>
                </div>
                <div>
                  <h5 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-2">Candidate Merit Criteria</h5>
                  <p className="text-sm text-gray-600 leading-relaxed font-bold">{selectedJob.requirements}</p>
                </div>
              </div>

              <div className="border-t border-gray-100 pt-8">
                <div className="flex items-center justify-between mb-6">
                  <h5 className="font-bold text-[#4A0E0E] flex items-center gap-2">
                    <Users size={18} /> Applicant Dossiers ({selectedJob.applicants?.length || 0})
                  </h5>
                  {selectedJob.applicants?.length > 0 && (
                    <button onClick={downloadAllResumes} className="flex items-center gap-2 text-[#722F37] font-black text-[10px] uppercase tracking-widest hover:underline">
                      <Download size={14}/> Save All Resumes
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {selectedJob.applicants?.map((applicant) => (
                    <div key={applicant.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-2xl border border-transparent hover:border-red-100 transition-all">
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{applicant.name}</p>
                        <p className="text-[10px] text-gray-400 uppercase font-black">{applicant.email}</p>
                      </div>
                      <a href={applicant.resume} download className="p-3 bg-white text-[#722F37] rounded-xl hover:bg-[#722F37] hover:text-white transition-all shadow-sm">
                        <FileText size={16} />
                      </a>
                    </div>
                  ))}
                  {(!selectedJob.applicants || selectedJob.applicants.length === 0) && (
                    <p className="text-center py-8 text-gray-400 italic text-sm border-2 border-dashed border-gray-100 rounded-2xl font-sans">No candidate dossiers currently registered.</p>
                  )}
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-8 flex justify-end">
               <button onClick={() => setShowViewModal(false)} className="bg-[#722F37] text-white px-10 py-3 rounded-full font-bold uppercase tracking-widest text-xs shadow-lg">Close Terminal</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Modal (Preserving logic, refining theme) */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A0E0E]/60 backdrop-blur-sm font-sans">
          <div className="bg-white rounded-[2.5rem] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-red-50">
            <form onSubmit={handleSubmitEdit} className="p-8 md:p-10">
                <div className="flex justify-between items-center mb-8">
                  <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">Refine Opportunity</h3>
                  <button type="button" onClick={() => setShowEditModal(false)} className="text-gray-300 hover:text-[#722F37]"><X size={28}/></button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Position Title</label>
                    <input type="text" name="title" value={editFormData.title} onChange={handleFormChange} required className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Hospital/Institution</label>
                    <input type="text" name="employer" value={editFormData.employer} onChange={handleFormChange} required className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Region</label>
                    <input type="text" name="location" value={editFormData.location} onChange={handleFormChange} required className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Overview</label>
                    <textarea name="description" value={editFormData.description} onChange={handleFormChange} rows="4" className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none italic text-gray-600" />
                  </div>
                </div>
                <div className="mt-10 flex gap-4">
                  <button type="button" onClick={() => setShowEditModal(false)} className="flex-1 py-4 font-bold text-gray-400 text-[10px] uppercase tracking-[0.2em]">Abort Change</button>
                  <button type="submit" className="flex-1 py-4 bg-[#722F37] text-white rounded-full font-bold uppercase tracking-widest text-xs shadow-xl">Deploy Updates</button>
                </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4A0E0E]/60 backdrop-blur-sm">
           <div className="bg-white rounded-[2.5rem] p-10 max-w-md w-full text-center shadow-2xl">
              <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                 <AlertCircle size={40} className="text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif mb-4">Purge Opportunity?</h3>
              <p className="text-gray-500 font-sans text-sm italic mb-10">This will permanently decant the position <span className="font-black text-[#722F37]">{selectedJob.title}</span> from the registry. This action is irreversible.</p>
              <div className="flex gap-4">
                 <button onClick={() => setShowDeleteModal(false)} className="flex-1 py-3.5 font-bold text-gray-400 text-[10px] uppercase tracking-widest">Maintain</button>
                 <button onClick={confirmDelete} className="flex-1 py-3.5 bg-red-600 text-white rounded-full font-bold text-[10px] uppercase tracking-widest shadow-lg">Confirm Purge</button>
              </div>
           </div>
        </div>
      )}

      {/* Notification */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right font-sans">
          <div className={`flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border ${
            notification.type === 'success' ? 'bg-[#4A0E0E] text-white border-amber-400/30' : 'bg-blue-600 text-white border-blue-400'
          }`}>
            <CheckCircle size={20} className="text-amber-400" />
            <span className="font-bold text-sm tracking-wide">{notification.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobsManagement;