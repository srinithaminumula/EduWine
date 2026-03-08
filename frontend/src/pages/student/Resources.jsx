import { useState, useEffect } from 'react';
import { 
  DownloadCloud, 
  Search, 
  FileText, 
  Video, 
  Eye, 
  Filter, 
  BookOpen, 
  ExternalLink,
  Lock,
  Archive,
  RefreshCw,
  FileCode,
  X,
  ShieldAlert,
  ChevronDown
} from 'lucide-react';
import axios from 'axios';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const Resources = () => {
  const { token } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCourse, setSelectedCourse] = useState('All');
  const [selectedType, setSelectedType] = useState('All'); // 🍷 New Filter: Asset Type
  const [sortBy, setSortBy] = useState('newest'); // 🍷 New Filter: Recency
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showPolicy, setShowPolicy] = useState(false); 

  const getAssetMeta = (type) => {
    switch (type?.toUpperCase()) {
      case 'PDF': return { icon: FileText, color: 'text-blue-600', bg: 'bg-blue-50' };
      case 'VIDEO': return { icon: Video, color: 'text-amber-600', bg: 'bg-amber-50' };
      case 'DOCX': return { icon: FileText, color: 'text-indigo-600', bg: 'bg-indigo-50' };
      default: return { icon: FileCode, color: 'text-emerald-600', bg: 'bg-emerald-50' };
    }
  };

  useEffect(() => {
    const fetchMaterials = async () => {
      setLoading(true);
      try {
        const response = await axios.get('http://localhost:3000/api/student/materials', {
          params: { 
            courseFilter: selectedCourse, 
            typeFilter: selectedType,
            sort: sortBy,
            search: searchTerm 
          },
          headers: { Authorization: `Bearer ${token}` }
        });
        setResources(response.data);
      } catch (err) {
        console.error("Vault retrieval failed:", err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchMaterials();
  }, [token, selectedCourse, selectedType, sortBy, searchTerm]);

  const courseOptions = ['All', ...new Set(resources.map(r => r.course_name))];

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0 max-w-6xl mx-auto">
          
          <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Resource Vault</h1>
              <p className="text-gray-500 font-sans italic mt-1 text-sm md:text-base">
                "Accessing the decanted knowledge and lecture materials of your tutors."
              </p>
            </div>
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-2xl border border-red-50 shadow-sm font-sans text-xs font-bold text-[#722F37] uppercase tracking-widest">
               <Archive size={16} /> {resources.length} Assets Available
            </div>
          </header>

          {/* 🍷 Enhanced Search & Multi-Filter Bar */}
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-red-50 mb-10 font-sans">
             <div className="flex flex-col lg:flex-row gap-4 items-center">
                <div className="relative flex-1 w-full">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                   <input 
                    type="text" 
                    placeholder="Search titles or keywords..." 
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                   />
                </div>
                
                <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
                   <div className="flex items-center gap-2 px-3 py-1 bg-red-50 rounded-xl">
                      <Filter size={16} className="text-[#722F37]" />
                      {/* Course Dropdown */}
                      <select 
                        className="bg-transparent border-none text-[#722F37] font-bold text-xs outline-none cursor-pointer py-2"
                        value={selectedCourse}
                        onChange={(e) => setSelectedCourse(e.target.value)}
                      >
                        <option value="All">All Vintages</option>
                        {courseOptions.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                   </div>

                   {/* 🍷 New Option: Asset Type Dropdown */}
                   <select 
                    className="px-4 py-3 bg-gray-50 border-none rounded-xl text-gray-500 font-bold text-xs outline-none cursor-pointer"
                    value={selectedType}
                    onChange={(e) => setSelectedType(e.target.value)}
                   >
                     <option value="All">All Types</option>
                     <option value="PDF">PDF Documents</option>
                     <option value="VIDEO">Video Lessons</option>
                     <option value="DOCX">Lecture Notes</option>
                   </select>

                   {/* 🍷 New Option: Sort Order Dropdown */}
                   <select 
                    className="px-4 py-3 bg-gray-50 border-none rounded-xl text-gray-500 font-bold text-xs outline-none cursor-pointer"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                   >
                     <option value="newest">Newest First</option>
                     <option value="oldest">Oldest First</option>
                   </select>
                </div>
             </div>
          </div>

          {loading && resources.length === 0 ? (
            <div className="flex justify-center py-20">
              <RefreshCw className="animate-spin text-[#722F37]" size={48} />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans text-sm md:text-base">
              {resources.map((item) => {
                const meta = getAssetMeta(item.file_type);
                return (
                  <div key={item.id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-red-50 hover:shadow-xl transition-all group flex flex-col">
                    <div className="flex justify-between items-start mb-6">
                       <div className={`w-14 h-14 ${meta.bg} ${meta.color} rounded-2xl flex items-center justify-center shadow-inner`}>
                          <meta.icon size={28} />
                       </div>
                       <div className="px-3 py-1 bg-gray-50 rounded-lg text-[9px] font-black text-gray-400 uppercase tracking-widest">
                          {item.file_type}
                       </div>
                    </div>

                    <h3 className="text-lg font-bold text-[#4A0E0E] leading-snug mb-1 group-hover:text-[#722F37] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[10px] text-[#722F37] font-black uppercase tracking-widest italic mb-6">
                      {item.course_name}
                    </p>

                    <div className="mt-auto space-y-4">
                      <div className="flex items-center justify-between text-[10px] font-bold text-gray-400 uppercase tracking-tighter">
                         <span className="flex items-center gap-1"><BookOpen size={12}/> {item.file_size}</span>
                         <span>{new Date(item.upload_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                         <button className="flex items-center justify-center gap-2 py-3 bg-gray-50 text-gray-500 rounded-xl hover:bg-gray-100 transition-all font-bold text-xs">
                            <Eye size={16} /> Preview
                         </button>
                         <a 
                          href={`http://localhost:3000${item.file_url}`} 
                          download 
                          className="flex items-center justify-center gap-2 py-3 bg-[#722F37] text-white rounded-xl hover:bg-[#4A0E0E] transition-all font-bold text-xs shadow-md"
                         >
                            <DownloadCloud size={16} className="text-amber-400" /> Save
                         </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {resources.length === 0 && !loading && (
            <div className="p-20 text-center text-gray-400 italic font-serif bg-white rounded-[3rem] border border-dashed border-red-100">
               No academic assets were found in this sector of the vault.
            </div>
          )}

          {/* Access Note */}
          <div className="mt-12 p-6 bg-[#4A0E0E] rounded-[2rem] text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl overflow-hidden relative">
             <div className="relative z-10">
                <h4 className="text-xl font-bold flex items-center gap-2 text-amber-400">
                   <Lock size={20} /> Intellectual Property Notice
                </h4>
                <p className="text-amber-100/60 text-sm font-sans mt-1 max-w-xl italic">
                  All materials are aged exclusively for your personal scholarship. Redistribution or external decanting of vault assets is strictly prohibited.
                </p>
             </div>
             <button 
              onClick={() => setShowPolicy(true)}
              className="relative z-10 px-8 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-white/20 transition-all"
             >
                View Policy
             </button>
             <DownloadCloud className="absolute -right-10 -bottom-10 w-48 h-48 text-white/5 -rotate-12" />
          </div>

          {/* 🍷 Institutional Policy Modal */}
          {showPolicy && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
              <div className="bg-white rounded-[3rem] max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl border border-red-50 flex flex-col animate-in zoom-in-95 duration-300">
                <div className="p-8 border-b border-red-50 flex items-center justify-between bg-red-50/30">
                  <div className="flex items-center gap-3 text-[#722F37]">
                    <ShieldAlert size={28} />
                    <h2 className="text-2xl font-bold font-serif">Vault Usage Policy</h2>
                  </div>
                  <button onClick={() => setShowPolicy(false)} className="p-2 hover:bg-red-100 rounded-full transition-colors text-gray-400">
                    <X size={24} />
                  </button>
                </div>
                
                <div className="p-8 overflow-y-auto font-sans text-gray-600 leading-relaxed space-y-6">
                  <section>
                    <h3 className="font-black text-[#4A0E0E] uppercase text-xs tracking-widest mb-2">1. Personal Scholarship</h3>
                    <p className="text-sm">These materials are provided for the sole purpose of private academic research. You may download and store one (1) copy for offline study on your personal device.</p>
                  </section>
                  <section>
                    <h3 className="font-black text-[#4A0E0E] uppercase text-xs tracking-widest mb-2">2. Digital Decanting Prohibited</h3>
                    <p className="text-sm">Sharing, redistributing, or uploading these assets to public domains or third-party repositories is considered a violation of the Scholar Agreement.</p>
                  </section>
                  <section>
                    <h3 className="font-black text-[#4A0E0E] uppercase text-xs tracking-widest mb-2">3. Intellectual Rights</h3>
                    <p className="text-sm">All lecture notes, video masterclasses, and synthesis documents remain the sole property of the respective Tutors and the EduWine Institute.</p>
                  </section>
                </div>

                <div className="p-8 border-t border-red-50 flex justify-end">
                  <button 
                    onClick={() => setShowPolicy(false)}
                    className="px-10 py-3 bg-[#722F37] text-white rounded-full font-bold text-xs uppercase tracking-widest shadow-lg hover:bg-[#4A0E0E] transition-all"
                  >
                    I Understand
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
};

export default Resources;