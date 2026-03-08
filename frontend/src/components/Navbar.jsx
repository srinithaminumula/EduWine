import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, Briefcase, BookOpen, Shield, LogOut, GraduationCap, Video } from 'lucide-react';
import { useAuth } from '../context/useAuth';

const Navbar = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  // ✅ Updated for EduWine: 5 Distinct Role Link Sets
  const getRoleLinks = () => {
    if (!isAuthenticated || !user) return [];

    switch (user.role) {
      case 'teacher':
        return [
          { to: '/teacher/dashboard', icon: <Briefcase size={18} />, label: 'Dashboard' },
          { to: '/teacher/applications', icon: <BookOpen size={18} />, label: 'My Applied' },
          { to: '/teacher/resume', icon: <User size={18} />, label: 'My Resume' },
        ];
      case 'employer':
        return [
          { to: '/employer/dashboard', icon: <Briefcase size={18} />, label: 'Dashboard' },
          { to: '/employer/post-job', icon: <GraduationCap size={18} />, label: 'Post Job' },
          { to: '/employer/applicants', icon: <User size={18} />, label: 'Applicants' },
        ];
      case 'tutor':
        return [
          { to: '/tutor/dashboard', icon: <Video size={18} />, label: 'Dashboard' },
          { to: '/tutor/post-course', icon: <BookOpen size={18} />, label: 'Post Course' },
        ];
      case 'student':
        return [
          { to: '/student/dashboard', icon: <GraduationCap size={18} />, label: 'Dashboard' },
          { to: '/student/browse', icon: <BookOpen size={18} />, label: 'Browse Courses' },
        ];
      case 'admin':
        return [
          { to: '/admin/dashboard', icon: <Shield size={18} />, label: 'Admin Panel' },
          { to: '/admin/users', icon: <User size={18} />, label: 'Users' },
        ];
      default:
        return [];
    }
  };

  const roleLinks = getRoleLinks();

  // ✅ EduWine "Vintage" Badges
  const getRoleBadge = () => {
    if (!user?.role) return null;
    
    const badges = {
      teacher: { color: 'bg-red-100 text-red-800', label: 'Teacher' },
      employer: { color: 'bg-amber-100 text-amber-800', label: 'Employer' },
      tutor: { color: 'bg-purple-100 text-purple-800', label: 'Online Tutor' },
      student: { color: 'bg-green-100 text-green-800', label: 'Student' },
      admin: { color: 'bg-gray-800 text-white', label: 'Admin' },
    };

    const badge = badges[user.role] || { color: 'bg-gray-100', label: user.role };
    return (
      <span className={`px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${badge.color}`}>
        {badge.label}
      </span>
    );
  };

  return (
    <nav className="bg-white shadow-md border-b-2 border-[#722F37]/10 sticky top-0 z-50 font-serif">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo - Refined Branding */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#722F37] to-[#4A0E0E] rounded-lg flex items-center justify-center shadow-md">
              <span className="text-amber-400 font-bold text-xl">E</span>
            </div>
            <div className="flex flex-col">
              <span className="text-[#4A0E0E] font-bold text-xl leading-tight tracking-tight">EduWine</span>
              <span className="text-gray-400 font-sans text-[10px] uppercase tracking-widest font-bold">Premium Education</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {!isAuthenticated ? (
              <div className="flex items-center space-x-6">
                <Link to="/" className="text-gray-700 hover:text-[#722F37] font-medium transition font-sans">Home</Link>
                <Link to="/jobs" className="text-gray-700 hover:text-[#722F37] font-medium transition font-sans">Browse Roles</Link>
                <Link to="/about" className="text-gray-700 hover:text-[#722F37] font-medium transition font-sans">About</Link>
                <Link to="/contact" className="text-gray-700 hover:text-[#722F37] font-medium transition font-sans">Contact</Link>
                <Link to="/login" className="px-5 py-2 text-[#722F37] border-2 border-[#722F37] rounded-full hover:bg-red-50 transition font-bold text-sm">
                  Login
                </Link>
                <Link to="/register" className="px-5 py-2 bg-[#722F37] text-white rounded-full hover:bg-[#4A0E0E] transition shadow-md font-bold text-sm">
                  Register
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-6">
                {roleLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center gap-2 text-gray-700 hover:text-[#722F37] font-medium transition font-sans text-sm"
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
                <div className="h-6 w-px bg-gray-200"></div>
                <div className="flex items-center gap-3">
                  <div className="flex flex-col items-end">
                    <span className="text-xs font-bold text-gray-900">{user?.fullName || 'User'}</span>
                    {getRoleBadge()}
                  </div>
                  <button
                    onClick={handleLogout}
                    className="p-2 text-gray-400 hover:text-red-600 transition"
                    title="Logout"
                  >
                    <LogOut size={20} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-[#4A0E0E]">
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-6 border-t font-sans">
            {isAuthenticated ? (
              <div className="flex flex-col space-y-4">
                <div className="flex items-center justify-between pb-4 border-b">
                  <span className="font-bold text-gray-900">{user?.fullName || user?.email}</span>
                  {getRoleBadge()}
                </div>
                {roleLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center gap-3 py-2 text-gray-700 font-medium"
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-3 py-3 text-red-600 font-bold border-t mt-2"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex flex-col space-y-4">
                <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-gray-700 font-medium">Home</Link>
                <Link to="/jobs" onClick={() => setIsMobileMenuOpen(false)} className="py-2 text-gray-700 font-medium">Browse Roles</Link>
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="py-3 text-[#722F37] font-bold text-center border-2 border-[#722F37] rounded-xl">
                  Login
                </Link>
                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="py-3 bg-[#722F37] text-white font-bold text-center rounded-xl">
                  Register
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;