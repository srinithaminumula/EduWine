import React, { useState } from 'react';
import { 
  Download, 
  FileText, 
  Users, 
  Briefcase, 
  IndianRupee, 
  X, 
  CheckCircle, 
  Calendar, 
  Filter, 
  TrendingUp,
  ShieldCheck,
  Archive
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const Reports = () => {
  const [notification, setNotification] = useState(null);
  const [dateRange, setDateRange] = useState({
    from: '2025-12-09',
    to: '2026-01-09'
  });

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDateChange = (e) => {
    const { name, value } = e.target;
    setDateRange(prev => ({ ...prev, [name]: value }));
  };

  const handleApplyFilter = () => {
    showNotification(`Archive filter applied: ${dateRange.from} to ${dateRange.to}`);
  };

  const handleGenerateReport = (reportTitle) => {
    showNotification(`Decanting ${reportTitle}...`);
    setTimeout(() => {
      showNotification(`${reportTitle} archived successfully!`);
    }, 1500);
  };

  const handleDownloadReport = (reportTitle) => {
    showNotification(`Extracting ${reportTitle} from vault...`);
  };

  const handleDownloadAll = () => {
    showNotification('Preparing full pedagogical audit for download...');
    setTimeout(() => {
      showNotification('Global registry backup complete!');
    }, 2000);
  };

  const reportTypes = [
    {
      title: 'Scholar Analytics Registry',
      description: 'Comprehensive analysis of scholar registrations, maturation rates, and activity.',
      icon: Users,
      color: 'text-blue-600',
      bg: 'bg-blue-50',
      period: 'Last 30 days',
      size: '2.4 MB'
    },
    {
      title: 'Opportunity Success Audit',
      description: 'Overview of clinical placements, application flows, and institutional success rates.',
      icon: Briefcase,
      color: 'text-green-600',
      bg: 'bg-green-50',
      period: 'Last 30 days',
      size: '1.8 MB'
    },
    {
      title: 'Revenue & Transaction Ledger',
      description: 'Financial synthesis including premium vintages and institutional subscriptions.',
      icon: IndianRupee,
      color: 'text-amber-600',
      bg: 'bg-amber-50',
      period: 'Last 30 days',
      size: '1.2 MB'
    },
    {
      title: 'Institutional Engagement Report',
      description: 'Detailed breakdown of hospital interactions and recruitment metrics.',
      icon: ShieldCheck,
      color: 'text-[#722F37]',
      bg: 'bg-red-50',
      period: 'Last 30 days',
      size: '2.0 MB'
    }
  ];

  const quickStats = [
    { label: 'Total Archives', value: '48', change: '+12%', color: 'text-blue-600' },
    { label: 'New Records', value: '8', change: '+3', color: 'text-green-600' },
    { label: 'Global Audits', value: '156', change: '+28%', color: 'text-amber-600' },
    { label: 'Vault Schedules', value: '4', change: '0', color: 'text-[#722F37]' }
  ];

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 pt-20 md:pt-8 px-4 sm:px-8">
        
        {/* Header */}
        <header className="mb-10 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Analytics & Audits</h1>
            <p className="text-gray-500 mt-2 font-sans italic">
              "Generating pedagogical insights and financial syntheses from the EduWine registry."
            </p>
          </div>
          <button
            onClick={handleDownloadAll}
            className="bg-[#722F37] text-white px-8 py-3.5 rounded-full hover:bg-[#4A0E0E] font-bold font-sans text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl transition-all"
          >
            <Download size={18} className="text-amber-400" />
            Download Global Archive
          </button>
        </header>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 font-sans">
          {quickStats.map((stat, index) => (
            <div key={index} className="bg-white rounded-[2rem] p-6 shadow-sm border border-red-50 hover:shadow-md transition-all">
              <div className="flex items-center justify-between mb-3">
                <p className="text-gray-400 text-[10px] font-black uppercase tracking-widest leading-tight">{stat.label}</p>
                <div className={`text-[10px] font-black ${stat.color} flex items-center gap-0.5`}>
                   <TrendingUp size={10} /> {stat.change}
                </div>
              </div>
              <p className="text-3xl font-black text-[#4A0E0E]">{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Audit Filter Panel */}
        <div className="bg-white rounded-[2.5rem] p-6 md:p-8 shadow-sm border border-red-50 mb-10 font-sans">
          <div className="flex flex-col lg:flex-row lg:items-end gap-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1">
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Registry Start Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#722F37] w-4 h-4" />
                  <input
                    type="date"
                    name="from"
                    value={dateRange.from}
                    onChange={handleDateChange}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Registry End Date</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-[#722F37] w-4 h-4" />
                  <input
                    type="date"
                    name="to"
                    value={dateRange.to}
                    onChange={handleDateChange}
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-bold"
                  />
                </div>
              </div>
            </div>

            <button
              onClick={handleApplyFilter}
              className="px-10 py-3.5 bg-red-50 text-[#722F37] rounded-full font-bold text-xs uppercase tracking-widest hover:bg-red-100 transition-all flex items-center justify-center gap-2"
            >
              <Filter size={16} /> Apply Archive Filter
            </button>
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10 font-sans">
          {reportTypes.map((report, index) => (
            <div key={index} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-red-50 hover:shadow-xl transition-all group relative overflow-hidden">
              <div className="flex items-start justify-between mb-6">
                <div className={`${report.bg} p-4 rounded-2xl shadow-inner group-hover:scale-110 transition-transform`}>
                  <report.icon className={`w-7 h-7 ${report.color}`} />
                </div>
                <button
                  onClick={() => handleDownloadReport(report.title)}
                  className="p-3 text-gray-300 hover:text-[#722F37] hover:bg-red-50 rounded-xl transition-all shadow-sm"
                >
                  <Download size={20} />
                </button>
              </div>

              <h3 className="text-xl font-bold text-[#4A0E0E] mb-2">{report.title}</h3>
              <p className="text-sm text-gray-500 italic mb-8 leading-relaxed">"{report.description}"</p>

              <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                <div className="flex items-center gap-6">
                  <span className="flex items-center gap-1.5 text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                    <FileText size={14} className="text-[#722F37]" /> {report.size}
                  </span>
                  <span className="text-[10px] font-black text-gray-400 uppercase tracking-tighter">
                    {report.period}
                  </span>
                </div>
                <button
                  onClick={() => handleGenerateReport(report.title)}
                  className="text-[#722F37] font-black text-[10px] uppercase tracking-[0.2em] hover:underline"
                >
                  Decant Now →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Scheduled Audits */}
        <div className="bg-[#4A0E0E] rounded-[2.5rem] p-8 md:p-10 text-white shadow-2xl relative overflow-hidden mb-12">
          <div className="relative z-10">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3 font-serif">
               <Archive size={24} className="text-amber-400" /> Automated Vault Audits
            </h2>

            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between p-6 bg-white/5 backdrop-blur-md rounded-[2rem] border border-white/10 gap-4 group hover:bg-white/10 transition-all">
                <div className="flex items-center gap-5">
                  <div className="bg-amber-400/20 p-4 rounded-2xl border border-amber-400/20">
                    <FileText className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-lg font-bold">Monthly Global Scholarship Report</p>
                    <p className="text-xs text-amber-100/60 font-sans italic">Scheduled for the 1st of every month • Archives full system health</p>
                  </div>
                </div>
                <span className="px-5 py-2 bg-green-500/20 text-green-400 rounded-full text-[10px] font-black uppercase tracking-widest border border-green-500/30">Vault Active</span>
              </div>
            </div>
          </div>
          <ShieldCheck className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5 -rotate-12 pointer-events-none" />
        </div>
      </main>

      {/* Success Notification */}
      {notification && (
        <div className="fixed top-6 right-6 left-6 md:left-auto z-[100] animate-in slide-in-from-right font-sans">
          <div className={`flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border ${
            notification.type === 'success' ? 'bg-[#4A0E0E] text-white border-amber-400/30' : 'bg-blue-600 text-white border-blue-400'
          }`}>
            <CheckCircle size={20} className="text-amber-400" />
            <span className="font-bold text-sm tracking-wide">{notification.message}</span>
            <button onClick={() => setNotification(null)} className="ml-2 hover:bg-white/20 p-1 rounded-lg transition-colors">
               <X size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports;