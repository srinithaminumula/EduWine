import React, { useState, useMemo } from 'react';
import { 
  IndianRupee, 
  Search, 
  Filter, 
  Download, 
  CheckCircle, 
  XCircle, 
  Clock, 
  ArrowUpRight, 
  ArrowDownLeft,
  ShieldCheck,
  Receipt,
  FileText
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const PaymentsLog = () => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Mock Global Transaction Data
  const [transactions] = useState([
    {
      id: 'TXN-88201',
      entity: 'John Doe',
      role: 'Scholar',
      course: 'Advanced Physics Vintage',
      amount: '4,999',
      date: 'March 05, 2026',
      type: 'Credit',
      method: 'UPI / Razorpay',
      status: 'Settled'
    },
    {
      id: 'TXN-88195',
      entity: 'MCARE Hospital',
      role: 'Employer',
      course: 'Institutional Subscription',
      amount: '25,000',
      date: 'March 04, 2026',
      type: 'Credit',
      method: 'Bank Transfer',
      status: 'Settled'
    },
    {
      id: 'TXN-88182',
      entity: 'Dr. Julian Vintner',
      role: 'Tutor',
      course: 'Monthly Payout',
      amount: '12,450',
      date: 'March 01, 2026',
      type: 'Debit',
      method: 'IMPS',
      status: 'Processing'
    },
    {
      id: 'TXN-88170',
      entity: 'Sarah Johnson',
      role: 'Scholar',
      course: 'Pure Math Reserve',
      amount: '3,499',
      date: 'Feb 28, 2026',
      type: 'Credit',
      method: 'Credit Card',
      status: 'Failed'
    }
  ]);

  const filteredTransactions = useMemo(() => {
    const base = filterStatus === 'all' ? transactions : transactions.filter((t) => t.status.toLowerCase() === filterStatus.toLowerCase());
    const q = searchTerm.trim().toLowerCase();
    if (!q) return base;
    return base.filter((t) => `${t.id} ${t.entity} ${t.course} ${t.method}`.toLowerCase().includes(q));
  }, [filterStatus, searchTerm, transactions]);

  const stats = [
    { label: 'Platform Volume', value: '₹14.2L', icon: IndianRupee, color: 'text-[#722F37]', bg: 'bg-red-50' },
    { label: 'Settled Today', value: '₹42,850', icon: ShieldCheck, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Pending Payouts', value: '₹1.1L', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 pt-20 md:pt-8 px-4 sm:px-8">
        {/* Header */}
        <header className="mb-10 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Global Payment Ledger</h1>
            <p className="text-gray-500 mt-2 font-sans italic">"Comprehensive oversight of all platform capital flows and financial integrity."</p>
          </div>
          <button className="bg-[#722F37] text-white px-8 py-3.5 rounded-full hover:bg-[#4A0E0E] font-bold font-sans text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl transition-all">
            <Download size={18} className="text-amber-400" /> Export Financial Audit
          </button>
        </header>

        {/* Financial Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 font-sans">
          {stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-[2rem] p-7 shadow-sm border border-red-50 hover:shadow-md transition-all">
              <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} shadow-inner`}>
                  <stat.icon size={28} />
                </div>
                <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                  <p className="text-2xl font-black text-[#4A0E0E]">{stat.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filter & Search Terminal */}
        <div className="bg-white rounded-[2.5rem] p-6 shadow-sm border border-red-50 mb-10 font-sans">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="flex flex-wrap items-center gap-3">
              {['all', 'settled', 'processing', 'failed'].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all ${
                    filterStatus === status ? 'bg-[#722F37] text-white shadow-lg' : 'bg-gray-50 text-gray-400 hover:text-[#722F37]'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
              <input 
                type="text" 
                placeholder="Search Txn ID, Entity, or Method..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm"
              />
            </div>
          </div>
        </div>

        {/* Global Registry Table */}
        <div className="bg-white rounded-[2.5rem] shadow-sm border border-red-50 overflow-hidden font-sans mb-12">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50/50 border-b border-gray-100">
                <tr>
                  <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Transaction ID</th>
                  <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Entity & Course</th>
                  <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Amount</th>
                  <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Protocol</th>
                  <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Status</th>
                  <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filteredTransactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-red-50/20 transition-colors group">
                    <td className="py-5 px-8 font-bold text-gray-400 group-hover:text-[#722F37] text-xs transition-colors">{tx.id}</td>
                    <td className="py-5 px-8">
                      <div className="flex flex-col">
                        <span className="font-bold text-gray-900 leading-tight">{tx.entity}</span>
                        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter italic">
                          {tx.role} • {tx.course}
                        </span>
                      </div>
                    </td>
                    <td className="py-5 px-8 text-center">
                      <div className="flex flex-col items-center">
                        <div className={`flex items-center font-black text-lg ${tx.type === 'Credit' ? 'text-green-600' : 'text-red-600'}`}>
                          {tx.type === 'Credit' ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                          <IndianRupee size={16} />{tx.amount}
                        </div>
                        <span className="text-[9px] font-black text-gray-300 uppercase">{tx.date}</span>
                      </div>
                    </td>
                    <td className="py-5 px-8 text-center text-xs font-bold text-gray-500 italic">{tx.method}</td>
                    <td className="py-5 px-8 text-center">
                      <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest border ${
                        tx.status === 'Settled' ? 'bg-green-50 text-green-700 border-green-100' :
                        tx.status === 'Processing' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                        'bg-red-50 text-red-700 border-red-100'
                      }`}>
                        {tx.status}
                      </span>
                    </td>
                    <td className="py-5 px-8 text-right">
                      <button className="p-3 text-gray-300 hover:text-[#722F37] hover:bg-white rounded-xl transition-all shadow-sm">
                        <Receipt size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filteredTransactions.length === 0 && (
            <div className="p-20 text-center text-gray-400 italic font-serif">No financial records detected in this sector of the vault.</div>
          )}
        </div>

        {/* Security Note */}
        <div className="bg-[#4A0E0E] rounded-[2.5rem] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl overflow-hidden relative mb-12">
          <div className="relative z-10">
            <h4 className="text-xl font-bold flex items-center gap-3">
              <ShieldCheck size={24} className="text-amber-400" /> Gateway Integrity Note
            </h4>
            <p className="text-amber-100/60 text-sm font-sans mt-2 max-w-2xl italic">
              "All transactions are aged through the institutional gateway. Real-time encryption is active. Payouts for tutors are processed on the first day of the following month."
            </p>
          </div>
          <button className="relative z-10 px-8 py-3 bg-amber-400 text-[#4A0E0E] rounded-full font-bold text-xs uppercase tracking-widest hover:bg-amber-300 transition-all shadow-lg">
            Audit Gateway Logs
          </button>
          <IndianRupee className="absolute -right-10 -bottom-10 w-48 h-48 text-white/5 -rotate-12 pointer-events-none" />
        </div>
      </main>
    </div>
  );
};

export default PaymentsLog;