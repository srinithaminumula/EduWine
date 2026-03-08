import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './context/useAuth';

// Public Pages
import Home from './pages/common/Home';
import Login from './pages/common/Login';
import Register from './pages/common/Register';
import AllJobs from './pages/common/AllJobs';
import About from './pages/common/About';
import Contact from './pages/common/Contact';

// Teacher Pages
import TeacherDashboard from './pages/teacher/Dashboard';
import Profile from './pages/teacher/Profile';
import MyApplied from './pages/teacher/MyApplied';
import Resume from './pages/teacher/Resume';
import ShortlistedJobs from './pages/teacher/ShortlistedJobs';
import ChangePassword from './pages/teacher/change-password';
import DeleteProfile from './pages/teacher/delete-profile';
import TeacherPayments from './pages/teacher/Payments';
// 🍷 NEW: Restoring the missing Interview Cellar for Teachers
import TeacherInterviews from './pages/teacher/Interviews'; 

// Employer/HR Pages - REFINED IMPORTS
import HRDashboard from './pages/hr/Dashboard';
import HRProfile from './pages/hr/HRProfile'; 
import ManageJobs from './pages/hr/ManageJobs';    
import PostJob from './pages/hr/PostJob';
import ViewApplicants from './pages/hr/Applicants'; 
// 🍷 NEW: Dedicated component for Starred Educators
import ShortlistedApplicants from './pages/hr/ShortlistedApplicants'; 
import InterviewSchedule from './pages/hr/Interviews';
import HRChangePassword from './pages/hr/HRchange-password';
import HRDeleteProfile from './pages/hr/HRdelete-profile';

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard';
import UsersManagement from './pages/admin/UsersManagement';
import JobsManagement from './pages/admin/JobsManagement';
import Employers from './pages/admin/Employers';
import Reports from './pages/admin/Reports';
import ActivityLog from './pages/admin/ActivityLog';
import PaymentsLog from './pages/admin/PaymentsLog';
import SystemSettings from './pages/admin/SystemSettings';

// Online Tutor Pages
import TutorDashboard from './pages/tutor/Dashboard';
import PostCourse from './pages/tutor/PostCourse';
import TutorMaterials from './pages/tutor/Materials';
import TutorTests from './pages/tutor/Tests';
// 🍷 NEW: Added Tutor-specific management pages to prevent home redirection
import TutorMarks from './pages/tutor/Marks';
import TutorFeedback from './pages/tutor/Feedback';
import TutorPayments from './pages/tutor/Payments';

// Student Pages
import StudentDashboard from './pages/student/Dashboard';
import BrowseCourses from './pages/student/BrowseCourses';
import OnlineTest from './pages/student/OnlineTest';
import TestResults from './pages/student/TestResults';
import StudyResources from './pages/student/Resources';
import StudentChangePassword from './pages/student/ChangePassword';
import StudentDeleteProfile from './pages/student/DeleteProfile';
import StudentPayments from './pages/student/Payments';
import MyCourses from './pages/student/MyCourses'; 
// 🍷 NEW: Import for Feedback Page
import Feedback from './pages/student/Feedback';

