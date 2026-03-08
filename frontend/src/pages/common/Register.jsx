import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, User, Phone, MapPin, UserPlus, BookOpen, Building, ShieldCheck, Globe } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import axios from 'axios'; // Added for real registry synchronization

const Register = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    fullName: '', // Maps to full_name in backend
    email: '',
    confirmEmail: '',
    phone: '', // Maps to phone_number in backend
    location: '', // Maps to registry_region in backend
    qualification: '', 
    expertise: '', 
    organizationName: '', 
    password: '',
    confirmPassword: '',
    role: '',
    agreeTerms: false,
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const [countryCode, setCountryCode] = useState('+91');
  const countryCodes = ['+91', '+1', '+44'];

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;

    if (type === 'checkbox') {
      setFormData((prev) => ({ ...prev, [name]: checked }));
      return;
    }

    const cleanedValue = name === 'phone' ? value.replace(/\D/g, '').slice(0, 15) : value;

    setFormData((prev) => {
      if (name === 'email') return { ...prev, email: cleanedValue, confirmEmail: '' };
      if (name === 'password') {
        setShowConfirmPassword(false);
        return { ...prev, password: cleanedValue, confirmPassword: '' };
      }
      return { ...prev, [name]: cleanedValue };
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.email !== formData.confirmEmail) return setError('Registry emails do not match');
    if (formData.password !== formData.confirmPassword) return setError('Security keys do not match');
    if (formData.password.length < 6) return setError('Security key must be aged at least 6 characters');
    if (!formData.agreeTerms) return setError('Please accept the institutional terms');

    setLoading(true);
    try {
      // 🍷 Real Backend Synchronization
      const response = await axios.post('http://localhost:3000/api/auth/register', {
        full_name: formData.fullName,
        email: formData.email,
        password: formData.password,
        role: formData.role,
        phone_number: `${countryCode}${formData.phone}`,
        registry_region: formData.location
      });

      if (response.status === 201) {
        console.log('REGISTRY SUCCESS:', response.data);
        navigate('/login');
      }
    } catch (err) {
      // Catch specific errors like "Email already registered"
      setError(err.response?.data?.message || 'Registry synchronization failed.');
    } finally {
      setLoading(false);
    }
  };

  const isEmailTyped = formData.email.trim().length > 0;
  const isPasswordTyped = formData.password.trim().length > 0;

  return (
    <div className="min-h-screen bg-[#FDF2F2]/50 flex items-center justify-center px-4 py-12 font-serif">
      <div className="max-w-2xl w-full">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 group">
            <div className="w-12 h-12 bg-gradient-to-br from-[#722F37] to-[#4A0E0E] rounded-xl flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
              <span className="text-amber-400 font-bold text-2xl">E</span>
            </div>
            <span className="text-3xl font-bold text-[#4A0E0E]">EduWine</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-6 mb-2">Begin Your Scholarship</h1>
          <p className="text-gray-500 font-sans italic text-sm">"Join a community where knowledge matures with time."</p>
        </div>

        <div className="bg-white rounded-[2rem] shadow-2xl p-8 md:p-12 border border-red-50 relative overflow-hidden">
          {/* Watermark Icon */}
          <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
            <Globe size={140} className="text-[#722F37]" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 font-sans relative z-10">
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-700 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2 animate-pulse">
                <ShieldCheck size={14} /> {error}
              </div>
            )}

            {/* 🍷 UPDATED: Professional-Only Role Selection */}
            <div>
              <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Institutional Status</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-bold text-gray-700 appearance-none"
                required
              >
                <option value="" disabled>Select Registry Role</option>
                <option value="teacher">Teacher (Job Seeker)</option>
                <option value="employer">Institutional Head (Employer)</option>
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Full Name */}
              <div className="md:col-span-2">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Full Legal Name</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-medium"
                    required
                  />
                </div>
              </div>

              {/* Conditional Fields based on Role */}
              {formData.role === 'employer' ? (
                <div className="md:col-span-2 animate-in fade-in slide-in-from-top-2">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Organization / School Name</label>
                  <div className="relative">
                    <Building className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                    <input
                      type="text"
                      name="organizationName"
                      value={formData.organizationName}
                      onChange={handleChange}
                      placeholder="e.g. St. Julian's Academic Cellar"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-medium"
                      required
                    />
                  </div>
                </div>
              ) : formData.role === 'teacher' ? (
                <div className="md:col-span-2 animate-in fade-in slide-in-from-top-2">
                  <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Academic Credentials</label>
                  <div className="relative">
                    <BookOpen className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                    <input
                      type="text"
                      name="qualification"
                      value={formData.qualification}
                      onChange={handleChange}
                      placeholder="e.g. M.Sc Physics, B.Ed"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-medium"
                      required
                    />
                  </div>
                </div>
              ) : null}

              {/* Phone */}
              <div className="md:col-span-1">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Primary Contact</label>
                <div className="flex border-none bg-gray-50 rounded-2xl overflow-hidden focus-within:ring-2 focus-within:ring-[#722F37]">
                  <select
                    value={countryCode}
                    onChange={(e) => setCountryCode(e.target.value)}
                    className="bg-gray-100 px-3 py-4 outline-none text-xs font-bold text-gray-500"
                  >
                    {countryCodes.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="w-full px-4 py-4 bg-transparent outline-none text-sm"
                    required
                  />
                </div>
              </div>

              {/* Location */}
              <div className="md:col-span-1">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Registry Region</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="City, State"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-medium"
                    required
                  />
                </div>
              </div>

              {/* Emails */}
              <div className="md:col-span-1">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm"
                  required
                />
              </div>
              <div className="md:col-span-1">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Verify Email</label>
                <input
                  type="email"
                  name="confirmEmail"
                  value={formData.confirmEmail}
                  onChange={handleChange}
                  disabled={!isEmailTyped}
                  placeholder="Re-type email"
                  className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm disabled:opacity-50"
                  required
                />
              </div>

              {/* Passwords */}
              <div className="relative md:col-span-1">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Security Key</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm"
                    required
                  />
                  <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#722F37]">
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
              <div className="relative md:col-span-1">
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Verify Key</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    disabled={!isPasswordTyped}
                    placeholder="Re-type key"
                    className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm disabled:opacity-50"
                    required
                  />
                  <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#722F37]">
                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-center space-x-2 px-1">
              <label className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  name="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  className="sr-only peer"
                />
                <div className="w-5 h-5 border-2 border-gray-200 rounded peer-checked:bg-[#722F37] peer-checked:border-[#722F37] transition-all mr-3 flex items-center justify-center">
                   <div className="w-2 h-2 bg-amber-400 rounded-full scale-0 peer-checked:scale-100 transition-transform"></div>
                </div>
                <span className="text-xs text-gray-400 font-bold uppercase tracking-tighter">
                  I accept the <span className="text-[#722F37] hover:underline cursor-pointer">Institutional Terms & Privacy Shield</span>
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#722F37] text-white py-4 rounded-2xl font-bold hover:bg-[#4A0E0E] flex items-center justify-center space-x-3 shadow-xl transition-all disabled:opacity-50 text-xs uppercase tracking-[0.2em]"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Fermenting Account...</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-5 h-5 text-amber-400" />
                  <span>Seal My Scholarship</span>
                </>
              )}
            </button>
          </form>

          <div className="text-center mt-8 pt-8 border-t border-gray-100">
            <p className="text-gray-500 font-sans text-sm italic">
              Part of the registry already? <Link to="/login" className="text-[#722F37] font-black not-italic hover:underline ml-1">Sign In to Vault</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const RefreshCw = ({ className }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
);

export default Register;