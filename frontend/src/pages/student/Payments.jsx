import { useState, useEffect } from 'react';
import { 
  IndianRupee, 
  Download, 
  CreditCard, 
  History, 
  CheckCircle, 
  Calendar, 
  ArrowUpRight,
  ShieldCheck,
  Receipt
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const StudentPayments = () => {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    // Mock Data for the Scholar's Financial History
    setTransactions([
      { id: 'INV-1024', course: 'Advanced Physics Vintage', amount: '4,999', date: 'March 01, 2026', method: 'UPI / Card', status: 'Success' },
      { id: 'INV-0982', course: 'Pure Mathematics Reserve', amount: '3,499', date: 'Feb 12, 2026', method: 'Net Banking', status: 'Success' },
      { id: 'INV-0855', course: 'Modern Literature Synthesis', amount: '2,999', date: 'Jan 20, 2026', method: 'UPI', status: 'Success' },
    ]);
  }, []);

  const stats = [
    { label: 'Total Investment', value: '₹11,497', icon: CreditCard, color: 'text-[#722F37]', bg: 'bg-red-50' },
    { label: 'Active Vintages', value: '3', icon: History, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Next Renewal', value: 'April 05', icon: Calendar, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0 max-w-6xl mx-auto">
          
          {/* Header */}
          <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Enrollment Cellar</h1>
              <p className="text-gray-500 font-sans italic mt-1">"Managing your academic investments and institutional receipts."</p>
            </div>
            <div className="flex items-center gap-3">
               <span className="text-xs font-bold text-green-600 bg-green-50 px-4 py-2 rounded-full border border-green-100 flex items-center gap-2">
                 <ShieldCheck size={14} /> Secured by EduWine Pay
               </span>
            </div>
          </header>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 font-sans">
            {stats.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-[2rem] p-7 shadow-sm border border-red-50 hover:shadow-md transition-all">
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

          {/* Main Transaction Registry */}
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-red-50 overflow-hidden font-sans">
            <div className="p-8 border-b border-gray-100 flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <Receipt className="text-[#722F37]" size={22} />
                  <h3 className="text-xl font-bold text-[#4A0E0E] font-serif">Receipt Archive</h3>
               </div>
               <button className="text-xs font-black text-[#722F37] uppercase tracking-widest hover:underline flex items-center gap-1">
                  Download All <Download size={14} />
               </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50 border-b border-gray-100">
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Invoice ID</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400">Vintage Course</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Investment</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-center">Status</th>
                    <th className="py-5 px-8 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {transactions.map((tx) => (
                    <tr key={tx.id} className="hover:bg-red-50/20 transition-colors group">
                      <td className="py-5 px-8">
                        <span className="text-xs font-bold text-gray-400 group-hover:text-[#722F37] transition-colors">{tx.id}</span>
                      </td>
                      <td className="py-5 px-8">
                        <div className="font-bold text-gray-900 group-hover:text-[#722F37] transition-colors">{tx.course}</div>
                        <div className="text-[10px] text-gray-400 font-bold uppercase">{tx.date} • {tx.method}</div>
                      </td>
                      <td className="py-5 px-8 text-center">
                        <div className="flex items-center justify-center gap-1 font-black text-[#4A0E0E]">
                           <IndianRupee size={14} className="text-[#722F37]" /> {tx.amount}
                        </div>
                      </td>
                      <td className="py-5 px-8 text-center">
                        <span className="px-4 py-1 rounded-full bg-green-50 text-green-700 border border-green-100 text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1">
                           <CheckCircle size={10} /> {tx.status}
                        </span>
                      </td>
                      <td className="py-5 px-8 text-right">
                        <button className="p-2 text-gray-300 hover:text-[#722F37] hover:bg-white rounded-xl transition-all shadow-sm">
                           <Download size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {transactions.length === 0 && (
              <div className="p-20 text-center text-gray-400 italic font-serif">
                No financial records found in your academic cellar.
              </div>
            )}
          </div>

          {/* Payment Method Security Note */}
          <div className="mt-8 bg-[#4A0E0E] rounded-[2rem] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl overflow-hidden relative">
             <div className="relative z-10">
                <h4 className="text-lg font-bold flex items-center gap-2">
                   <CreditCard size={20} className="text-amber-400" /> Payment Security
                </h4>
                <p className="text-amber-100/60 text-xs font-sans mt-1 max-w-md">
                  All transactions are encrypted and processed through our institutional gateway. EduWine does not store your full card details.
                </p>
             </div>
             <button className="relative z-10 px-8 py-3 bg-amber-400 text-[#4A0E0E] rounded-full font-bold text-xs uppercase tracking-widest hover:bg-amber-300 transition-all">
                Update Billing Method
             </button>
             <ArrowUpRight className="absolute -right-10 -bottom-10 w-48 h-48 text-white/5 -rotate-12" />
          </div>

        </div>
      </main>
    </div>
  );
};

export default StudentPayments;