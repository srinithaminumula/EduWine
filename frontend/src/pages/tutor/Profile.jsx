import { useState } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  GraduationCap, 
  BookOpen, 
  Award, 
  Save, 
  Camera,
  Globe,
  CheckCircle
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const TutorProfile = () => {
  const { user } = useAuth();
  const [showSuccess, setShowSuccess] = useState(false);

  const [formData, setFormData] = useState({
    fullName: user?.fullName || 'Dr. Julian Vintner',
    email: user?.email || 'chancellor@edu-wine.com',
    phone: '+91 98765 43210',
    location: 'Hyderabad, Telangana',
    bio: 'Dedicated academician with over 15 years of experience in higher education. Specialized in curriculum aging and pedagogical excellence.',
    specialization: 'Quantum Physics & Theoretical Mechanics',
    qualification: 'PhD in Physics - Stanford University',
    website: 'www.professor-vintner.edu',
    profileImage: null,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          
          {/* Header */}
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Tutor Dossier</h1>
            <p className="text-gray-500 font-sans italic mt-1">"Refining your academic identity for the global cellar."</p>
          </header>

          <form onSubmit={handleSubmit} className="max-w-5xl space-y-8">
            
            {/* Identity & Avatar Section */}
            <div className="bg-white rounded-[2rem] p-6 md:p-10 shadow-sm border border-red-50 relative overflow-hidden">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <div className="relative group">
                  <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-[#722F37] to-[#4A0E0E] flex items-center justify-center text-amber-400 text-4xl font-bold shadow-xl overflow-hidden">
                    {formData.profileImage ? (
                      <img src={formData.profileImage} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      formData.fullName.split(' ').map(n => n[0]).join('')
                    )}
                  </div>
                  <label className="absolute -bottom-2 -right-2 p-2 bg-white rounded-xl shadow-lg border border-red-50 text-[#722F37] cursor-pointer hover:bg-red-50 transition-colors">
                    <Camera size={18} />
                    <input type="file" className="hidden" accept="image/*" />
                  </label>
                </div>

                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-2xl font-bold text-gray-900">{formData.fullName}</h2>
                  <p className="text-[#722F37] font-sans font-bold uppercase tracking-widest text-sm mb-4">
                    {formData.specialization}
                  </p>
                  <div className="flex flex-wrap justify-center md:justify-start gap-4">
                    <span className="flex items-center gap-1 text-xs font-bold text-gray-400 font-sans uppercase">
                      <GraduationCap size={14} className="text-[#722F37]" /> {formData.qualification}
                    </span>
                    <span className="flex items-center gap-1 text-xs font-bold text-gray-400 font-sans uppercase">
                      <MapPin size={14} className="text-[#722F37]" /> {formData.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Information Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
              
              {/* Core Credentials */}
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-red-50">
                <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-8 border-b border-red-50 pb-2 flex items-center gap-2">
                  <User size={16} className="text-[#722F37]" /> Basic Merits
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Full Name</label>
                    <input name="fullName" value={formData.fullName} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Official Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Campus Phone</label>
                      <input name="phone" value={formData.phone} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Academic Portal</label>
                      <input name="website" value={formData.website} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Professional Narrative */}
              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-red-50">
                <h3 className="text-sm font-black text-gray-400 uppercase tracking-[0.2em] mb-8 border-b border-red-50 pb-2 flex items-center gap-2">
                  <BookOpen size={16} className="text-[#722F37]" /> Pedagogy & Bio
                </h3>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Specialization</label>
                    <input name="specialization" value={formData.specialization} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-2">Professional Philosophy</label>
                    <textarea name="bio" value={formData.bio} onChange={handleChange} rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl outline-none resize-none italic text-gray-600" />
                  </div>
                </div>
              </div>

            </div>

            {/* Save Button */}
            <div className="flex justify-end pt-4 font-sans">
              <button
                type="submit"
                className="bg-[#722F37] text-white px-12 py-4 rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-xl flex items-center justify-center gap-3 text-sm uppercase tracking-widest"
              >
                <Save size={20} className="text-amber-400" />
                Preserve Dossier
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right font-sans">
          <div className="bg-[#4A0E0E] text-white flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border border-amber-400/30">
            <CheckCircle className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm">Institutional profile refined and saved.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TutorProfile;