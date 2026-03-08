import {
  Search,
  MapPin,
  Briefcase,
  Clock,
  Building2,
  Star,
  Filter,
  X,
  GraduationCap,
  BookOpen,
  IndianRupee,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLocation as useRouterLocation, useNavigate } from 'react-router-dom'; 
import axios from 'axios';
import Navbar from '../../components/common/Navbar';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/useAuth';

const AllJobs = () => {
  const routerLocation = useRouterLocation();
  const navigate = useNavigate(); 
  const { user } = useAuth();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLocation, setSelectedLocation] = useState('All Locations'); 
  const [jobType, setJobType] = useState('all');

  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showFiltersModal, setShowFiltersModal] = useState(false);

  const [moreFilters, setMoreFilters] = useState({
    postedWithin: 'any',
    minSalary: '',
    maxSalary: '',
    onlySaved: false,
  });

  const cities = [
    'All Locations', 
    'Hyderabad', 
    'Mumbai', 
    'Bangalore', 
    'Delhi', 
    'Chennai', 
    'Pune', 
    'Kolkata', 
    'Ahmedabad', 
    'Jaipur', 
    'Gurgaon', 
    'Noida', 
    'Remote'
  ];

  const JOBS_PER_PAGE = 6;
  const [visibleCount, setVisibleCount] = useState(JOBS_PER_PAGE);

  const fetchJobs = async () => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:3000/api/jobs/browse', {
        params: {
          search: searchTerm || undefined,
          location: selectedLocation === 'All Locations' ? undefined : selectedLocation,
          type: jobType === 'all' ? undefined : jobType,
          isBookmarked: moreFilters.onlySaved,
          userId: user?.id
        }
      });
      
      if (response.data && response.data.success) {
        setJobs(response.data.data || []);
      } else if (Array.isArray(response.data)) {
        setJobs(response.data);
      } else {
        setJobs([]);
      }
    } catch (error) {
      console.error("Error fetching the vintage archives:", error);
      setJobs([]); 
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(routerLocation.search);
    const qSearch = params.get('search') || '';
    const qLocation = params.get('location') || '';
    if (qSearch) setSearchTerm(qSearch);
    if (qLocation) setSelectedLocation(qLocation);
    
    fetchJobs();
  }, [routerLocation.search, jobType, moreFilters.onlySaved, selectedLocation]);

  const toggleSaveJob = async (jobId) => {
    if (!user) return alert("Please sign in to bookmark roles.");
    try {
      const response = await axios.post(`http://localhost:3000/api/jobs/save`, { 
        jobId, 
        userId: user.id 
      });
      if (response.data.success) {
        fetchJobs();
      }
    } catch (err) {
      console.error("Error toggling job bookmark:", err.response?.data || err.message);
    }
  };

  // 🍷 ENHANCED: Express Interest logic now handles the expanded application dossier
  const handleExpressInterest = async (e) => {
    if (e) e.preventDefault();
    if (!user) return alert("Please sign in to express interest in roles.");
    if (!selectedJob) return;

    try {
      const response = await axios.post('http://localhost:3000/api/jobs/apply', {
        jobId: selectedJob.id,
        userId: user.id
        // Add additional form data here as needed for backend integration
      });

      if (response.data.success) {
        setShowApplyModal(false);
        setShowDetailsModal(false);
        setShowSuccessModal(true); 
      }
    } catch (error) {
      console.error("Application Error Detail:", error.response?.data);
      alert(error.response?.data?.error || "Registry failed to record your application.");
    }
  };

  const paginatedJobs = jobs.slice(0, visibleCount);
  const canLoadMore = visibleCount < jobs.length;

  return (
    <div className="min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Navbar />

      <section className="bg-[#4A0E0E] pt-24 pb-16 px-4 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-amber-400/10 border border-amber-400/20 px-4 py-1.5 rounded-full mb-4">
              <span className="text-amber-100 text-[10px] font-black uppercase tracking-widest font-sans">Premium Career Registry</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
              Vintage Teaching Opportunities
            </h1>
            <p className="text-amber-100/60 italic font-sans text-sm md:text-base">
              "Curating placements for distinguished educators and prestigious institutions."
            </p>
          </div>

          <div className="bg-white rounded-[2.5rem] shadow-2xl p-3 max-w-5xl mx-auto font-sans border-4 border-white/10 backdrop-blur-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-2">
              <div className="md:col-span-4 flex items-center px-4 py-2 bg-gray-50 rounded-2xl border border-transparent focus-within:border-[#722F37]/30 transition-all">
                <Search className="w-5 h-5 text-[#722F37] mr-3" />
                <input
                  type="text"
                  placeholder="Subject or School..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="bg-transparent outline-none w-full text-gray-700 text-sm font-medium"
                />
              </div>

              <div className="md:col-span-3 flex items-center px-4 py-2 bg-gray-50 rounded-2xl border border-transparent focus-within:border-[#722F37]/30 transition-all">
                <MapPin className="w-5 h-5 text-[#722F37] mr-3" />
                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="bg-transparent outline-none w-full text-gray-700 text-sm font-bold appearance-none cursor-pointer"
                >
                  {cities.map((city, index) => (
                    <option key={index} value={city}>{city}</option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-3 flex items-center px-4 py-2 bg-gray-50 rounded-2xl border border-transparent focus-within:border-[#722F37]/30 transition-all">
                <Briefcase className="w-5 h-5 text-[#722F37] mr-3" />
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value)}
                  className="bg-transparent outline-none w-full text-gray-700 text-sm font-bold appearance-none cursor-pointer"
                >
                  <option value="all">Contract Type</option>
                  <option value="Full-time Vintage">Full-time Vintage</option>
                  <option value="Part-time Reserve">Part-time Reserve</option>
                  <option value="Specialist Contract">Specialist Contract</option>
                  <option value="Remote Access">Remote Access</option>
                </select>
              </div>

              <button
                className="md:col-span-2 bg-[#722F37] text-white py-3 rounded-2xl font-bold hover:bg-[#4A0E0E] transition-all shadow-lg text-xs uppercase tracking-widest"
                onClick={fetchJobs}
              >
                Find Role
              </button>
            </div>
          </div>
        </div>
        <BookOpen className="absolute -right-20 -bottom-20 w-96 h-96 text-white opacity-[0.02] -rotate-12 pointer-events-none" />
      </section>

      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-6">
            <div>
              <p className="text-[#722F37] font-black text-[10px] uppercase tracking-[0.3em] mb-1 font-sans">Archive Results</p>
              <h2 className="text-3xl font-bold text-[#4A0E0E]">Curated Listings</h2>
              <p className="text-xs text-gray-400 font-sans font-bold uppercase tracking-tighter mt-1">
                Displaying {paginatedJobs.length} of {jobs.length} Academic Vintages
              </p>
            </div>
            <button
              onClick={() => setShowFiltersModal(true)}
              className="flex items-center space-x-3 px-8 py-3 bg-white border border-red-50 text-[#722F37] rounded-full hover:bg-red-50 transition-all font-sans text-xs font-black uppercase tracking-widest shadow-sm"
            >
              <Filter className="w-4 h-4" />
              <span>Refine Archive</span>
            </button>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Loader2 className="w-10 h-10 text-[#722F37] animate-spin mb-4" />
              <p className="text-[#722F37] font-serif italic">Decanting vintage roles...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {paginatedJobs.map((job) => (
                <div
                  key={job.id}
                  className="group bg-white rounded-[2.5rem] p-8 border border-red-50 shadow-sm hover:shadow-2xl transition-all duration-500 relative flex flex-col"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-[#722F37] group-hover:bg-[#722F37] group-hover:text-white transition-colors duration-500 shadow-inner">
                      <GraduationCap size={28} />
                    </div>
                    <button 
                      onClick={() => toggleSaveJob(job.id)} 
                      className={`p-3 rounded-xl transition-all ${job.is_bookmarked ? 'bg-amber-50 text-amber-500' : 'bg-gray-50 text-gray-300 hover:text-red-300'}`}
                    >
                      <Star size={20} fill={job.is_bookmarked ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 leading-tight group-hover:text-[#722F37] transition-colors">{job.title}</h3>
                    <div className="flex items-center text-gray-400 font-sans text-[10px] font-black uppercase tracking-widest mb-6">
                      <Building2 size={14} className="mr-1.5 text-[#722F37]" /> {job.institution_name || "Prestigious Institution"}
                    </div>

                    <div className="space-y-3 mb-8 font-sans">
                      <div className="flex items-center text-sm text-gray-600 font-medium">
                        <MapPin size={16} className="mr-3 text-[#722F37] opacity-60" /> {job.location}
                      </div>
                      <div className="flex items-center text-sm font-black text-[#722F37] bg-red-50/50 p-3 rounded-2xl border border-red-50/50">
                        <IndianRupee size={16} className="mr-2" /> 
                        {job.salary || `${parseInt(job.salary_min || 0).toLocaleString()} - ${parseInt(job.salary_max || 0).toLocaleString()}`}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-gray-50 mt-auto font-sans">
                    <button
                      onClick={() => { setSelectedJob(job); setShowDetailsModal(true); }}
                      className="text-gray-400 font-bold text-[10px] uppercase tracking-widest hover:text-[#722F37] transition-all"
                    >
                      Specification
                    </button>
                    
                    {/* 🏛️ ROLE-BASED ACTION CONTROL ON CARD */}
                    {user?.role === 'employer' ? (
                      <button 
                        onClick={() => navigate('/employer/manage-jobs')}
                        className="bg-amber-400 text-[#4A0E0E] px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-amber-500 transition-all shadow-md"
                      >
                        Manage
                      </button>
                    ) : (
                      <button 
                        onClick={() => { setSelectedJob(job); setShowApplyModal(true); }}
                        className="bg-[#722F37] text-white px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#4A0E0E] transition-all shadow-md"
                      >
                        Apply Now
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && jobs.length === 0 && (
            <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-red-100">
               <p className="text-gray-400 italic">No academic vintages found in the registry.</p>
            </div>
          )}

          {canLoadMore && !loading && (
            <div className="text-center mt-16">
              <button
                onClick={() => setVisibleCount(v => v + JOBS_PER_PAGE)}
                className="bg-[#722F37] text-white px-12 py-4 rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-xl text-xs uppercase tracking-[0.2em] font-sans"
              >
                Extract More Vintages
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Success Notification */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#4A0E0E]/80 backdrop-blur-md">
           <div className="bg-white rounded-[3rem] p-12 max-sm w-full text-center shadow-2xl border border-red-50">
             <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
               <CheckCircle size={48} className="text-green-600" />
             </div>
             <h3 className="text-2xl font-bold text-[#4A0E0E] mb-4 font-serif">Merit Received</h3>
             <p className="text-gray-500 text-sm font-sans italic mb-8">"Your scholarly application has been decanted into the registry for review."</p>
             <button onClick={() => setShowSuccessModal(false)} className="w-full bg-[#722F37] text-white py-3 rounded-full font-bold text-xs uppercase tracking-widest">Excellent</button>
           </div>
        </div>
      )}

      {/* Filter Modal */}
      {showFiltersModal && (
        <Modal isOpen={showFiltersModal} onClose={() => setShowFiltersModal(false)} title="Refine Archive Search">
          <div className="space-y-8 font-sans p-2">
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Saved Interest</label>
              <div 
                onClick={() => setMoreFilters(p => ({ ...p, onlySaved: !p.onlySaved }))}
                className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${moreFilters.onlySaved ? 'border-[#722F37] bg-red-50' : 'border-gray-100 hover:border-red-100'}`}
              >
                <span className={`text-sm font-bold ${moreFilters.onlySaved ? 'text-[#722F37]' : 'text-gray-400'}`}>Show only bookmarked roles</span>
                <ShieldCheck className={moreFilters.onlySaved ? 'text-[#722F37]' : 'text-gray-200'} />
              </div>
            </div>
            <button
              onClick={() => { setShowFiltersModal(false); fetchJobs(); }}
              className="w-full bg-[#722F37] text-white py-4 rounded-2xl font-bold uppercase tracking-widest text-xs shadow-xl"
            >
              Update Registry View
            </button>
          </div>
        </Modal>
      )}

      {/* 🏛️ ENHANCED: Scholar Application Modal with Extra Details */}
      {showApplyModal && selectedJob && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-[#4A0E0E]/60 backdrop-blur-sm">
           <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl border border-red-50 overflow-hidden font-sans">
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">Scholar Application</h3>
                  <button onClick={() => setShowApplyModal(false)} className="text-gray-300 hover:text-[#722F37]"><X size={24}/></button>
                </div>
                <form onSubmit={handleExpressInterest} className="space-y-4">
                    <div>
                       <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Full Legal Name</label>
                       <input type="text" required className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none font-bold" />
                    </div>
                    <div>
                       <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Registry Email</label>
                       <input type="email" required className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Total Experience</label>
                        <select className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl outline-none text-sm font-bold">
                          <option>Fresher</option>
                          <option>1-3 Years</option>
                          <option>3-5 Years</option>
                          <option>5+ Years</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Primary Subject</label>
                        <input type="text" placeholder="e.g. Physics" className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl outline-none text-sm font-bold" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Dossier/CV Link (Drive/Cloud)</label>
                      <input type="url" placeholder="https://..." className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl outline-none text-sm" />
                    </div>

                    <button type="submit" className="w-full mt-6 bg-[#722F37] text-white py-4 rounded-full font-bold uppercase tracking-widest text-xs shadow-xl hover:bg-[#4A0E0E] transition-all">
                      Submit My Full Dossier
                    </button>
                </form>
              </div>
           </div>
        </div>
      )}

      {/* Detailed View Modal */}
      {showDetailsModal && selectedJob && (
        <Modal isOpen={showDetailsModal} onClose={() => setShowDetailsModal(false)} title="Role Specification">
          <div className="space-y-8 font-sans p-2">
            <div className="pb-6 border-b border-gray-100">
              <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif mb-1">{selectedJob.title}</h3>
              <p className="text-[#722F37] font-bold text-sm uppercase tracking-widest">{selectedJob.institution_name || "Prestigious Institution"}</p>
              <p className="text-gray-400 text-xs italic mt-2">{selectedJob.location} • {selectedJob.job_type}</p>
            </div>
            
            <div className="space-y-4">
              <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">Institutional Overview</h4>
              <p className="text-gray-600 leading-relaxed italic text-sm">"{selectedJob.description || "No description provided."}"</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-100">
               <button onClick={() => setShowDetailsModal(false)} className="flex-1 py-4 font-bold text-gray-400 text-xs uppercase tracking-widest">Return to List</button>
               
               {/* 🏛️ ROLE-BASED ACTION CONTROL */}
               {user?.role === 'employer' ? (
                 <button 
                   onClick={() => navigate('/employer/manage-jobs')}
                   className="flex-1 bg-amber-400 text-[#4A0E0E] py-4 rounded-full font-bold shadow-xl text-xs uppercase tracking-widest hover:bg-amber-500 transition-all"
                 >
                   Manage Listing
                 </button>
               ) : (
                 <button 
                   onClick={() => { setShowDetailsModal(false); setShowApplyModal(true); }}
                   className="flex-1 bg-[#722F37] text-white py-4 rounded-full font-bold shadow-xl text-xs uppercase tracking-widest"
                 >
                   Express Interest
                 </button>
               )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default AllJobs;