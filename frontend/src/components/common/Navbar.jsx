import { useState, useRef, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  Home,
  Briefcase,
  Info,
  Phone,
  LayoutDashboard,
  Users,
  Building2,
  BarChart3,
  Activity,
  Settings,
  User,
  FileText,
  File,
  Bell,
  Heart,
  MessageSquare,
  Lock,
  Trash2,
  Package,
  Calendar,
  Shield,
  DownloadCloud,
  UploadCloud,
  ClipboardCheck,
  PenTool,
  FileBarChart,
  ChevronDown,
  LogOut,
  PlusCircle,
  BookOpen
} from 'lucide-react';
import { useAuth } from '../../context/useAuth';

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const userDropdownRef = useRef(null);

  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuth();

  /* ---------------- Close dropdown on outside click ---------------- */
  useEffect(() => {
    const handler = (e) => {
      if (!userDropdownRef.current?.contains(e.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const isActive = (path) => location.pathname === path;

  /* ---------------- Common Public Links ---------------- */
  const navLinks = [
    { to: '/', label: 'Home', icon: Home },
    { to: '/jobs', label: 'Browse Cellar', icon: Briefcase },
    { to: '/about', label: 'Our Story', icon: Info },
    { to: '/contact', label: 'Concierge', icon: Phone },
  ];

  /* ---------------- Role-based Navigation Mapping ---------------- */
  let roleLinks = [];
  let roleLabel = '';

  if (user?.role === 'admin') {
    roleLabel = 'Chancellor';
    roleLinks = [
      { to: '/admin/dashboard', label: 'Cellar Terminal', icon: LayoutDashboard },
      { to: '/admin/users', label: 'Registry', icon: Users },
      { to: '/admin/reports', label: 'Audits', icon: BarChart3 },
      { to: '/admin/settings', label: 'System Logic', icon: Settings },
    ];
  } 
  else if (user?.role === 'teacher') {
    roleLabel = 'Educator';
    roleLinks = [
      { to: '/teacher/dashboard', label: 'Teacher Terminal', icon: LayoutDashboard },
      { to: '/teacher/applications', label: 'My Applications', icon: ClipboardCheck },
      { to: '/teacher/profile', label: 'My Dossier', icon: User },
    ];
  }
  else if (user?.role === 'student') {
    roleLabel = 'Scholar';
    roleLinks = [
      { to: '/student/dashboard', label: 'My Terminal', icon: LayoutDashboard },
      { to: '/student/my-courses', label: 'Enrolled Vintages', icon: BookOpen },
      { to: '/student/resources', label: 'Resource Vault', icon: DownloadCloud },
      { to: '/student/results', label: 'Merit Records', icon: FileBarChart },
    ];
  } 
  else if (user?.role === 'tutor') {
    roleLabel = 'Curator';
    roleLinks = [
      { to: '/tutor/dashboard', label: 'Curator Dashboard', icon: LayoutDashboard },
      { to: '/tutor/post-course', label: 'Decant New Course', icon: PlusCircle },
      { to: '/tutor/materials', label: 'Vault Upload', icon: UploadCloud },
      { to: '/tutor/feedback', label: 'Scholar Reviews', icon: MessageSquare },
    ];
  }
  else if (user?.role === 'employer') {
    roleLabel = 'Institution';
    roleLinks = [
      { to: '/employer/dashboard', label: 'Command Center', icon: LayoutDashboard },
      { to: '/employer/post-job', label: 'Post Opportunity', icon: Briefcase },
      { to: '/employer/applicants', label: 'Dossiers', icon: Users },
    ];
  }

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#722F37] to-[#4A0E0E] rounded-lg flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <span className="text-amber-400 font-serif font-bold text-xl">E</span>
            </div>
            <span className="text-2xl font-serif font-bold text-[#4A0E0E] tracking-tight">EduWine</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`px-4 py-2 rounded-full text-sm font-bold flex items-center space-x-2 transition-all duration-300 ${
                  isActive(link.to)
                    ? 'text-[#722F37] bg-red-50'
                    : 'text-gray-500 hover:text-[#722F37] hover:bg-gray-50'
                }`}
              >
                <span>{link.label}</span>
              </Link>
            ))}
          </div>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {isAuthenticated ? (
              <div className="relative" ref={userDropdownRef}>
                <button
                  onClick={() => setUserDropdownOpen((prev) => !prev)}
                  className="flex items-center space-x-3 px-4 py-2 bg-gray-50 hover:bg-red-50 rounded-full border border-red-100 transition-all group"
                >
                  <div className="w-7 h-7 bg-[#722F37] rounded-full flex items-center justify-center text-amber-400 text-[10px] font-black">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <span className="text-sm font-bold text-gray-700 group-hover:text-[#722F37]">
                    {roleLabel}: {user?.name || "Scholar"}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-300 ${userDropdownOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Dropdown Menu */}
                {userDropdownOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white border border-red-50 rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                    <div className="px-5 py-4 bg-gray-50/50 border-b border-red-50">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Registry Account</p>
                      <p className="text-sm font-bold text-[#4A0E0E] truncate">{user?.email}</p>
                    </div>

                    <div className="p-2">
                      {roleLinks.map((link) => (
                        <Link
                          key={link.to}
                          to={link.to}
                          onClick={() => setUserDropdownOpen(false)}
                          className="flex items-center px-4 py-3 text-sm font-medium text-gray-600 hover:bg-red-50 hover:text-[#722F37] rounded-xl transition-colors"
                        >
                          <link.icon className="w-4 h-4 mr-3 opacity-70" />
                          {link.label}
                        </Link>
                      ))}
                    </div>

                    <div className="border-t border-red-50 p-2">
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center px-4 py-3 text-sm font-bold text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                      >
                        <LogOut className="w-4 h-4 mr-3" />
                        Exit Registry
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link to="/login" className="px-6 py-2.5 text-sm font-bold text-[#722F37] hover:bg-red-50 rounded-full transition-all">
                  Sign In
                </Link>
                <Link to="/register" className="px-6 py-2.5 bg-[#722F37] text-white text-sm font-bold rounded-full hover:bg-[#4A0E0E] shadow-lg shadow-red-900/10 transition-all">
                  Begin Journey
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(prev => !prev)}
            className="md:hidden p-2.5 bg-gray-50 rounded-xl text-[#722F37] active:scale-95 transition-all shadow-sm"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out border-t border-red-50 bg-white ${
          isMobileMenuOpen ? "max-h-[100vh] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="p-6 space-y-4">
          <div className="space-y-2">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-4 py-3 text-lg font-bold text-gray-700 hover:text-[#722F37] hover:bg-red-50 rounded-2xl"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {isAuthenticated && roleLinks.length > 0 && (
            <div className="pt-4 border-t border-red-50">
              <p className="px-4 py-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">{roleLabel} Registry</p>
              <div className="grid grid-cols-1 gap-1">
                {roleLinks.map(link => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center px-4 py-3 text-sm font-bold text-gray-600 hover:bg-red-50 hover:text-[#722F37] rounded-xl"
                  >
                    <link.icon className="w-4 h-4 mr-3" />
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-red-50">
            {isAuthenticated ? (
              <button
                onClick={logout}
                className="flex items-center w-full px-4 py-4 text-sm font-black text-red-600 bg-red-50 rounded-2xl shadow-inner uppercase tracking-widest"
              >
                <LogOut className="w-4 h-4 mr-3" />
                Logout Archive
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <Link 
                  to="/login" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center py-4 text-sm font-bold text-[#722F37] bg-red-50 rounded-2xl"
                >
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center justify-center py-4 text-sm font-bold text-white bg-[#722F37] rounded-2xl shadow-lg"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;