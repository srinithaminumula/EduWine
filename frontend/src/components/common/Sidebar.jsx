import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useAuth } from '../../context/useAuth';
import {
  LayoutDashboard,
  Briefcase,
  FileText,
  User,
  Settings,
  Users,
  Heart,
  MessageSquare,
  Building2,
  List,
  Lock,
  Trash2,
  LogOut,
  PlusCircle,
  UserCheck,
  CreditCard,
  CalendarCheck,
  X,
  Menu,
  UploadCloud,
  ClipboardCheck,
  Search,
  DownloadCloud,
  PenTool,
  FileBarChart
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/');
  };

  const menuItems = {
    teacher: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/teacher/dashboard' },
      { icon: User, label: 'Profile', path: '/teacher/profile' },
      { icon: Search, label: 'Browse Roles', path: '/jobs' }, // 🍷 NEW: Discover fresh academic vintages
      { icon: FileText, label: 'My Applied', path: '/teacher/applications' },
      { icon: FileText, label: 'My Resume', path: '/teacher/resume' },
      { icon: Heart, label: 'Shortlisted Jobs', path: '/teacher/shortlisted' },
      { icon: CalendarCheck, label: 'Interviews', path: '/teacher/interviews' },
      { icon: CreditCard, label: 'Payment Details', path: '/teacher/payments' },
      { icon: Lock, label: 'Change Password', path: '/teacher/change-password' },
      { icon: Trash2, label: 'Delete Profile', path: '/teacher/delete-profile' },
    ],
    employer: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/employer/dashboard' },
      { icon: User, label: 'Profile', path: '/employer/profile' },
      { icon: Briefcase, label: 'Posted Jobs', path: '/employer/jobs' },
      { icon: PlusCircle, label: 'Post Job', path: '/employer/post-job' },
      { icon: Users, label: 'Applicants', path: '/employer/applicants' },
      { icon: UserCheck, label: 'Shortlisted Applicants', path: '/employer/shortlisted' },
      { icon: CalendarCheck, label: 'Interviews', path: '/employer/interviews' },
      { icon: CreditCard, label: 'Payment Details', path: '/employer/payments' },
      { icon: Lock, label: 'Change Password', path: '/employer/change-password' },
      { icon: Trash2, label: 'Delete Profile', path: '/employer/delete-profile' },
    ],
    tutor: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/tutor/dashboard' },
      { icon: User, label: 'Profile', path: '/tutor/profile' },
      { icon: PlusCircle, label: 'Post Course', path: '/tutor/post-course' },
      { icon: UploadCloud, label: 'Materials Upload', path: '/tutor/materials' },
      { icon: FileText, label: 'Online Test Upload', path: '/tutor/tests' },
      { icon: ClipboardCheck, label: 'Marks Upload', path: '/tutor/marks' },
      { icon: MessageSquare, label: 'Feedback Analysis', path: '/tutor/feedback' },
      { icon: CreditCard, label: 'Payment Details', path: '/tutor/payments' },
      { icon: Lock, label: 'Change Password', path: '/tutor/change-password' },
      { icon: Trash2, label: 'Delete Profile', path: '/tutor/delete-profile' },
    ],
    student: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/student/dashboard' },
      { icon: User, label: 'Profile', path: '/student/profile' },
      { icon: Briefcase, label: 'My Courses', path: '/student/my-courses' },
      { icon: Search, label: 'Browse Course', path: '/student/browse-courses' },
      { icon: DownloadCloud, label: 'Materials Download', path: '/student/resources' },
      { icon: PenTool, label: 'Online Test Writing', path: '/student/online-test' },
      { icon: FileBarChart, label: 'Marks View', path: '/student/results' },
      { icon: MessageSquare, label: 'Feedback', path: '/student/feedback' },
      { icon: CreditCard, label: 'Payment Details', path: '/student/payments' },
      { icon: Lock, label: 'Change Password', path: '/student/change-password' },
      { icon: Trash2, label: 'Delete Profile', path: '/student/delete-profile' },
    ],
    admin: [
      { icon: LayoutDashboard, label: 'Dashboard', path: '/admin/dashboard' },
      { icon: Users, label: 'Users Management', path: '/admin/users' },
      { icon: Briefcase, label: 'Jobs Management', path: '/admin/jobs' },
      { icon: Building2, label: 'Employers', path: '/admin/employers' },
      { icon: FileText, label: 'Reports', path: '/admin/reports' },
      { icon: List, label: 'Activity Log', path: '/admin/activity' },
      { icon: Settings, label: 'System Settings', path: '/admin/settings' },
      { icon: CreditCard, label: 'Payment', path: '/admin/payments' },
    ],
  };

  const currentMenu = menuItems[user?.role] || [];
  const getProfilePath = () => `/${user?.role}/profile`;

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
  }, [mobileOpen]);

  const SidebarContent = ({ isMobile = false }) => (
    <div className="w-full h-full bg-white flex flex-col overflow-y-auto border-r border-gray-100">

      {/* Logo Section */}
      <div className="p-6 border-b border-gray-100">
        <Link
          to="/"
          onClick={() => isMobile && setMobileOpen(false)}
          className="flex items-center space-x-2 mb-4 group"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-[#722F37] to-[#4A0E0E] rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
            <span className="text-amber-400 font-serif font-bold text-xl">E</span>
          </div>
          <span className="text-2xl font-serif font-bold text-[#4A0E0E]">EduWine</span>
        </Link>

        {/* Scholar Info Card */}
        <div
          onClick={() => {
            navigate(getProfilePath());
            if (isMobile) setMobileOpen(false);
          }}
          className="flex items-center space-x-3 mt-6 cursor-pointer hover:bg-red-50/50 p-2.5 rounded-2xl transition-all border border-transparent hover:border-red-100"
        >
          <div className="w-10 h-10 bg-white border-2 border-[#722F37]/20 rounded-full flex items-center justify-center shadow-sm">
            <span className="text-lg font-bold text-[#722F37]">
              {user?.name?.charAt(0) || 'U'}
            </span>
          </div>

          <div className="min-w-0">
            <p className="font-bold text-gray-900 truncate text-sm">{user?.name || 'Scholar'}</p>
            <p className="text-[10px] text-[#722F37] uppercase tracking-widest font-black italic">
              {user?.role || 'Guest'}
            </p>
          </div>
        </div>
      </div>

      {/* Menu Navigation */}
      <nav className="p-4 space-y-1.5 flex-grow font-sans">
        {currentMenu.map((item, index) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <Link
              key={index}
              to={item.path}
              onClick={() => isMobile && setMobileOpen(false)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive
                  ? 'bg-[#722F37] text-white shadow-xl translate-x-1'
                  : 'text-gray-500 hover:bg-red-50/50 hover:text-[#722F37]'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-amber-400' : 'opacity-70'}`} />
              <span className={`text-sm font-bold tracking-tight ${isActive ? 'text-white' : ''}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </nav>

      {/* Logout Button */}
      <div className="px-4 pb-6">
        <button
          onClick={handleLogout}
          className="flex items-center justify-center space-x-3 px-4 py-3.5 rounded-xl w-full text-red-600 hover:bg-red-50 transition-all border border-red-100 bg-white shadow-sm font-sans font-black text-xs uppercase tracking-widest"
        >
          <LogOut className="w-4 h-4" />
          <span>Logout Registry</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 bg-white/80 backdrop-blur-md border border-red-50 shadow-xl rounded-2xl p-2.5"
      >
        <Menu className="w-6 h-6 text-[#722F37]" />
      </button>

      {/* Desktop Sidebar */}
      <div className="hidden md:flex fixed left-0 top-0 h-screen w-64 bg-white z-40 shadow-sm">
        <SidebarContent />
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-[60]">
          {/* Enhanced Overlay */}
          <div
            className="absolute inset-0 bg-[#4A0E0E]/40 backdrop-blur-sm transition-opacity duration-500"
            onClick={() => setMobileOpen(false)}
          />

          {/* Drawer */}
          <div className="absolute left-0 top-0 h-screen w-[80%] max-w-[300px] bg-white shadow-2xl overflow-y-auto transition-transform duration-500">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100 sticky top-0 bg-white/95 backdrop-blur-md z-10">
              <p className="font-serif font-black text-[#722F37] uppercase tracking-widest text-xs">Registry Menu</p>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-xl bg-gray-50 text-gray-400 hover:text-red-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <SidebarContent isMobile />
          </div>
        </div>
      )}
    </>
  );
};

export default Sidebar;