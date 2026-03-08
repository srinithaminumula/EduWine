import { useState, useEffect } from 'react';
import { Save, Bell, User, Mail, Building2, MapPin, ShieldCheck, Globe } from 'lucide-react';
import axios from 'axios'; // 🍷 Synchronizing with the real-time registry
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth'; // 🍷 Using institutional token for access

const HRProfile = () => {
  const { token } = useAuth(); // 🍷 Authorized employer credentials
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    phoneCountryCode: '+91',
    phone: '',
    location: '',
    logo: null,
    coverPhoto: null,
    about: '',
    website: '',
    notifications: {
      emailAlerts: true,
      applicantUpdates: true,
      interviewReminders: true,
      monthlyTalentReports: false,
    },
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  const countryCodes = [
    { code: '+91', label: '🇮🇳 India (+91)' },
    { code: '+1', label: '🇺🇸 USA (+1)' },
    { code: '+44', label: '🇬🇧 UK (+44)' },
    { code: '+971', label: '🇦🇪 UAE (+971)' },
  ];

  // 🍷 FETCH: Pull institutional merits from the vault on mount
  useEffect(() => {
    const fetchInstitutionalProfile = async () => {
      try {
        const response = await axios.get('http://localhost:3000/api/profile/employer', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        if (response.data) {
          const profile = response.data;
          setFormData({
            companyName: profile.institution_name || '',
            email: profile.official_email || '',
            phoneCountryCode: '+91', 
            phone: profile.campus_phone || '',
            location: profile.registry_region || '', 
            about: profile.brief_about || '',
            website: profile.institutional_website || '',
            notifications: {
              emailAlerts: profile.email_alerts ?? true,
              applicantUpdates: profile.applicant_updates ?? true,
              interviewReminders: profile.interview_reminders ?? true,
              monthlyTalentReports: profile.monthly_reports ?? false,
            }
          });
        }
      } catch (err) {
        console.error("Vault retrieval failed:", err.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchInstitutionalProfile();
  }, [token]);

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'checkbox') {
      setFormData((prev) => ({
        ...prev,
        notifications: { ...prev.notifications, [name]: checked },
      }));
    } else if (type === 'file') {
      setFormData((prev) => ({
        ...prev,
        [name]: files[0],
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.companyName.trim()) newErrors.companyName = 'Institution Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.about.trim()) newErrors.about = 'Institutional description is required';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      // 🍷 PRESERVE: Key alignment for profileController.updateEmployerProfile
      const data = new FormData();
      data.append('institution_name', formData.companyName);
      data.append('official_email', formData.email);
      data.append('campus_phone', formData.phone);
      data.append('institutional_website', formData.website);
      data.append('brief_about', formData.about);
      
      // 🍷 Mapping nested notification state to flat database keys
      // Explicitly stringifying for FormData compatibility
      data.append('email_alerts', formData.notifications.emailAlerts ? 'true' : 'false');
      data.append('applicant_updates', formData.notifications.applicantUpdates ? 'true' : 'false');
      data.append('interview_reminders', formData.notifications.interviewReminders ? 'true' : 'false');
      data.append('monthly_reports', formData.notifications.monthlyTalentReports ? 'true' : 'false');
      
      if (formData.logo) data.append('logo', formData.logo);
      if (formData.coverPhoto) data.append('cover', formData.coverPhoto);

      await axios.put('http://localhost:3000/api/profile/employer/update', data, {
        headers: { 
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data'
        }
      });

      alert('Institutional Profile Updated Successfully!');
    } catch (err) {
      alert('Error preserving changes in the cellar.');
    }
  };

  if (loading) return <div className="text-center py-20 italic text-gray-400">Opening the Communication Vault...</div>;

  return (
    <div className="font-serif">
      <Sidebar />

      <div className="min-h-screen bg-[#FDF2F2]/30 px-4 sm:px-6 py-6 pt-16 md:pt-8 md:ml-64">
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Institutional Settings</h1>
          <p className="text-gray-600 mt-2 font-sans italic">
            "Refining your institution's presence in the EduWine cellar."
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
          {/* Organization Merits */}
          <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-red-100">
            <div className="flex items-center space-x-3 mb-8 border-b border-red-50 pb-4">
              <Building2 className="w-6 h-6 text-[#722F37]" />
              <h2 className="text-xl font-bold text-[#4A0E0E]">Organization Merits</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Institution Name *</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none"
                />
                {errors.companyName && <p className="text-red-500 text-xs mt-1">{errors.companyName}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#722F37]" /> Official Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Campus Phone *</label>
                <div className="flex flex-col sm:flex-row gap-2">
                  <select
                    name="phoneCountryCode"
                    value={formData.phoneCountryCode}
                    onChange={handleChange}
                    className="px-3 py-3 bg-red-50 border border-red-100 rounded-xl text-[#722F37] font-bold"
                  >
                    {countryCodes.map((country) => (
                      <option key={country.code} value={country.code}>{country.label}</option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none"
                  />
                </div>
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#722F37]" /> Institutional Website
                </label>
                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none"
                />
              </div>
            </div>
          </div>

          {/* Legal & Branding */}
          <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-red-100">
            <div className="flex items-center space-x-3 mb-8 border-b border-red-50 pb-4">
              <ShieldCheck className="w-6 h-6 text-[#722F37]" />
              <h2 className="text-xl font-bold text-[#4A0E0E]">Legal & Branding</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Institution Logo</label>
                <input type="file" name="logo" accept="image/*" onChange={handleChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-[#722F37] hover:file:bg-red-100" />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Campus Cover Photo</label>
                <input type="file" name="coverPhoto" accept="image/*" onChange={handleChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-[#722F37] hover:file:bg-red-100" />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-gray-700 mb-2">Brief About Institution *</label>
                <textarea
                  name="about"
                  value={formData.about}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Describe your academic philosophy and history..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none"
                />
                {errors.about && <p className="text-red-500 text-xs mt-1">{errors.about}</p>}
              </div>
            </div>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-red-100">
            <div className="flex items-center space-x-3 mb-8">
              <Bell className="w-6 h-6 text-[#722F37]" />
              <h2 className="text-xl font-bold text-[#4A0E0E]">Communication Vault</h2>
            </div>

            <div className="space-y-4 font-sans">
              {Object.entries(formData.notifications).map(([key, value]) => (
                <label
                  key={key}
                  className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl cursor-pointer hover:bg-red-50/50 transition-colors border border-transparent hover:border-red-100"
                >
                  <span className="text-gray-800 font-bold text-sm uppercase tracking-wider">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                  <input
                    type="checkbox"
                    name={key}
                    checked={value}
                    onChange={handleChange}
                    className="w-6 h-6 text-[#722F37] focus:ring-[#722F37] border-gray-300 rounded-lg"
                  />
                </label>
              ))}
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="w-full sm:w-auto bg-[#722F37] text-white px-12 py-4 rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-xl flex items-center justify-center space-x-3 text-lg"
            >
              <Save className="w-6 h-6 text-amber-400" />
              <span>Preserve Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HRProfile;