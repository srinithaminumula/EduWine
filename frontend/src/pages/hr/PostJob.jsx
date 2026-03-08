import { useRef, useState } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  Users,
  Phone,
  FileText,
  Send,
  CheckCircle,
  Type,
  Building2,
  IndianRupee,
  Calendar,
  ClipboardList,
  Gift,
  GraduationCap,
  BookOpen,
  Award,
  Eye,
  X
} from 'lucide-react';
import axios from 'axios'; // 🍷 Added for real-time registry sync
import Sidebar from '../../components/common/Sidebar';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/useAuth'; // 🍷 Using token for authorized posting

const PostJob = () => {
  const { token } = useAuth(); // 🍷 Authorized employer credentials
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formRef = useRef(null);

  const countryCodes = ['+91', '+1', '+44', '+61'];
  const experienceOptions = ['Fresher', '1-3 Years', '3-5 Years', '5-10 Years', '10+ Years'];
  const boardOptions = ['CBSE', 'ICSE', 'IB', 'State Board', 'IGCSE', 'University Level'];
  const gradeLevels = ['Primary (1-5)', 'Middle School (6-8)', 'Secondary (9-10)', 'Sr. Secondary (11-12)', 'Undergraduate', 'Postgraduate'];
  
  // 🍷 Shared Location List with AllJobs.jsx
  const cities = [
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

  const initialForm = {
    title: '',
    department: '',
    board: '',
    gradeLevel: '',
    location: '',
    jobType: 'School', // 🍷 Default to 'School' to match Home Page categories
    experience: '',
    salary: '',
    positions: '1',
    description: '',
    requirements: '',
    benefits: '',
    deadline: '',
    countryCode: '+91',
    phone: '',
  };

  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      const cleaned = value.replace(/\D/g, '').slice(0, 15);
      setFormData((prev) => ({ ...prev, phone: cleaned }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleReview = () => {
    if (!formRef.current) return;
    if (!formRef.current.checkValidity()) {
      formRef.current.reportValidity();
      return;
    }
    setPreviewData({ ...formData, fullPhone: `${formData.countryCode}${formData.phone}` });
    setShowReviewModal(true);
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      // 🍷 REFINED: Explicitly mapping keys to match employerController.js postNewJob
      await axios.post('http://localhost:3000/api/employer/post-job', {
        jobTitle: previewData.title, // 🍷 Matches backend destructuring
        description: previewData.description,
        location: previewData.location,
        salary: previewData.salary,
        jobType: previewData.jobType,
        experience: previewData.experience,
        board: previewData.board,
        gradeLevel: previewData.gradeLevel,
        status: 'active' // 🍷 Ensures immediate decanting to the frontend
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setShowReviewModal(false);
      setShowSuccessModal(true);
      setFormData(initialForm);
    } catch (err) {
      console.error('Registry Error:', err.message);
      alert(`Failed to decant role: ${err.response?.data?.message || err.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="font-serif">
      <Sidebar />

      <div className="min-h-screen bg-[#FDF2F2]/30 pt-16 md:pt-8 md:ml-64">
        <div className="w-full px-4 sm:px-8 py-6 flex justify-center">
          <div className="w-full lg:w-[85%] xl:w-[75%]">
            
            <div className="mb-10 text-center md:text-left">
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">
                Post Academic Vacancy
              </h1>
              <p className="text-gray-600 mt-2 font-sans italic">
                "Invite the finest academic talent to join your institution's legacy."
              </p>
            </div>

            <form
              ref={formRef}
              onSubmit={(e) => e.preventDefault()}
              className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-red-100 mb-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                <div className="md:col-span-2 border-b border-red-50 pb-2">
                   <h2 className="text-xl font-bold text-[#722F37] flex items-center gap-2">
                     <BookOpen size={20} /> Role Definition
                   </h2>
                </div>

                <div className="md:col-span-2 font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Job Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none transition-all"
                    placeholder="e.g. Senior Lecturer - Theoretical Physics"
                    required
                  />
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Subject / Department *</label>
                  <input
                    type="text"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none"
                    placeholder="e.g. Mathematics"
                    required
                  />
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Educational Board *</label>
                  <select name="board" value={formData.board} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none">
                    <option value="">Select Board</option>
                    {boardOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Job Category *</label>
                  <select name="jobType" value={formData.jobType} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none">
                    <option value="School">School Teachers</option>
                    <option value="University">College Professors</option>
                    <option value="Online Tutoring">Online Curators</option>
                  </select>
                </div>

                <div className="md:col-span-2 border-b border-red-50 pb-2 mt-4">
                   <h2 className="text-xl font-bold text-[#722F37] flex items-center gap-2">
                     <GraduationCap size={20} /> Candidate Criteria
                   </h2>
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Grade Level *</label>
                  <select name="gradeLevel" value={formData.gradeLevel} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none">
                    <option value="">Select Level</option>
                    {gradeLevels.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Experience Level *</label>
                  <select name="experience" value={formData.experience} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none">
                    <option value="">Select Years</option>
                    {experienceOptions.map(opt => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                </div>

                <div className="md:col-span-2 border-b border-red-50 pb-2 mt-4">
                   <h2 className="text-xl font-bold text-[#722F37] flex items-center gap-2">
                     <MapPin size={20} /> Logistics & Compensation
                   </h2>
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Location *</label>
                  <select 
                    name="location" 
                    value={formData.location} 
                    onChange={handleChange} 
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none appearance-none cursor-pointer" 
                    required
                  >
                    <option value="">Select City</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>{city}</option>
                    ))}
                  </select>
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Salary Range</label>
                  <input type="text" name="salary" value={formData.salary} onChange={handleChange} placeholder="e.g. 60,000 - 85,000" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                </div>

                <div className="md:col-span-2 font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Academic Description *</label>
                  <textarea name="description" value={formData.description} onChange={handleChange} rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="Detail the pedagogical approach and responsibilities..." required />
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-red-50 flex flex-col sm:flex-row justify-end gap-4">
                <button
                  type="button"
                  onClick={() => setFormData(initialForm)}
                  className="px-10 py-3 border-2 border-gray-200 text-gray-500 rounded-full font-bold hover:bg-gray-50 transition-all font-sans uppercase tracking-widest text-sm"
                >
                  Clear Form
                </button>
                <button
                  type="button"
                  onClick={handleReview}
                  className="px-12 py-4 bg-[#722F37] text-white rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-xl flex items-center justify-center gap-3 font-sans uppercase tracking-widest text-sm"
                >
                  <Eye size={20} className="text-amber-400" />
                  Review Posting
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {showReviewModal && (
        <Modal isOpen={showReviewModal} onClose={() => setShowReviewModal(false)} title="Institutional Review">
          <div className="p-2 space-y-6 font-sans">
            <div className="bg-red-50/50 rounded-2xl p-6 border border-red-100">
               <h3 className="text-2xl font-bold text-[#4A0E0E] mb-1 font-serif">{previewData?.title}</h3>
               <p className="text-[#722F37] font-bold text-sm uppercase tracking-widest mb-6">{previewData?.department} | {previewData?.board}</p>
               
               <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                  <div className="flex items-center gap-2 font-semibold"><MapPin size={16} className="text-[#722F37]"/> {previewData?.location}</div>
                  <div className="flex items-center gap-2 font-semibold"><Users size={16} className="text-[#722F37]"/> {previewData?.positions} Openings</div>
                  <div className="flex items-center gap-2 font-semibold"><Award size={16} className="text-[#722F37]"/> {previewData?.experience}</div>
                  <div className="flex items-center gap-2 font-semibold"><Clock size={16} className="text-[#722F37]"/> {previewData?.jobType}</div>
               </div>
            </div>
            
            <div className="space-y-4 px-2">
              <h4 className="font-bold text-[#4A0E0E] uppercase text-xs tracking-widest">Academic Description</h4>
              <p className="text-sm text-gray-600 leading-relaxed italic">"{previewData?.description}"</p>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t">
              <button onClick={() => setShowReviewModal(false)} className="px-8 py-2 font-bold text-gray-400">Edit Details</button>
              <button 
                onClick={handleFinalSubmit} 
                disabled={isSubmitting}
                className="bg-[#722F37] text-white px-10 py-3 rounded-full font-bold shadow-lg hover:bg-[#4A0E0E] disabled:bg-gray-400 transition-all"
              >
                {isSubmitting ? 'Archiving...' : 'Publish to Cellar'}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {showSuccessModal && (
        <Modal isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)} title="Position Published">
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-green-100">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">Vintage Role Active</h3>
            <p className="text-gray-500 mt-2 font-sans">The vacancy for <span className="font-bold text-[#722F37]">{previewData?.title}</span> is now decanting to all qualified teachers.</p>
            <button onClick={() => setShowSuccessModal(false)} className="mt-10 px-12 py-3 bg-[#722F37] text-white rounded-full font-bold shadow-lg uppercase tracking-widest text-xs">Excellent</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PostJob;