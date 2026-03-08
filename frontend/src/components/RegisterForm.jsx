import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Phone, MapPin, BookOpen, School, GraduationCap } from 'lucide-react';
import { authService } from '../api/authService';

export function RegisterForm() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: '',
    fullName: '',
    email: '',
    confirmEmail: '',
    password: '',
    phone: '',
    location: '',
    qualification: '',
    role: '',

    // Organization Info (For Employers)
    organizationName: '',
    organizationCategory: '', // School, College, University, etc.
    organizationCity: '',
    organizationAddress: '',
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
      // Reset specific fields when role changes
      ...(name === 'role' && {
        qualification: '',
        organizationName: '',
      }),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.email !== formData.confirmEmail) {
      setError('Email and Confirm Email must match');
      return;
    }

    setLoading(true);

    try {
      await authService.register(formData);
      navigate('/login');
    } catch (err) {
      setError(err.message || 'Registration failed. Please try again.');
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

      {/* Role Selection - The Master Switch */}
      <div>
        <label className="block text-sm font-bold text-[#4A0E0E] mb-1">Register As</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#722F37] outline-none"
          required
        >
          <option value="" disabled>Select Your Path</option>
          <option value="teacher">Teacher (Job Seeker)</option>
          <option value="employer">Employer (School/College)</option>
          <option value="tutor">Online Specific Tutor</option>
          <option value="student">Student</option>
        </select>
      </div>

      {/* Basic Info Section */}
      <div className="grid grid-cols-3 gap-3">
        <div className="col-span-1">
          <label className="block text-sm font-bold text-[#4A0E0E] mb-1">Title</label>
          <select
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#722F37] outline-none"
            required
          >
            <option value="">Title</option>
            <option value="Mr">Mr</option>
            <option value="Mrs">Mrs</option>
            <option value="Ms">Ms</option>
            <option value="Dr">Dr</option>
            <option value="Prof">Prof</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className="block text-sm font-bold text-[#4A0E0E] mb-1">Full Name</label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              name="fullName"
              placeholder="John Doe"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#722F37] outline-none"
              required
            />
          </div>
        </div>
      </div>

      {/* Email & Password */}
      <div className="space-y-4">
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#722F37] outline-none"
            required
          />
        </div>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="email"
            name="confirmEmail"
            placeholder="Confirm Email"
            value={formData.confirmEmail}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#722F37] outline-none"
            required
          />
        </div>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="password"
            name="password"
            placeholder="Create Password"
            value={formData.password}
            onChange={handleChange}
            className="w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#722F37] outline-none"
            required
          />
        </div>
      </div>

      {/* Role Specific Fields */}
      {formData.role && (
        <div className="pt-4 border-t border-gray-100">
          <h3 className="text-md font-bold text-[#722F37] mb-3 flex items-center gap-2">
            <BookOpen size={18} />
            {formData.role === 'employer' ? 'Institution Details' : 'Academic Profile'}
          </h3>

          {/* Teacher/Tutor Qualification */}
          {(formData.role === 'teacher' || formData.role === 'tutor') && (
            <select
              name="qualification"
              value={formData.qualification}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-[#722F37] mb-4"
              required
            >
              <option value="" disabled>Highest Qualification</option>
              <option value="B.Ed">B.Ed</option>
              <option value="M.Ed">M.Ed</option>
              <option value="MA">MA / M.Sc</option>
              <option value="PhD">PhD / Doctorate</option>
              <option value="NET">UGC NET Qualified</option>
            </select>
          )}

          {/* Employer/School Details */}
          {formData.role === 'employer' && (
            <div className="space-y-4">
              <input
                type="text"
                name="organizationName"
                placeholder="School/College Name"
                value={formData.organizationName}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5"
                required
              />
              <select
                name="organizationCategory"
                value={formData.organizationCategory}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 py-2.5"
                required
              >
                <option value="" disabled>Institution Type</option>
                <option value="International School">International School</option>
                <option value="Private College">Private College</option>
                <option value="University">University</option>
                <option value="Coaching Center">Coaching Center</option>
              </select>
            </div>
          )}
        </div>
      )}

      {/* Contact & Location */}
      <div className="grid grid-cols-2 gap-4">
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="tel"
            name="phone"
            placeholder="Phone No."
            value={formData.phone}
            onChange={handleChange}
            className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm"
            required
          />
        </div>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            name="location"
            placeholder="City"
            value={formData.location}
            onChange={handleChange}
            className="w-full pl-9 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm"
            required
          />
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full bg-[#722F37] text-white font-bold py-3 rounded-lg hover:bg-[#4A0E0E] shadow-md transition-all disabled:opacity-50 mt-6"
      >
        {loading ? 'Fermenting Profile...' : 'Begin Your Journey'}
      </button>

      <p className="text-center text-xs text-gray-400 font-serif italic mt-4">
        "Quality education, aged to perfection."
      </p>
    </form>
  );
}