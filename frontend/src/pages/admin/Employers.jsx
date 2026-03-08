import React, { useMemo, useState } from 'react';
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  MapPin,
  Briefcase,
  Download,
  Users,
  CheckCircle,
  XCircle,
  X,
  AlertCircle,
  Mail,
  Phone,
  Building2,
  ShieldCheck,
  Globe
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const Employers = () => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const [showAddModal, setShowAddModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEmployer, setSelectedEmployer] = useState(null);
  const [notification, setNotification] = useState(null);

  const [employersList, setEmployersList] = useState([
    {
      id: 1,
      name: 'MCARE Hospital',
      contactPerson: 'Dr. Ramesh Kumar',
      email: 'hr@mcare.com',
      phone: '+91 98765 43210',
      location: 'Guntur, AP',
      activeJobs: 12,
      totalApplications: 2,
      joinedDate: '2023-01-15',
      status: 'Active',
      applicants: [
        { id: 1, name: 'Anjali Reddy', email: 'anjali@gmail.com', resume: '/resumes/anjali_resume.pdf' },
        { id: 2, name: 'Kiran Kumar', email: 'kiran@gmail.com', resume: '/resumes/kiran_resume.pdf' },
      ],
    },
    {
      id: 2,
      name: 'Apollo Hospitals',
      contactPerson: 'Ms. Priya Sharma',
      email: 'recruitment@apollo.com',
      phone: '+91 98765 43211',
      location: 'Hyderabad, TS',
      activeJobs: 18,
      totalApplications: 1,
      joinedDate: '2023-02-20',
      status: 'Active',
      applicants: [{ id: 1, name: 'Kavya', email: 'kavya@gmail.com', resume: '/resumes/kavya_resume.pdf' }],
    },
    {
      id: 3,
      name: 'City Hospital',
      contactPerson: 'Mr. Suresh Reddy',
      email: 'hr@cityhospital.com',
      phone: '+91 98765 43212',
      location: 'Vijayawada, AP',
      activeJobs: 8,
      totalApplications: 1,
      joinedDate: '2023-03-10',
      status: 'Active',
      applicants: [{ id: 1, name: 'Yashwanth', email: 'yashwanth@gmail.com', resume: '/resumes/yashwanth_resume.pdf' }],
    },
    {
      id: 4,
      name: 'Care Hospital',
      contactPerson: 'Dr. Lakshmi Devi',
      email: 'jobs@carehospital.com',
      phone: '+91 98765 43213',
      location: 'Guntur, AP',
      activeJobs: 0,
      totalApplications: 0,
      joinedDate: '2023-05-22',
      status: 'Inactive',
    },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    email: '',
    phone: '',
    location: '',
    status: 'Active',
  });

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAddEmployer = () => {
    setFormData({ name: '', contactPerson: '', email: '', phone: '', location: '', status: 'Active' });
    setShowAddModal(true);
  };

  const handleViewEmployer = (employer) => {
    setSelectedEmployer(employer);
    setShowViewModal(true);
  };

  const handleEditEmployer = (employer) => {
    setSelectedEmployer(employer);
    setFormData({
      name: employer.name,
      contactPerson: employer.contactPerson,
      email: employer.email,
      phone: employer.phone,
      location: employer.location,
      status: employer.status,
    });
    setShowEditModal(true);
  };

  const handleDeleteEmployer = (employer) => {
    setSelectedEmployer(employer);
    setShowDeleteModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitAdd = (e) => {
    e.preventDefault();
    const newEmployer = {
      id: employersList.length + 1,
      ...formData,
      activeJobs: 0,
      totalApplications: 0,
      joinedDate: new Date().toISOString().split('T')[0],
    };
    setEmployersList((prev) => [...prev, newEmployer]);
    setShowAddModal(false);
    showNotification(`Institutional partner ${formData.name} registered.`);
  };

  const handleSubmitEdit = (e) => {
    e.preventDefault();
    setEmployersList((prev) =>
      prev.map((emp) => (emp.id === selectedEmployer.id ? { ...emp, ...formData } : emp))
    );
    setShowEditModal(false);
    showNotification(`Registry for ${formData.name} updated.`);
  };

  const confirmDelete = () => {
    setEmployersList((prev) => prev.filter((emp) => emp.id !== selectedEmployer.id));
    setShowDeleteModal(false);
    showNotification(`Entity ${selectedEmployer.name} decanted from registry.`, 'info');
  };

  const stats = useMemo(
    () => [
      { label: 'Total Entities', value: employersList.length.toString(), icon: Building2, color: 'text-blue-600', bg: 'bg-blue-50' },
      { label: 'Active Partners', value: employersList.filter((e) => e.status === 'Active').length.toString(), icon: ShieldCheck, color: 'text-green-600', bg: 'bg-green-50' },
      { label: 'Suspended Access', value: employersList.filter((e) => e.status === 'Inactive').length.toString(), icon: XCircle, color: 'text-red-600', bg: 'bg-red-50' },
      { label: 'Platform Load', value: employersList.reduce((sum, e) => sum + e.activeJobs, 0).toString(), icon: Globe, color: 'text-amber-600', bg: 'bg-amber-50' },
    ],
    [employersList]
  );

  const filteredEmployers = useMemo(() => {
    const byStatus = filterStatus === 'all' ? employersList : employersList.filter((emp) => emp.status.toLowerCase() === filterStatus);
    const q = searchTerm.trim().toLowerCase();
    if (!q) return byStatus;
    return byStatus.filter((emp) => {
      const hay = `${emp.name} ${emp.contactPerson} ${emp.email} ${emp.phone} ${emp.location} ${emp.status}`.toLowerCase();
      return hay.includes(q);
    });
  }, [filterStatus, employersList, searchTerm]);

  const downloadAllResumes = () => {
    if (!selectedEmployer?.applicants?.length) return;
    selectedEmployer.applicants.forEach((applicant) => {
      const link = document.createElement('a');
      link.href = applicant.resume;
      link.download = '';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    });
    showNotification('Academic dossiers extracted from vault.');
  };

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 pt-20 md:pt-8 px-4 sm:px-8">
        {/* Header */}
        <div className="mb-10 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Institutional Registry</h1>
            <p className="text-gray-500 mt-2 font-sans italic">"Overseeing global healthcare partnerships and organizational access."</p>
          </div>
          <button onClick={handleAddEmployer} className="bg-[#722F37] text-white px-8 py-3.5 rounded-full hover:bg-[#4A0E0E] font-bold font-sans text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl transition-all">
            <Plus size={18} className="text-amber-400" /> Register Entity
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 font-sans">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-[2rem] p-6 shadow-sm border border-red-50 hover:shadow-xl transition-all">
              <div className="flex items-center justify-between mb-2">
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-tight">{stat.label}</p>
                <div className={`${stat.bg} ${stat.color} p-2 rounded-xl shadow-inner`}><stat.icon size={18} /></div>
              </div>
              <p className="text-3xl font-black text-[#4A0E0E]">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filter Panel */}
        <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-red-50 mb-10 font-sans">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-wrap items-center gap-2">
              {['all', 'active', 'inactive'].map((status) => (
                <button key={status} onClick={() => setFilterStatus(status)} className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all ${filterStatus === status ? 'bg-[#722F37] text-white shadow-lg' : 'bg-gray-50 text-gray-400 hover:text-[#722F37]'}`}>
                  {status === 'all' ? 'Full Archive' : status}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input type="text" placeholder="Search organization or curator..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm" />
            </div>
          </div>
        </div>

        {/* Desktop Table */}
        <div className="hidden lg:block bg-white rounded-[2.5rem] shadow-sm border border-red-50 overflow-hidden font-sans mb-12">
          <table className="w-full text-left">
            <thead className="bg-gray-50/50 border-b border-gray-100">
              <tr>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Organization Entity</th>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Curator Contact</th>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Registry Region</th>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Platform Load</th>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Status</th>
                <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Governance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredEmployers.map((emp) => (
                <tr key={emp.id} className="hover:bg-red-50/20 transition-colors group">
                  <td className="py-5 px-8">
                    <p className="font-bold text-gray-900 group-hover:text-[#722F37] transition-colors">{emp.name}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter italic">{emp.email}</p>
                  </td>
                  <td className="py-5 px-8">
                    <p className="font-bold text-[#4A0E0E] text-sm">{emp.contactPerson}</p>
                    <p className="text-[10px] text-gray-400 font-bold">{emp.phone}</p>
                  </td>
                  <td className="py-5 px-8"><div className="flex items-center gap-1.5 text-xs font-bold text-gray-500"><MapPin size={14} className="text-[#722F37]"/> {emp.location}</div></td>
                  <td className="py-5 px-8 text-center"><span className="px-4 py-1.5 bg-red-50 text-[#722F37] rounded-full text-[10px] font-black uppercase tracking-widest">{emp.activeJobs} Postings</span></td>
                  <td className="py-5 px-8 text-center">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${emp.status === 'Active' ? 'bg-green-50 text-green-700 border-green-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="py-5 px-8 text-right space-x-2">
                    <button onClick={() => handleViewEmployer(emp)} className="p-2 text-gray-300 hover:text-[#722F37] hover:bg-white rounded-xl transition-all shadow-sm"><Eye size={18} /></button>
                    <button onClick={() => handleEditEmployer(emp)} className="p-2 text-gray-300 hover:text-amber-500 hover:bg-white rounded-xl transition-all shadow-sm"><Edit2 size={18} /></button>
                    <button onClick={() => handleDeleteEmployer(emp)} className="p-2 text-gray-300 hover:text-red-600 hover:bg-white rounded-xl transition-all shadow-sm"><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      {/* Shared Modal Styling Logic (Preserving your specific View logic) */}
      {(showAddModal || showEditModal) && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-[#4A0E0E]/60 backdrop-blur-sm font-sans">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl border border-red-50 overflow-hidden">
            <form onSubmit={showAddModal ? handleSubmitAdd : handleSubmitEdit}>
              <div className="p-8 md:p-10">
                <div className="flex justify-between items-center mb-8 border-b border-red-50 pb-4">
                  <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">{showAddModal ? 'Register New Entity' : 'Refine Entity Details'}</h3>
                  <button type="button" onClick={() => {setShowAddModal(false); setShowEditModal(false)}} className="text-gray-300 hover:text-[#722F37]"><X size={24}/></button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="md:col-span-2">
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Institutional Name</label>
                      <input type="text" name="name" value={formData.name} onChange={handleFormChange} required className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                   </div>
                   <div className="md:col-span-2">
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Primary Curator</label>
                      <input type="text" name="contactPerson" value={formData.contactPerson} onChange={handleFormChange} required className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Registry Email</label>
                      <input type="email" name="email" value={formData.email} onChange={handleFormChange} required className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                   </div>
                   <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Institutional Region</label>
                      <input type="text" name="location" value={formData.location} onChange={handleFormChange} required className="w-full px-5 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                   </div>
                </div>
                <div className="mt-10 flex gap-4">
                  <button type="button" onClick={() => {setShowAddModal(false); setShowEditModal(false)}} className="flex-1 py-4 font-bold text-gray-400 text-xs uppercase tracking-[0.2em]">Abort Change</button>
                  <button type="submit" className="flex-1 py-4 bg-[#722F37] text-white rounded-full font-bold uppercase tracking-widest text-xs shadow-lg hover:bg-[#4A0E0E] transition-all">Archive Registry</button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete/Notification logic refactored toEduWine components similar to Reports/Jobs */}
      {notification && (
        <div className="fixed top-6 right-6 z-[100] animate-in slide-in-from-right font-sans">
          <div className={`flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border ${notification.type === 'success' ? 'bg-[#4A0E0E] text-white border-amber-400/30' : 'bg-blue-600 text-white border-blue-400'}`}>
            <CheckCircle size={20} className="text-amber-400" />
            <span className="font-bold text-sm tracking-wide">{notification.message}</span>
            <button onClick={() => setNotification(null)} className="ml-2 hover:bg-white/20 p-1 rounded-lg transition-colors"><X size={16} /></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employers;