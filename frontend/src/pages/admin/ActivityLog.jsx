import React, { useMemo, useState } from 'react';
import { 
  UserCheck, 
  UserX, 
  Briefcase, 
  FileText, 
  Clock, 
  Search, 
  ShieldCheck, 
  History, 
  Filter,
  ChevronDown,
  RefreshCw,
  Archive
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const ActivityLog = () => {
  const [filterType, setFilterType] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const activities = [
    {
      id: 1,
      type: 'user',
      action: 'New scholar registered',
      user: 'Rajesh Kumar',
      details: 'Candidate account created and verified',
      timestamp: '2 minutes ago',
      icon: UserCheck,
      color: 'text-green-600',
      bg: 'bg-green-50',
    },
    {
      id: 2,
      type: 'job',
      action: 'New opportunity posted',
      user: 'MCARE Hospital',
      details: 'Senior Nurse - ICU position decanted',
      timestamp: '15 minutes ago',
      icon: Briefcase,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      id: 3,
      type: 'application',
      action: 'Dossier submitted',
      user: 'Priya Sharma',
      details: 'Applied for Medical Officer vintage',
      timestamp: '32 minutes ago',
      icon: FileText,
      color: 'text-[#722F37]',
      bg: 'bg-red-50',
    },
    {
      id: 4,
      type: 'user',
      action: 'Registry record purged',
      user: 'Internal Auditor',
      details: 'Inactive test account permanently removed',
      timestamp: '1 hour ago',
      icon: UserX,
      color: 'text-red-600',
      bg: 'bg-red-50',
    },
    {
      id: 5,
      type: 'job',
      action: 'Placement closed',
      user: 'Apollo Hospitals',
      details: 'Lab Technician position archived',
      timestamp: '2 hours ago',
      icon: Clock,
      color: 'text-gray-600',
      bg: 'bg-gray-50',
    },
  ];

  const stats = [
    { label: 'Total Registry Events', value: '1,234', icon: History, color: 'text-[#722F37]', bg: 'bg-red-50' },
    { label: 'Today’s Decantings', value: '87', icon: RefreshCw, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Weekly Archive', value: '342', icon: Archive, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Monthly Growth', value: '1,156', icon: ShieldCheck, color: 'text-blue-600', bg: 'bg-blue-50' },
  ];

  const filteredActivities = useMemo(() => {
    const base = filterType === 'all' ? activities : activities.filter((a) => a.type === filterType);
    const q = searchTerm.trim().toLowerCase();
    if (!q) return base;

    return base.filter((a) => {
      const hay = `${a.action} ${a.user} ${a.details} ${a.type}`.toLowerCase();
      return hay.includes(q);
    });
  }, [filterType, searchTerm, activities]);

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 pt-20 md:pt-8 px-4 sm:px-8">
        
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Activity Registry</h1>
            <p className="text-gray-500 mt-2 font-sans italic">
              "Chronological oversight of all platform events and institutional updates."
            </p>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-red-50 shadow-sm font-sans text-[10px] font-black text-[#722F37] uppercase tracking-widest">
             <ShieldCheck size={16} className="text-amber-500" /> Vault Synchronized
          </div>
        </header>

        {/* Audit Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-10 font-sans">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-[2rem] p-6 shadow-sm border border-red-50 hover:shadow-xl transition-all group">
              <div className="flex items-center justify-between mb-4">
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-tight">{stat.label}</p>
                <div className={`${stat.bg} ${stat.color} p-2 rounded-xl group-hover:scale-110 transition-transform`}>
                   <stat.icon size={18} />
                </div>
              </div>
              <p className="text-3xl font-black text-[#4A0E0E]">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Filter Panel */}
        <div className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-sm border border-red-50 mb-10 font-sans">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-wrap items-center gap-2">
              {['all', 'user', 'job', 'application'].map((type) => (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] transition-all ${
                    filterType === type 
                    ? 'bg-[#722F37] text-white shadow-lg' 
                    : 'bg-gray-50 text-gray-400 hover:text-[#722F37]'
                  }`}
                >
                  {type === 'all' ? 'Full Registry' : `${type} Events`}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input
                type="text"
                placeholder="Search the ledger archives..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm italic"
              />
            </div>
          </div>
        </div>

        {/* Timeline Registry */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-red-50 p-6 md:p-10 mb-10 font-sans">
          <div className="space-y-0">
            {filteredActivities.map((activity, idx) => (
              <div
                key={activity.id}
                className={`flex items-start gap-6 pb-8 pt-8 ${
                  idx !== filteredActivities.length - 1 ? 'border-b border-gray-50' : ''
                } group first:pt-0 last:pb-0`}
              >
                <div className={`${activity.bg} p-4 rounded-2xl flex-shrink-0 shadow-inner group-hover:scale-105 transition-transform`}>
                  <activity.icon className={`w-6 h-6 ${activity.color}`} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <div>
                      <h4 className="font-bold text-[#4A0E0E] text-lg group-hover:text-[#722F37] transition-colors">
                        {activity.action}
                      </h4>
                      <p className="text-sm text-gray-500 mt-1 italic leading-relaxed">
                        <span className="font-black text-gray-900 not-italic uppercase tracking-tighter">
                          {activity.user}
                        </span> 
                        {' • '} {activity.details}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-[10px] font-black text-gray-300 uppercase tracking-widest sm:ml-4 flex-shrink-0">
                      <Clock size={12} /> {activity.timestamp}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {filteredActivities.length === 0 && (
              <div className="py-20 text-center">
                <Archive className="w-12 h-12 text-gray-200 mx-auto mb-4" />
                <p className="text-gray-400 italic font-serif text-lg">No records matched your search in this ledger sector.</p>
              </div>
            )}
          </div>
        </div>

        {/* Load More Action */}
        <div className="text-center pb-20">
          <button className="px-12 py-4 border-2 border-red-50 text-[#722F37] rounded-full font-bold text-xs uppercase tracking-widest hover:bg-[#722F37] hover:text-white transition-all shadow-sm">
            Extract Older Records
          </button>
        </div>

      </main>
    </div>
  );
};

export default ActivityLog;