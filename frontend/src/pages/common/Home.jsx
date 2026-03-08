import { useRef, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from '../../components/common/Navbar';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/useAuth'; // 🍷 Added for role-based access
import { 
  Briefcase, 
  Building2, 
  MapPin, 
  CheckCircle, 
  GraduationCap, 
  BookOpen, 
  Users, 
  Video, 
  Search, 
  TrendingUp,
  Star,
  ArrowRight,
  IndianRupee,
  ShieldCheck,
  X,
  Loader2
} from "lucide-react";

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth(); // 🍷 Extract user role from context

  // 🍷 Dynamic State
  const [liveCategories, setLiveCategories] = useState([]);
  const [featuredJobs, setFeaturedJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search & Filter States
  const [jobTitle, setJobTitle] = useState('');
  const [city, setCity] = useState('');
  const [activeTab, setActiveTab] = useState('latest');

  // Modal States
  const [selectedJob, setSelectedJob] = useState(null);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // 🏛️ FETCH HOME REGISTRY
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/home/summary');
        if (response.data.success) {
          setLiveCategories(response.data.categories);
          setFeaturedJobs(response.data.featured);
        }
      } catch (err) {
        console.error("Failed to decant home summary:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchHomeData();
  }, []);

  const staticCategoryMeta = [
    { id: 1, title: 'School Teachers', icon: '🏫', key: 'School' },
    { id: 2, title: 'College Professors', icon: '🎓', key: 'University' },
    { id: 3, title: 'Online Curators', icon: '💻', key: 'Online Tutoring' },
    { id: 4, title: 'Management', icon: '📋', key: 'Management' },
    { id: 5, title: 'Athletics', icon: '⚽', key: 'Sports' },
    { id: 6, title: 'Music & Arts', icon: '🎨', key: 'Arts' },
  ];

  // Merge static UI meta with live counts from backend
  const categories = staticCategoryMeta.map(cat => {
    const liveData = liveCategories.find(l => l.category === cat.key);
    return { ...cat, positions: liveData ? liveData.count : 0 };
  });

  const tabs = [
    { id: 'latest', label: 'Latest Openings', icon: <TrendingUp size={16}/> },
    { id: 'School', label: 'School Jobs', icon: <Building2 size={16}/> },
    { id: 'University', label: 'University', icon: <GraduationCap size={16}/> },
    { id: 'Online Tutoring', label: 'Online Tutoring', icon: <Video size={16}/> },
  ];

  const handleApplySubmit = (e) => {
    e.preventDefault();
    setShowApplyModal(false);
    setShowSuccessModal(true);
  };

  const filteredJobs = activeTab === 'latest' 
    ? featuredJobs 
    : featuredJobs.filter(j => j.category === activeTab);

  return (
    <div className="min-h-screen bg-white font-serif">
      <Navbar />

      {/* Hero Section */}
      <div className="relative min-h-[75vh] flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=2000"
          alt="Library"
          className="absolute inset-0 w-full h-full object-cover scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#4A0E0E]/90 via-[#4A0E0E]/80 to-white" />

        <div className="relative z-10 w-full max-w-6xl px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 backdrop-blur-md border border-amber-400/30 px-4 py-2 rounded-full mb-6">
             <Star size={14} className="text-amber-400 fill-amber-400" />
             <span className="text-amber-100 text-[10px] font-black uppercase tracking-[0.2em] font-sans">The Gold Standard of Pedagogy</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Vintage Quality <br/><span className="text-amber-400">Education</span>
          </h1>
          <p className="text-amber-100/70 text-lg md:text-xl mb-12 italic max-w-2xl mx-auto">
            "Knowledge, much like a fine vintage, requires the right environment and time to reach its full potential."
          </p>

          {/* Search Box */}
          <form onSubmit={(e) => { e.preventDefault(); navigate(`/jobs?search=${jobTitle}&location=${city}`); }} className="bg-white rounded-[2rem] md:rounded-full shadow-2xl p-2 max-w-4xl mx-auto flex flex-col md:flex-row border-4 border-white/20 backdrop-blur-md">
            <div className="flex-1 flex items-center px-4">
              <Search size={20} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search subject or role..."
                className="w-full px-4 py-3 outline-none text-gray-700 font-sans text-sm"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
            </div>
            <div className="hidden md:block w-px h-8 bg-gray-200 self-center" />
            <div className="flex items-center px-4">
              <MapPin size={20} className="text-gray-400" />
              <select 
                className="px-4 py-3 outline-none bg-transparent text-gray-600 font-sans text-sm cursor-pointer"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              >
                <option value="">Global Registry</option>
                <option value="Hyderabad">Hyderabad</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Remote">Remote</option>
              </select>
            </div>
            <button type="submit" className="bg-[#722F37] hover:bg-[#4A0E0E] text-white px-10 py-4 rounded-full font-bold transition-all shadow-lg text-xs uppercase tracking-widest font-sans">
              Enter the Cellar
            </button>
          </form>
        </div>
      </div>

      {/* Categories Grid */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <p className="text-[#722F37] font-black text-[10px] uppercase tracking-[0.3em] mb-2 font-sans">Curated Sectors</p>
              <h2 className="text-3xl md:text-5xl font-bold text-[#4A0E0E]">Premium Categories</h2>
            </div>
            <Link to="/jobs" className="text-gray-400 hover:text-[#722F37] font-bold text-sm flex items-center gap-2 mt-4 md:mt-0 font-sans transition-colors">
              Explore All Vintages <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((cat) => (
              <div 
                key={cat.id} 
                className="bg-[#FDF2F2]/50 p-8 rounded-[2rem] border border-red-50 text-center hover:bg-[#722F37] group transition-all duration-500 cursor-pointer shadow-sm hover:shadow-xl hover:-translate-y-2"
                onClick={() => navigate(`/jobs?category=${cat.key}`)}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">{cat.icon}</div>
                <h3 className="text-sm font-bold text-gray-900 group-hover:text-white transition-colors">{cat.title}</h3>
                <div className="mt-2 text-[10px] font-black text-[#722F37] group-hover:text-amber-400 uppercase tracking-widest font-sans">
                  {cat.positions} Roles
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-24 bg-[#FDF2F2]/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#4A0E0E] mb-4">Registry Openings</h2>
            <div className="flex justify-center gap-2 overflow-x-auto pb-4 no-scrollbar">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest transition-all ${
                    activeTab === tab.id 
                    ? 'bg-[#722F37] text-white shadow-xl scale-105' 
                    : 'bg-white text-gray-400 hover:text-[#722F37]'
                  } font-sans`}
                >
                  {tab.icon} {tab.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 className="w-10 h-10 text-[#722F37] animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredJobs.length > 0 ? filteredJobs.map((job) => (
                <div key={job.id} className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-red-50 hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-amber-400 text-[#4A0E0E] px-6 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-bl-2xl font-sans">
                    Vintage Elite
                  </div>
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-16 h-16 bg-red-50 rounded-2xl flex items-center justify-center text-[#722F37] group-hover:bg-[#722F37] group-hover:text-white transition-all">
                      <GraduationCap size={32} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2 leading-tight">{job.title || job.job_title}</h3>
                      <div className="flex flex-wrap gap-4 text-xs font-bold text-gray-400 uppercase tracking-widest font-sans">
                        <span className="flex items-center gap-1.5"><Building2 size={14} className="text-[#722F37]"/> {job.institution_name}</span>
                        <span className="flex items-center gap-1.5"><MapPin size={14} className="text-[#722F37]"/> {job.location}</span>
                      </div>
                      <div className="mt-6 flex items-center justify-between border-t border-gray-50 pt-6">
                         <div className="flex items-center gap-1 text-[#722F37] font-black text-lg">
                            <IndianRupee size={16} /> {job.salary || `${job.salary_min} - ${job.salary_max}`}
                         </div>
                         
                         {/* 🍷 ROLE-BASED ACTION BUTTON */}
                         {user?.role === 'employer' ? (
                           <button 
                             onClick={() => navigate('/employer/manage-jobs')}
                             className="bg-amber-400 text-[#4A0E0E] px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-amber-500 transition-all shadow-lg"
                           >
                             Manage Role
                           </button>
                         ) : (
                           <button 
                             onClick={() => { setSelectedJob(job); setShowApplyModal(true); }}
                             className="bg-[#722F37] text-white px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-[#4A0E0E] transition-all shadow-lg"
                           >
                             Apply Now
                           </button>
                         )}
                      </div>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="col-span-2 text-center py-20 bg-white/50 rounded-[2rem] border border-dashed border-red-100">
                  <p className="text-gray-400 italic">No vintage openings currently decanted in this category.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 🍷 ENHANCED Scholar Application Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#4A0E0E]/60 backdrop-blur-sm">
           <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl border border-red-50 overflow-hidden font-sans">
              <div className="p-8">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">Scholar Application</h3>
                  <button onClick={() => setShowApplyModal(false)} className="text-gray-300 hover:text-[#722F37]"><X size={24}/></button>
                </div>
                <form onSubmit={handleApplySubmit} className="space-y-4">
                    <div>
                       <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Full Legal Name</label>
                       <input type="text" required className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none font-bold" />
                    </div>
                    <div>
                       <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Registry Email</label>
                       <input type="email" required className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                    </div>
                    
                    {/* 🍷 NEW: Extended Professional Details */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Experience (Years)</label>
                        <select className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl outline-none text-sm font-bold">
                          <option>Fresher</option>
                          <option>1-3 Years</option>
                          <option>3-5 Years</option>
                          <option>5-10 Years</option>
                          <option>10+ Years</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Primary Subject</label>
                        <input type="text" placeholder="e.g. Physics" className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl outline-none text-sm font-bold" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Scholarly Dossier (CV Link)</label>
                      <input type="url" placeholder="https://drive.google.com/..." className="w-full px-5 py-3.5 bg-gray-50 border-none rounded-2xl outline-none text-sm" />
                    </div>

                    <button type="submit" className="w-full mt-6 bg-[#722F37] text-white py-4 rounded-full font-bold uppercase tracking-widest text-xs shadow-xl hover:bg-[#4A0E0E] transition-all">
                      Submit My Full Dossier
                    </button>
                </form>
              </div>
           </div>
        </div>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-[#4A0E0E]/80 backdrop-blur-md">
           <div className="bg-white rounded-[3rem] p-12 max-w-sm w-full text-center shadow-2xl">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-[#4A0E0E] mb-4 font-serif">Archive Confirmed</h3>
              <p className="text-gray-500 text-sm font-sans italic mb-8">"Your scholarly dossier has been decanted into the institution's registry."</p>
              <button onClick={() => setShowSuccessModal(false)} className="w-full bg-[#722F37] text-white py-3 rounded-full font-bold text-xs uppercase tracking-widest">Excellent</button>
           </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-[#4A0E0E] text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 relative z-10 grid grid-cols-1 md:grid-cols-4 gap-16">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-8">
               <div className="w-12 h-12 bg-amber-400 rounded-xl flex items-center justify-center font-bold text-[#4A0E0E] text-2xl">E</div>
               <span className="text-4xl font-bold tracking-tighter">EduWine</span>
            </div>
            <p className="max-w-sm font-sans italic opacity-60 leading-relaxed">Connecting distinguished educators with the world's most prestigious institutions. We preserve the quality of pedagogy.</p>
            <div className="mt-10 flex gap-4">
               <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest">
                  <ShieldCheck size={14} className="text-amber-400" /> Registry Secured
               </div>
            </div>
          </div>
          <div>
            <h4 className="text-amber-400 font-bold mb-6 uppercase text-xs tracking-widest">For Curators</h4>
            <ul className="space-y-4 opacity-70 font-sans text-sm">
              <li><Link to="/register" className="hover:text-amber-400 transition-colors">Post a Vintage Course</Link></li>
              <li><Link to="/register" className="hover:text-amber-400 transition-colors">Register as Tutor</Link></li>
              <li><Link to="/login" className="hover:text-amber-400 transition-colors">Curator Dashboard</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-amber-400 font-bold mb-6 uppercase text-xs tracking-widest">For Scholars</h4>
            <ul className="space-y-4 opacity-70 font-sans text-sm">
              <li><Link to="/jobs" className="hover:text-amber-400 transition-colors">Browse the Registry</Link></li>
              <li><Link to="/login" className="hover:text-amber-400 transition-colors">Scholar Terminal</Link></li>
              <li><Link to="/register" className="hover:text-amber-400 transition-colors">Begin Enrollment</Link></li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-20 pt-8 border-t border-white/5 opacity-40 text-[10px] font-black uppercase tracking-[0.4em] font-sans">
          &copy; 2026 EduWine • Fine Academic Preservation
        </div>
        <BookOpen className="absolute -right-20 -bottom-20 w-96 h-96 text-white opacity-[0.02] -rotate-12 pointer-events-none" />
      </footer>
    </div>
  );
};

export default Home;