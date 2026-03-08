import React, { useState, useEffect } from 'react';
import { 
  IndianRupee, 
  Download, 
  ArrowUpRight, 
  TrendingUp, 
  Calendar, 
  History, 
  CreditCard,
  CheckCircle,
  Clock
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const TutorPayments = () => {
  const [payouts, setPayouts] = useState([]);

  useEffect(() => {
    // Mock Data for EduWine Online Tutor Earnings
    setPayouts([
      { id: 'PAY-8821', month: 'February 2026', course: 'Advanced Physics Vintage', amount: '24,500', status: 'Disbursed', date: '2026-03-01' },
      { id: 'PAY-8740', month: 'January 2026', course: 'Pure Mathematics Reserve', amount: '18,200', status: 'Disbursed', date: '2026-02-01' },
      { id: 'PAY-8602', month: 'December 2025', course: 'Calculus 101', amount: '12,400', status: 'Disbursed', date: '2026-01-01' },
    ]);
  }, []);

  const stats = [
    { label: 'Total Revenue', value: '₹55,100', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Pending Payout', value: '₹8,400', icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Next Cycle', value: 'April 01', icon: Calendar, color: 'text-[#722F37]', bg: 'bg-red-50' },
  ];

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          
          {/* Header */}
          <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Earnings Cellar</h1>
              <p className="text-gray-500 font-sans italic mt-1">"Tracking the financial growth of your pedagogical legacy."</p>
            </div>
            <button className="flex items-center justify-center gap-2 bg-[#722F37] text-white px-8 py-3 rounded-full font-bold font-sans text-sm hover:bg-[#4A0E0E] transition-all shadow-xl">
              <Download size={18} className="text-amber-400" />
              Download Statement
            </button>
          </header>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 font-sans">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-3xl p-7 shadow-sm border border-red-50 hover:shadow-md transition-all">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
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

          {/* Revenue Chart Placeholder / Banner */}
          <div className="bg-[#4A0E0E] rounded-[2rem] p-8 md:p-12 mb-10 text-white relative overflow-hidden shadow-2xl">
             <div className="relative z-10">
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Payout Overview</h2>
                <p className="text-amber-100/60 max-w-lg font-sans leading-relaxed">
                  Your pedagogical assets are maturing. Revenues from student enrollments are automatically processed and decanted to your account on the 1st of every month.
                </p>
                <div className="mt-8 flex gap-4">
                   <div className="bg-white/10 px-6 py-3 rounded-2xl border border-white/10 backdrop-blur-md">
                      <span className="block text-[10px] uppercase font-bold text-amber-400 mb-1">Active Scholars</span>
                      <span className="text-xl font-bold font-sans">245</span>
                   </div>
                   <div className="bg-white/10 px-6 py-3 rounded-2xl border border-white/10 backdrop-blur-md">
                      <span className="block text-[10px] uppercase font-bold text-amber-400 mb-1">Course Rating</span>
                      <span className="text-xl font-bold font-sans">4.9/5.0</span>
                   </div>
                </div>
             </div>
             <TrendingUp className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5 -rotate-12" />
          </div>

          {/* Disbursement History Table */}
          <div className="bg-white rounded-[2rem] shadow-sm border border-red-50 overflow-hidden font-sans">
            <div className="p-8 border-b border-gray-100 flex items-center gap-3">
               <History className="text-[#722F37]" size={20} />
               <h3 className="text-xl font-bold text-[#4A0E0E]">Disbursement Archive</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-100">
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Transaction ID</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Month / Course</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Amount</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Status</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {payouts.map((pay) => (
                    <tr key={pay.id} className="hover:bg-red-50/20 transition-colors group">
                      <td className="py-5 px-8">
                        <span className="text-xs font-bold text-gray-400 group-hover:text-[#722F37] transition-colors">{pay.id}</span>
                      </td>
                      <td className="py-5 px-8">
                        <div className="font-bold text-gray-900">{pay.month}</div>
                        <div className="text-[10px] text-[#722F37] font-bold uppercase">{pay.course}</div>
                      </td>
                      <td className="py-5 px-8">
                        <div className="flex items-center gap-1 font-black text-[#4A0E0E]">
                           <IndianRupee size={14} className="text-[#722F37]" /> {pay.amount}
                        </div>
                      </td>
                      <td className="py-5 px-8 text-center">
                        <span className="px-4 py-1 rounded-full bg-green-50 text-green-700 border border-green-100 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-1 w-max mx-auto">
                           <CheckCircle size={10} /> {pay.status}
                        </span>
                      </td>
                      <td className="py-5 px-8 text-right font-bold text-gray-400 text-sm">
                        {pay.date}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {payouts.length === 0 && (
              <div className="p-20 text-center text-gray-400 italic font-serif">
                No financial records found in the current cycle.
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TutorPayments;