// Authentication Guard Component
function ProtectedRoute({ children, allowedRoles }) {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#FDF2F2]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#722F37]"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 🍷 Verify credentials match the institutional gate
  if (allowedRoles && !allowedRoles.includes(user?.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        
        {/* 🏛️ The Job Cellar */}
        <Route path="/jobs" element={<AllJobs />} />
        
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Teacher Routes */}
        <Route path="/teacher/dashboard" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherDashboard /></ProtectedRoute>} />
        <Route path="/teacher/profile" element={<ProtectedRoute allowedRoles={['teacher']}><Profile /></ProtectedRoute>} />
        <Route path="/teacher/applications" element={<ProtectedRoute allowedRoles={['teacher']}><MyApplied /></ProtectedRoute>} />
        <Route path="/teacher/resume" element={<ProtectedRoute allowedRoles={['teacher']}><Resume /></ProtectedRoute>} />
        <Route path="/teacher/shortlisted" element={<ProtectedRoute allowedRoles={['teacher']}><ShortlistedJobs /></ProtectedRoute>} />
        <Route path="/teacher/interviews" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherInterviews /></ProtectedRoute>} />
        <Route path="/teacher/change-password" element={<ProtectedRoute allowedRoles={['teacher']}><ChangePassword /></ProtectedRoute>} />
        <Route path="/teacher/delete-profile" element={<ProtectedRoute allowedRoles={['teacher']}><DeleteProfile /></ProtectedRoute>} />
        <Route path="/teacher/payments" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherPayments /></ProtectedRoute>} />

        {/* Employer Routes */}
        <Route path="/employer/dashboard" element={<ProtectedRoute allowedRoles={['employer']}><HRDashboard /></ProtectedRoute>} />
        <Route path="/employer/profile" element={<ProtectedRoute allowedRoles={['employer']}><HRProfile /></ProtectedRoute>} />
        <Route path="/employer/manage-jobs" element={<ProtectedRoute allowedRoles={['employer']}><ManageJobs /></ProtectedRoute>} />
        <Route path="/employer/jobs" element={<ProtectedRoute allowedRoles={['employer']}><ManageJobs /></ProtectedRoute>} />
        <Route path="/employer/post-job" element={<ProtectedRoute allowedRoles={['employer']}><PostJob /></ProtectedRoute>} />
        <Route path="/employer/applicants" element={<ProtectedRoute allowedRoles={['employer']}><ViewApplicants /></ProtectedRoute>} />
        <Route path="/employer/interviews" element={<ProtectedRoute allowedRoles={['employer']}><InterviewSchedule /></ProtectedRoute>} />
        <Route path="/employer/shortlisted" element={<ProtectedRoute allowedRoles={['employer']}><ShortlistedApplicants /></ProtectedRoute>} />
        <Route path="/employer/payments" element={<ProtectedRoute allowedRoles={['employer']}><TeacherPayments /></ProtectedRoute>} />
        <Route path="/employer/change-password" element={<ProtectedRoute allowedRoles={['employer']}><HRChangePassword /></ProtectedRoute>} />
        <Route path="/employer/delete-profile" element={<ProtectedRoute allowedRoles={['employer']}><HRDeleteProfile /></ProtectedRoute>} />

        {/* 🍷 Tutor Routes - UPDATED to handle all Sidebar links */}
        <Route path="/tutor/dashboard" element={<ProtectedRoute allowedRoles={['tutor']}><TutorDashboard /></ProtectedRoute>} />
        <Route path="/tutor/profile" element={<ProtectedRoute allowedRoles={['tutor']}><Profile /></ProtectedRoute>} />
        <Route path="/tutor/post-course" element={<ProtectedRoute allowedRoles={['tutor']}><PostCourse /></ProtectedRoute>} />
        <Route path="/tutor/materials" element={<ProtectedRoute allowedRoles={['tutor']}><TutorMaterials /></ProtectedRoute>} />
        <Route path="/tutor/tests" element={<ProtectedRoute allowedRoles={['tutor']}><TutorTests /></ProtectedRoute>} />
        
        {/* 🏛️ Additional Management Links to fix redirection */}
        <Route path="/tutor/marks" element={<ProtectedRoute allowedRoles={['tutor']}><TutorMarks /></ProtectedRoute>} />
        <Route path="/tutor/feedback" element={<ProtectedRoute allowedRoles={['tutor']}><TutorFeedback /></ProtectedRoute>} />
        <Route path="/tutor/payments" element={<ProtectedRoute allowedRoles={['tutor']}><TutorPayments /></ProtectedRoute>} />
        <Route path="/tutor/change-password" element={<ProtectedRoute allowedRoles={['tutor']}><ChangePassword /></ProtectedRoute>} />
        <Route path="/tutor/delete-profile" element={<ProtectedRoute allowedRoles={['tutor']}><DeleteProfile /></ProtectedRoute>} />

        {/* Student Routes */}
        <Route path="/student/dashboard" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>} />
        <Route path="/student/profile" element={<ProtectedRoute allowedRoles={['student']}><Profile /></ProtectedRoute>} />
        <Route path="/student/my-courses" element={<ProtectedRoute allowedRoles={['student']}><MyCourses /></ProtectedRoute>} />
        <Route path="/student/browse-courses" element={<ProtectedRoute allowedRoles={['student']}><BrowseCourses /></ProtectedRoute>} />
        <Route path="/student/online-test" element={<ProtectedRoute allowedRoles={['student']}><OnlineTest /></ProtectedRoute>} />
        <Route path="/student/results" element={<ProtectedRoute allowedRoles={['student']}><TestResults /></ProtectedRoute>} />
        <Route path="/student/resources" element={<ProtectedRoute allowedRoles={['student']}><StudyResources /></ProtectedRoute>} />
        <Route path="/student/feedback" element={<ProtectedRoute allowedRoles={['student']}><Feedback /></ProtectedRoute>} />
        <Route path="/student/change-password" element={<ProtectedRoute allowedRoles={['student']}><StudentChangePassword /></ProtectedRoute>} />
        <Route path="/student/delete-profile" element={<ProtectedRoute allowedRoles={['student']}><StudentDeleteProfile /></ProtectedRoute>} />
        <Route path="/student/payments" element={<ProtectedRoute allowedRoles={['student']}><StudentPayments /></ProtectedRoute>} />

        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><UsersManagement /></ProtectedRoute>} />
        <Route path="/admin/jobs" element={<ProtectedRoute allowedRoles={['admin']}><JobsManagement /></ProtectedRoute>} />
        <Route path="/admin/employers" element={<ProtectedRoute allowedRoles={['admin']}><Employers /></ProtectedRoute>} />
        <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={['admin']}><Reports /></ProtectedRoute>} />
        <Route path="/admin/activity" element={<ProtectedRoute allowedRoles={['admin']}><ActivityLog /></ProtectedRoute>} />
        <Route path="/admin/payments" element={<ProtectedRoute allowedRoles={['admin']}><PaymentsLog /></ProtectedRoute>} />
        <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><SystemSettings /></ProtectedRoute>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;