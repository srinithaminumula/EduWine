import { useRef, useState } from 'react';
import {
  FilePlus,
  BookOpen,
  IndianRupee,
  Clock,
  Layers,
  FileText,
  Send,
  CheckCircle,
  Eye,
  X,
  Type,
  Video,
  Award,
  Globe,
  Loader2
} from 'lucide-react';
import axios from 'axios'; // 🍷 Added for real-time registry sync
import Sidebar from '../../components/common/Sidebar';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/useAuth'; // 🍷 Using token for authorized posting

const PostCourse = () => {
  const { token } = useAuth(); // 🍷 Authorized tutor credentials
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [previewData, setPreviewData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const formRef = useRef(null);

  const categories = ['Mathematics', 'Science', 'Humanities', 'Technology', 'Business', 'Arts', 'Languages'];
  const levels = ['Beginner', 'Intermediate', 'Advanced', 'Professional'];

  const initialForm = {
    title: '',
    category: '',
    level: '',
    duration: '',
    price: '',
    description: '',
    curriculum: '',
    learningOutcomes: '',
    language: 'English',
    hasCertificate: true,
  };

  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleReview = () => {
    if (!formRef.current) return;
    if (!formRef.current.checkValidity()) {
      formRef.current.reportValidity();
      return;
    }
    setPreviewData(formData);
    setShowReviewModal(true);
  };

  // 🏛️ FIXED: handleSubmit now archives the course to the backend registry
  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    try {
      // 🍷 Mapping frontend keys to tutorController.js expectations
      await axios.post('http://localhost:3000/api/tutor/post-course', {
        courseTitle: previewData.title,
        category: previewData.category,
        academicLevel: previewData.level,
        description: previewData.description,
        learningOutcomes: previewData.learningOutcomes,
        curriculumHighlights: previewData.curriculum,
        enrollmentFee: previewData.price,
        duration: previewData.duration,
        hasCertificate: previewData.hasCertificate
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setShowReviewModal(false);
      setShowSuccessModal(true);
      setFormData(initialForm);
    } catch (err) {
      console.error('Archival Error:', err.message);
      // 🍷 Displaying the specific database error to help debugging
      alert(`Registry Error: ${err.response?.data?.message || "Failed to decant course."}`);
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
                Decant New Course
              </h1>
              <p className="text-gray-500 mt-2 font-sans italic">
                "Curating your academic knowledge into a premium learning experience."
              </p>
            </div>

            <form
              ref={formRef}
              onSubmit={(e) => e.preventDefault()}
              className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-red-100 mb-12"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                
                {/* Section: Course Basics */}
                <div className="md:col-span-2 border-b border-red-50 pb-2">
                   <h2 className="text-xl font-bold text-[#722F37] flex items-center gap-2">
                     <BookOpen size={20} /> Course Identity
                   </h2>
                </div>

                <div className="md:col-span-2 font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Course Title *</label>
                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none"
                    placeholder="e.g. Masterclass in Quantum Theory"
                    required
                  />
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Category *</label>
                  <select name="category" value={formData.category} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none">
                    <option value="">Select Category</option>
                    {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                  </select>
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Academic Level *</label>
                  <select name="level" value={formData.level} onChange={handleChange} required className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none">
                    <option value="">Select Level</option>
                    {levels.map(lvl => <option key={lvl} value={lvl}>{lvl}</option>)}
                  </select>
                </div>

                {/* Section: Content & Outcomes */}
                <div className="md:col-span-2 border-b border-red-50 pb-2 mt-4">
                   <h2 className="text-xl font-bold text-[#722F37] flex items-center gap-2">
                     <Layers size={20} /> Curriculum & Outcomes
                   </h2>
                </div>

                <div className="md:col-span-2 font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Course Description *</label>
                  <textarea name="description" value={formData.description} onChange={handleChange} rows={4} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="Provide a rich overview of the course content..." required />
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Learning Outcomes *</label>
                  <textarea name="learningOutcomes" value={formData.learningOutcomes} onChange={handleChange} rows={3} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="What will the scholars achieve?" required />
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Curriculum Highlights *</label>
                  <textarea name="curriculum" value={formData.curriculum} onChange={handleChange} rows={3} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" placeholder="List the core modules..." required />
                </div>

                {/* Section: Pricing & Commitment */}
                <div className="md:col-span-2 border-b border-red-50 pb-2 mt-4">
                   <h2 className="text-xl font-bold text-[#722F37] flex items-center gap-2">
                     <IndianRupee size={20} /> Pricing & Commitment
                   </h2>
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Enrollment Fee (INR) *</label>
                  <input type="number" name="price" value={formData.price} onChange={handleChange} placeholder="e.g. 2999" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" required />
                </div>

                <div className="font-sans">
                  <label className="block text-sm font-bold text-gray-700 mb-2">Estimated Duration *</label>
                  <input type="text" name="duration" value={formData.duration} onChange={handleChange} placeholder="e.g. 12 Weeks / 40 Hours" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" required />
                </div>

                <div className="md:col-span-2 flex items-center gap-4 font-sans p-4 bg-red-50/50 rounded-2xl border border-red-100">
                  <input 
                    type="checkbox" 
                    name="hasCertificate" 
                    id="hasCertificate"
                    checked={formData.hasCertificate} 
                    onChange={handleChange}
                    className="w-5 h-5 text-[#722F37] rounded focus:ring-[#722F37]" 
                  />
                  <label htmlFor="hasCertificate" className="text-sm font-bold text-[#4A0E0E] flex items-center gap-2">
                    <Award size={18} className="text-amber-500" /> Offer Institutional Certificate upon completion
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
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
                  Review Content
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <Modal isOpen={showReviewModal} onClose={() => setShowReviewModal(false)} title="Chancellor Review">
          <div className="p-2 space-y-6 font-sans">
            <div className="bg-red-50/50 rounded-2xl p-6 border border-red-100">
               <h3 className="text-2xl font-bold text-[#4A0E0E] mb-1 font-serif">{previewData?.title}</h3>
               <p className="text-[#722F37] font-bold text-sm uppercase tracking-widest mb-6">{previewData?.category} | {previewData?.level}</p>
               
               <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-sm">
                  <div className="flex items-center gap-2"><Clock size={16} className="text-[#722F37]"/> {previewData?.duration}</div>
                  <div className="flex items-center gap-2"><IndianRupee size={16} className="text-[#722F37]"/> ₹{previewData?.price} Fee</div>
                  <div className="flex items-center gap-2"><Globe size={16} className="text-[#722F37]"/> {previewData?.language}</div>
                  <div className="flex items-center gap-2"><Award size={16} className="text-amber-500"/> Certified Course</div>
               </div>
            </div>
            
            <div className="space-y-4 px-2">
              <h4 className="font-bold text-[#4A0E0E] uppercase text-xs tracking-widest">Pedagogical Overview</h4>
              <p className="text-sm text-gray-600 leading-relaxed italic">"{previewData?.description}"</p>
            </div>

            <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t">
              <button onClick={() => setShowReviewModal(false)} className="px-8 py-2 font-bold text-gray-400">Refine Draft</button>
              <button 
                onClick={handleFinalSubmit} 
                disabled={isSubmitting}
                className="bg-[#722F37] text-white px-10 py-3 rounded-full font-bold shadow-lg hover:bg-[#4A0E0E] disabled:bg-gray-400 transition-all flex items-center gap-2"
              >
                {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : null}
                {isSubmitting ? 'Archiving...' : 'Publish Vintage'}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {/* Success Modal */}
      {showSuccessModal && (
        <Modal isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)} title="Course Decanted">
          <div className="text-center py-8">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-green-100">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">Education Aged Perfectly</h3>
            <p className="text-gray-500 mt-2 font-sans">The course <span className="font-bold text-[#722F37]">{previewData?.title}</span> is now active in the student cellar.</p>
            <button onClick={() => setShowSuccessModal(false)} className="mt-10 px-12 py-3 bg-[#722F37] text-white rounded-full font-bold shadow-lg">Excellent</button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default PostCourse;