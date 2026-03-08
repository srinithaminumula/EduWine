import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, RotateCcw } from 'lucide-react';
import { useAuth } from '../../context/useAuth';
import axios from 'axios'; // Real institutional synchronization

const GoogleIcon = ({ className = 'w-5 h-5' }) => (
  <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
    <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303C33.732 32.657 29.25 36 24 36c-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.048 6.053 29.272 4 24 4 12.954 4 4 12.954 4 24s8.954 20 20 20 20-8.954 20-20c0-1.341-.138-2.65-.389-3.917z" />
    <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.657 16.108 19.01 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.048 6.053 29.272 4 24 4c-7.682 0-14.36 4.326-17.694 10.691z" />
    <path fill="#4CAF50" d="M24 44c5.149 0 9.86-1.977 13.409-5.196l-6.199-5.247C29.16 35.091 26.715 36 24 36c-5.229 0-9.692-3.323-11.266-7.946l-6.52 5.023C9.505 39.556 16.227 44 24 44z" />
    <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303c-.75 2.232-2.262 4.142-4.093 5.557l.003-.002 6.199 5.247C36.97 39.202 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
  </svg>
);

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  // States for toggle views
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [isRecoveryAccount, setIsRecoveryAccount] = useState(false);

  const handleChange = (e) => {
    setFormData((p) => ({ ...p, [e.target.name]: e.target.value }));
    if (error) setError('');
  };

  const redirectByRole = (role) => {
    const paths = {
      teacher: '/teacher/dashboard',
      employer: '/employer/dashboard',
      admin: '/admin/dashboard'
    };
    navigate(paths[role] || '/');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!formData.role) {
      setError('Please select your institutional role.');
      return;
    }

    setLoading(true);
    try {
      // 🍷 Connect to the backend login route and send the role
      const response = await axios.post('http://localhost:3000/api/auth/login', {
        email: formData.email,
        password: formData.password,
        role: formData.role // 🍷 Critical: Send role to the backend gatekeeper
      });

      // Verification: Does the database role match the selected role?
      if (response.data.user.role !== formData.role) {
        setError(`Access denied. You are registered as a ${response.data.user.role}, not a ${formData.role}.`);
        setLoading(false);
        return;
      }

      // 🍷 Store the user and token in your AuthContext
      login(response.data.user, response.data.token);
      
      // Navigate to the correct cellar based on the verified database role
      redirectByRole(response.data.user.role);
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid credentials. Please verify your details.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (!formData.role) {
      setError('Please select a role before continuing with Google.');
      return;
    }
    setGoogleLoading(true);
    try {
      // Google Auth logic remains simulated or can be updated with Firebase/Google SDK
      await new Promise((resolve) => setTimeout(resolve, 900));
      const mockGoogleUser = {
        id: 2,
        name: 'Institutional Lead',
        email: 'lead@gmail.com',
        role: formData.role,
      };
      login(mockGoogleUser, 'google-token-' + Date.now());
      redirectByRole(formData.role);
    } catch {
      setError('Google synchronization failed.');
    } finally {
      setGoogleLoading(false);
    }
  };

  const toggleView = (view) => {
    setIsForgotPassword(view === 'forgot');
    setIsRecoveryAccount(view === 'recovery');
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#FDF2F2]/50 flex items-center justify-center px-4 py-12 font-serif">
      <div className="max-w-md w-full">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2 group">
            <div className="w-12 h-12 bg-gradient-to-br from-[#722F37] to-[#4A0E0E] rounded-xl flex items-center justify-center shadow-xl group-hover:scale-105 transition-transform">
              <span className="text-amber-400 font-bold text-2xl">E</span>
            </div>
            <span className="text-3xl font-bold text-[#4A0E0E]">EduWine</span>
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 mt-6 mb-2">Chancellor Login</h1>
          <p className="text-gray-500 font-sans italic text-sm">"Access your academic vault and registry."</p>
        </div>

        <div className="bg-white rounded-[2rem] shadow-2xl p-8 md:p-10 border border-red-50 relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <ShieldCheck size={120} className="text-[#722F37]" />
          </div>

          {isForgotPassword ? (
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6 font-sans relative z-10">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <RotateCcw className="text-[#722F37] w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold text-[#4A0E0E]">Reset Credentials</h2>
                <p className="text-xs text-gray-500 mt-1">Enter your registered email to receive a recovery link.</p>
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  placeholder="Official Email Address"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none"
                  required
                />
              </div>
              <button className="w-full bg-[#722F37] text-white py-4 rounded-2xl font-bold hover:bg-[#4A0E0E] transition-all shadow-lg text-sm uppercase tracking-widest">
                Send Reset Archive
              </button>
              <button type="button" onClick={() => toggleView('login')} className="w-full text-xs font-bold text-gray-400 hover:text-[#722F37] uppercase tracking-tighter">
                ← Return to Portal
              </button>
            </form>
          ) : isRecoveryAccount ? (
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6 font-sans relative z-10">
              <div className="text-center">
                <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="text-[#722F37] w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold text-[#4A0E0E]">Account Recovery</h2>
                <p className="text-xs text-gray-500 mt-1">Synchronize with our security vault to regain access.</p>
              </div>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  placeholder="Recovery Email"
                  className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none"
                  required
                />
              </div>
              <button className="w-full bg-[#722F37] text-white py-4 rounded-2xl font-bold hover:bg-[#4A0E0E] transition-all shadow-lg text-sm uppercase tracking-widest">
                Initiate Recovery
              </button>
              <button type="button" onClick={() => toggleView('login')} className="w-full text-xs font-bold text-gray-400 hover:text-[#722F37] uppercase tracking-tighter">
                ← Return to Portal
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6 font-sans relative z-10">
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-700 px-4 py-3 rounded-xl text-xs font-bold flex items-center gap-2 animate-pulse">
                  <Lock size={14} /> {error}
                </div>
              )}

              {/* Role Selection */}
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Institutional Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-bold text-gray-700 appearance-none cursor-pointer"
                  required
                >
                  <option value="" disabled>Choose your status...</option>
                  <option value="teacher">Teacher (Job Seeker)</option>
                  <option value="employer">Employer (Institution)</option>
                  <option value="admin">Platform Chancellor</option>
                </select>
              </div>

              {/* Email */}
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Registry Email</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@eduwine.com"
                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-medium"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2 px-1">Security Key</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300 w-5 h-5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-12 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#722F37]"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-widest px-1">
                <label className="flex items-center cursor-pointer group">
                  <input type="checkbox" className="sr-only peer" />
                  <div className="w-4 h-4 border-2 border-gray-200 rounded peer-checked:bg-[#722F37] peer-checked:border-[#722F37] transition-all mr-2"></div>
                  <span className="text-gray-400 group-hover:text-gray-600">Keep Logged</span>
                </label>
                <div className="flex flex-col items-end gap-1">
                  <button type="button" onClick={() => toggleView('forgot')} className="text-[#722F37] hover:text-[#4A0E0E]">Lost Key?</button>
                  <button type="button" onClick={() => toggleView('recovery')} className="text-amber-600 hover:text-amber-700">Restore Access?</button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#722F37] text-white py-4 rounded-2xl font-bold hover:bg-[#4A0E0E] transition-all disabled:opacity-50 shadow-xl text-xs uppercase tracking-[0.2em]"
              >
                {loading ? 'Authenticating...' : 'Enter Cellar'}
              </button>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={googleLoading}
                className="w-full bg-white border border-gray-100 py-4 rounded-2xl font-bold flex justify-center items-center space-x-3 hover:bg-gray-50 transition-all text-xs uppercase tracking-widest text-gray-600 shadow-sm"
              >
                <GoogleIcon />
                <span>Google Sync</span>
              </button>
            </form>
          )}

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-100"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase font-black tracking-[0.3em]"><span className="px-4 bg-white text-gray-300">Unregistered?</span></div>
          </div>

          <Link
            to="/register"
            className="block w-full text-center border-2 border-[#722F37] text-[#722F37] py-4 rounded-2xl hover:bg-red-50 font-bold transition-all text-xs uppercase tracking-widest"
          >
            Register New Account
          </Link>
        </div>

        <div className="text-center mt-8">
          <Link to="/" className="text-gray-400 hover:text-[#722F37] font-bold text-xs uppercase tracking-widest transition-colors">
            ← Registry Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;