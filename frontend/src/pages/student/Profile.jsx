import { useState, useEffect, useRef } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  Award, 
  Save, 
  Camera,
  CheckCircle,
  BookOpen,
  Calendar,
  RefreshCw
} from 'lucide-react';
import axios from 'axios';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const StudentProfile = () => {
  const { token } = useAuth();
  const fileInputRef = useRef(null); 
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    bio: '',
    major: '',
    institution: '',
    joinedDate: '',
    profileImage: null, // Local preview URL (blob)
    serverImage: null,  // Database path from PostgreSQL
  });

  // 🍷 Fetch real Scholar records on load
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        const data = response.data;
        setFormData({
          fullName: data.full_name || '',
          email: data.email || '',
          phone: data.phone_number || '',
          location: data.registry_region || '',
          bio: data.academic_bio || '', 
          major: data.subject_specialization || 'Quantum Sciences & Humanities',
          institution: data.current_institution || 'EduWine Academic Cellar',
          joinedDate: new Date(data.created_at || Date.now()).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          profileImage: null,
          serverImage: data.profile_image || null, // 🍷 Capture the path from your PostgreSQL cellar
        });
      } catch (err) {
        console.error("Failed to fetch dossier:", err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchProfile();
  }, [token]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // 🍷 Handle local image preview
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setFormData((prev) => ({ ...prev, profileImage: previewUrl }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // 🍷 Multipart/form-data synchronization
    const submissionData = new FormData();
    submissionData.append('full_name', formData.fullName);
    submissionData.append('phone_number', formData.phone);
    submissionData.append('registry_region', formData.location);
    submissionData.append('subject_specialization', formData.major);
    submissionData.append('current_institution', formData.institution);
    submissionData.append('academic_bio', formData.bio);
    
    // Use the ref to get the actual file
    if (fileInputRef.current && fileInputRef.current.files[0]) {
      submissionData.append('profileImage', fileInputRef.current.files[0]);
    }

    try {
      const response = await axios.put('http://localhost:3000/api/profile/update', submissionData, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data' 
        }
      });

      // 🍷 Update serverImage state immediately with the new path
      if (response.data.profile_image) {
        setFormData(prev => ({ ...prev, serverImage: response.data.profile_image }));
      }

      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      alert("Dossier synchronization failed.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !showSuccess) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#FDF2F2]">
        <RefreshCw className="animate-spin text-[#722F37]" size={48} />
      </div>
    );
  }

  // 🍷 Portrait Source Logic: Local Preview > Server Path > Initial Fallback
  const portraitSrc = formData.profileImage || 
    (formData.serverImage ? `http://localhost:3000${formData.serverImage}` : null);

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Scholar Dossier</h1>
            <p className="text-gray-500 font-sans italic mt-1">"Curating your academic identity within the EduWine registry."</p>
          </header>

          <form onSubmit={handleSubmit} className="max-w-5xl space-y-8">
            
            <div className="bg-white rounded-[2rem] p-6 md:p-10 shadow-sm border border-red-50 relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative group">
                  {/* 🍷 Avatar Box: Corrected to use portraitSrc */}
                  <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-[#722F37] to-[#4A0E0E] flex items-center justify-center text-amber-400 text-4xl font-bold shadow-xl overflow-hidden">
                    {portraitSrc ? (
                      <img src={portraitSrc} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      formData.fullName ? formData.fullName.split(' ').map(n => n[0]).join('') : 'S'
                    )}
                  </div>
                  <label className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-lg border border-red-50 text-[#722F37] cursor-pointer hover:bg-red-50 transition-colors">
                    <Camera size={18} />
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*" 
                      onChange={handleImageChange} 
                    />
                  </label>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl font-bold text-gray-900">{formData.fullName}</h2>
                  <p className="text-[#722F37] font-sans font-bold uppercase tracking-widest text-sm mb-4">
                    {formData.major}
                  </p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400 font-sans uppercase">
                      <GraduationCap size={14} className="text-[#722F37]" /> {formData.institution}
                    </span>
                    <span className="flex items-center gap-1.5 text-xs font-bold text-gray-400 font-sans uppercase">
                      <Calendar size={14} className="text-[#722F37]" /> Enrolled Since {formData.joinedDate}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-red-50">
                <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-8 border-b border-red-50 pb-2 flex items-center gap-2">
                  <User size={16} className="text-[#722F37]" /> Personal Records
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Legal Name</label>
                    <input name="fullName" value={formData.fullName} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Contact Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" disabled />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Phone</label>
                      <input name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Region</label>
                      <input name="location" value={formData.location} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-red-50">
                <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-8 border-b border-red-50 pb-2 flex items-center gap-2">
                  <BookOpen size={16} className="text-[#722F37]" /> Academic Bio
                </h3>
                <div className="space-y-6">
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Academic Major/Focus</label>
                    <input name="major" value={formData.major} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Educational Statement</label>
                    <textarea name="bio" value={formData.bio} onChange={handleChange} rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none resize-none italic text-gray-600" />
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#4A0E0E] rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
               <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                     <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center border border-white/10">
                        <Award size={32} className="text-amber-400" />
                     </div>
                     <div>
                        <h4 className="text-xl font-bold">Merit Distinction</h4>
                        <p className="text-amber-100/60 font-sans text-sm">You are in the top 10% of Scholars this cycle.</p>
                     </div>
                  </div>
                  <button type="button" className="px-8 py-3 bg-amber-400 text-[#4A0E0E] rounded-full font-bold font-sans text-xs uppercase tracking-widest hover:bg-amber-300 transition-all">
                      View Transcript
                  </button>
               </div>
               <Award className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 -rotate-12" />
            </div>

            <div className="flex justify-end pt-4 font-sans">
              <button
                type="submit"
                className="bg-[#722F37] text-white px-12 py-4 rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-xl flex items-center justify-center gap-3 text-sm uppercase tracking-widest"
              >
                <Save size={20} className="text-amber-400" />
                Synchronize Dossier
              </button>
            </div>
          </form>
        </div>
      </main>

      {showSuccess && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right font-sans">
          <div className="bg-[#4A0E0E] text-white flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border border-amber-400/30">
            <CheckCircle className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm">Scholar records synchronized successfully.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentProfile;