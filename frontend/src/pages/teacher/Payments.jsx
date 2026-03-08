import React, { useState, useEffect } from 'react';
import { 
  CreditCard, 
  Download, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Filter, 
  Search,
  IndianRupee 
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const TeacherPayments = () => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Mock Data for EduWine Teacher Earnings
    setTransactions([
      {
        id: 'TXN-001',
        institution: 'Heritage International School',
        date: '2026-03-01',
        amount: '65,000',
        type: 'Salary',
        status: 'Paid',
      },
      {
        id: 'TXN-002',
        institution: 'St. Xavier’s College',
        date: '2026-02-15',
        amount: '12,000',
        type: 'Bonus/Merit',
        status: 'Paid',
      },
      {
        id: 'TXN-003',
        institution: 'Global Academy',
        date: '2026-02-01',
        amount: '65,000',
        type: 'Salary',
        status: 'Processing',
      },
    ]);
  }, []);

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Paid': return 'bg-green-100 text-green-700 border border-green-200';
      case 'Processing': return 'bg-amber-100 text-amber-700 border border-amber-200';
      case 'Failed': return 'bg-red-100 text-red-700 border border-red-200';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        {/* Mobile Spacing Fix */}
        <div className="pt-14 md:pt-0">
          
          <header className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-[#4A0E0E]">Financial Records</h1>
              <p className="text-gray-500 font-sans italic">Track your earnings and vintage merits disbursements.</p>
            </div>
            <button className="flex items-center justify-center gap-2 bg-[#722F37] text-white px-6 py-2.5 rounded-full font-bold font-sans text-sm hover:bg-[#4A0E0E] transition-all shadow-md">
              <Download size={18} />
              Export Statement
            </button>
          </header>

          {/* Overview Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="bg-gradient-to-br from-[#722F37] to-[#4A0E0E] p-6 rounded-2xl shadow-xl text-white relative overflow-hidden">
              <CreditCard className="absolute -right-4 -bottom-4 w-32 h-32 text-white/10 rotate-12" />
              <p className="text-amber-200/80 text-sm font-sans font-bold uppercase tracking-wider mb-1">Total Earnings</p>
              <h2 className="text-4xl font-bold flex items-center gap-2">
                <IndianRupee size={28} /> 1,42,000
              </h2>
              <div className="mt-4 flex items-center gap-2 text-green-400 text-sm font-sans">
                <ArrowUpRight size={16} />
                <span>+12% from last month</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
              <p className="text-gray-400 text-sm font-sans font-bold uppercase tracking-wider mb-1">Pending Clearance</p>
              <h2 className="text-3xl font-bold text-gray-900">₹65,000</h2>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-center">
              <p className="text-gray-400 text-sm font-sans font-bold uppercase tracking-wider mb-1">Next Payout Date</p>
              <h2 className="text-3xl font-bold text-gray-900 font-serif">April 01</h2>
            </div>
          </div>

          {/* Transaction Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h3 className="text-xl font-bold text-[#4A0E0E]">Earnings History</h3>
              <div className="flex gap-2 font-sans">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <input 
                    type="text" 
                    placeholder="Search Institution..." 
                    className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm outline-none focus:ring-2 focus:ring-[#722F37]"
                  />
                </div>
                <button className="p-2 border border-gray-200 rounded-lg text-gray-500 hover:bg-gray-50">
                  <Filter size={18} />
                </button>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left font-sans">
                <thead>
                  <tr className="bg-gray-50 text-gray-400 text-xs font-bold uppercase tracking-widest border-b">
                    <th className="px-6 py-4">Transaction ID</th>
                    <th className="px-6 py-4">Employer / Institution</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4">Status</th>
                  </tr>
                </thead>
                <tbody className="text-sm divide-y divide-gray-100">
                  {transactions.map((txn) => (
                    <tr key={txn.id} className="hover:bg-red-50/30 transition-colors">
                      <td className="px-6 py-4 font-medium text-gray-400">{txn.id}</td>
                      <td className="px-6 py-4">
                        <div className="font-bold text-gray-900">{txn.institution}</div>
                      </td>
                      <td className="px-6 py-4 text-gray-600">{txn.date}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-[10px] font-bold uppercase">
                          {txn.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-gray-900">₹{txn.amount}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(txn.status)}`}>
                          {txn.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {transactions.length === 0 && (
              <div className="p-20 text-center text-gray-400 italic">
                No financial records found in the cellar.
              </div>
            )}
            
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-center">
              <button className="text-[#722F37] text-sm font-bold hover:underline">
                View All Transactions
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default TeacherPayments;