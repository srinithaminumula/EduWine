import { useState, useEffect } from 'react';
import { User, Save, CheckCircle, GraduationCap, BookOpen, Loader2 } from 'lucide-react';
import axios from 'axios';
import Sidebar from '../../components/common/Sidebar';
import Modal from '../../components/common/Modal';
import { useAuth } from '../../context/useAuth';

const Profile = () => {
  const { user, token } = useAuth(); // 🍷 Accessing digital pass for the registry

  // 🍷 Excised Photo Modal and File states
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const countryCodes = ['+91', '+1', '+44', '+61', '+971'];

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    countryCode: '+91',
    phone: '',
    highestQualification: '',
    specialization: '',
    experience: '',
    currentCity: '',
    interestedInTeaching: true,
  });

  // 🍷 Decanting current merits from the backend cellar
  const fetchProfileData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3000/api/teacher/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const data = response.data;
      setFormData({
        fullName: data.full_name || '',
        email: data.email || '',
        countryCode: '+91', // Defaulting to your UI preference
        phone: data.phone_number || '',
        highestQualification: data.highest_qualification || '',
        specialization: data.specialization || '',
        experience: data.experience || '',
        currentCity: data.current_city || '',
        interestedInTeaching: data.interested_in_teaching ?? true,
      });
    } catch (err) {
      console.error("Registry Retrieval Error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchProfileData();
  }, [token]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name === 'phone') {
      const cleaned = value.replace(/\D/g, '').slice(0, 15);
      setFormData((prev) => ({ ...prev, phone: cleaned }));
      return;
    }
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  // 🍷 Excised handleFileChange and handlePhotoUpload

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // 🍷 Refining vintage profile merits in the PostgreSQL database
      await axios.put('http://localhost:3000/api/teacher/profile', {
        full_name: formData.fullName,
        phone_number: formData.phone,
        highest_qualification: formData.highestQualification,
        subject_specialization: formData.specialization,
        teaching_experience: formData.experience,
        current_institution: formData.currentCity,
        online_interest: formData.interestedInTeaching
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setSuccessMessage('Merits and profile updated successfully!');
      setShowSuccessModal(true);
    } catch (err) {
      console.error("Profile Refinement Error:", err.message);
      alert("Error refining your academic merits. Please check your connection.");
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-[#FDF2F2]/30 items-center justify-center font-serif">
        <Loader2 className="w-12 h-12 text-[#722F37] animate-spin" />
        <span className="ml-4 text-xl italic text-[#4A0E0E]">Opening your academic vault...</span>
      </div>
    );
  }

  return (
    <div className="font-serif">
      <Sidebar />

      <div className="ml-0 md:ml-64 min-h-screen bg-[#FDF2F2]/30 p-4 sm:p-6">
        {/* Header */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-bold text-[#4A0E0E]">Teacher Profile Settings</h1>
          <p className="text-gray-600 mt-2 font-sans italic">
            "Refining your academic merits for top-tier institutions."
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-red-100 overflow-hidden">
          
          {/* Profile Picture Section (READ ONLY) */}
          <div className="p-6 sm:p-8 bg-gradient-to-r from-white to-red-50/50 border-b border-gray-100 flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-8">
            <div className="relative">
              <div className="w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-[#722F37] to-[#4A0E0E] rounded-2xl flex items-center justify-center text-amber-400 text-4xl font-bold shadow-lg">
                {formData.fullName?.charAt(0).toUpperCase() || 'E'}
              </div>
              {/* 🍷 Excised Camera Toggle Button */}
            </div>

            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-bold text-gray-900">{formData.fullName || 'Professor User'}</h3>
              <p className="text-[#722F37] font-sans font-semibold text-sm uppercase tracking-widest">{formData.highestQualification || 'Academic Professional'}</p>
              <p className="text-gray-500 font-sans mt-1">{formData.email}</p>
              {/* 🍷 Excised Upload Portrait Button */}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 sm:p-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              
              {/* Personal Information */}
              <div className="sm:col-span-2 border-b border-red-50 pb-2">
                <h3 className="text-xl font-bold text-[#4A0E0E] flex items-center gap-2">
                  <User className="w-5 h-5 text-[#722F37]" /> Personal Merits
                </h3>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 font-sans">Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none font-sans"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 font-sans">Highest Qualification</label>
                <select
                  name="highestQualification"
                  value={formData.highestQualification}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none font-sans"
                >
                  <option value="">Select Qualification</option>
                  <option value="B.Ed">B.Ed (Bachelor of Education)</option>
                  <option value="M.Ed">M.Ed (Master of Education)</option>
                  <option value="PhD">PhD / Doctorate</option>
                  <option value="MA/MSc">MA / M.Sc</option>
                  <option value="M.Phil">M.Phil</option>
                  <option value="NET/SLET">NET / SLET Qualified</option>
                </select>
              </div>

              {/* Phone with Country Code */}
              <div className="sm:col-span-1">
                <label className="block text-sm font-bold text-gray-700 mb-2 font-sans">Contact Number</label>
                <div className="flex border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-[#722F37]">
                  <select
                    name="countryCode"
                    value={formData.countryCode}
                    onChange={handleChange}
                    className="bg-gray-100 px-3 py-3 border-r outline-none font-sans font-bold text-[#722F37]"
                  >
                    {countryCodes.map(code => <option key={code} value={code}>{code}</option>)}
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 outline-none font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 font-sans">Primary Subject Specialization</label>
                <input
                  type="text"
                  name="specialization"
                  value={formData.specialization}
                  onChange={handleChange}
                  placeholder="e.g. Organic Chemistry, Medieval History"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none font-sans"
                />
              </div>

              {/* Professional Information */}
              <div className="sm:col-span-2 border-b border-red-50 pb-2 mt-6">
                <h3 className="text-xl font-bold text-[#4A0E0E] flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#722F37]" /> Professional Details
                </h3>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 font-sans">Total Teaching Experience</label>
                <input
                  type="text"
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  placeholder="e.g. 8 Years"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none font-sans"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 font-sans">Current Institution</label>
                <input
                  type="text"
                  name="currentCity"
                  value={formData.currentCity}
                  onChange={handleChange}
                  placeholder="Current School or College"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none font-sans"
                />
              </div>
            </div>

            {/* Teaching Preference Checkbox */}
            <div className="sm:col-span-2 flex items-center gap-3 mt-10 p-5 bg-[#FDF2F2] rounded-2xl border border-red-100">
              <input
                type="checkbox"
                name="interestedInTeaching"
                checked={formData.interestedInTeaching}
                onChange={handleChange}
                className="h-5 w-5 text-[#722F37] border-gray-300 rounded focus:ring-[#722F37]"
              />
              <label className="text-[#4A0E0E] font-bold font-sans text-sm">
                I am interested in Online Specific Tutoring roles in addition to Offline positions.
              </label>
            </div>

            {/* Buttons */}
            <div className="mt-12 flex flex-col sm:flex-row justify-end gap-4">
              <button
                type="button"
                onClick={() => fetchProfileData()} // 🍷 Discard and reload current merits
                className="px-8 py-3 border-2 border-gray-200 rounded-full font-bold text-gray-500 hover:bg-gray-50 transition-all font-sans"
              >
                Discard Changes
              </button>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 bg-[#722F37] text-white px-10 py-3 rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-lg font-sans"
              >
                <Save className="w-5 h-5" />
                <span>Save Vintage Profile</span>
              </button>
            </div>
          </form>
        </div>

        {/* 🍷 Excised Photo Modal JSX Section */}

        {/* Success Modal */}
        {showSuccessModal && (
          <Modal isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)} title="Excellent!">
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-green-200">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <p className="text-2xl font-bold text-[#4A0E0E]">{successMessage}</p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="mt-8 px-12 py-3 bg-[#722F37] text-white rounded-full font-bold hover:bg-[#4A0E0E] shadow-lg transition-all"
              >
                Close
              </button>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
};

export default Profile;