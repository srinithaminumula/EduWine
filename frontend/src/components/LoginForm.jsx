import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { authService } from '../api/authService';

export function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const result = await authService.login(email, password, role);
      login(result.user, result.token);

      // ✅ Updated Navigation Logic for all 5 EduWine roles
      switch (result.user.role) {
        case 'teacher':
          navigate('/teacher/dashboard');
          break;
        case 'employer':
          navigate('/employer/dashboard');
          break;
        case 'tutor':
          navigate('/tutor/dashboard');
          break;
        case 'student':
          navigate('/student/dashboard');
          break;
        case 'admin':
          navigate('/admin/dashboard');
          break;
        default:
          navigate('/');
      }
    } catch (err) {
      setError(err.message || 'Login failed. Please check your vintage credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-md mx-auto font-sans">
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm italic">
          {error}
        </div>
      )}

      {/* Role Selection */}
      <div>
        <label className="block text-sm font-bold text-[#4A0E0E] mb-1">Login As</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#722F37] outline-none transition-all"
          required
        >
          <option value="" disabled>Select Your Role</option>
          <option value="teacher">Teacher (Job Seeker)</option>
          <option value="employer">Employer (School/College)</option>
          <option value="tutor">Online Specific Tutor</option>
          <option value="student">Student</option>
          <option value="admin">Administrator</option>
        </select>
      </div>

      {/* Email Input */}
      <div>
        <label className="block text-sm font-bold text-[#4A0E0E] mb-1">Email Address</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="professor@eduwine.com"
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#722F37] outline-none transition-all"
          required
        />
      </div>

      {/* Password Input */}
      <div>
        <label className="block text-sm font-bold text-[#4A0E0E] mb-1">Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#722F37] outline-none transition-all"
          required
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#722F37] text-white font-bold py-3 rounded-lg hover:bg-[#4A0E0E] shadow-md hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Pouring your data...' : 'Sign In'}
      </button>

      <p className="text-center text-xs text-gray-500 mt-4 italic font-serif">
        "Education gets better with age."
      </p>
    </form>
  );
}