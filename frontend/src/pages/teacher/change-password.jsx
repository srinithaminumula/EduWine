import { useState } from "react";
import { Eye, EyeOff, Lock, CheckCircle } from "lucide-react";
import Sidebar from "../../components/common/Sidebar";

const ChangePassword = () => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!oldPassword) newErrors.oldPassword = "Old password is required";

    if (!newPassword) {
      newErrors.newPassword = "New password is required";
    } else if (newPassword.length < 6) {
      newErrors.newPassword = "Password must be at least 6 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please retype your password";
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      // In a real app, you would call your authService.changePassword here
      setShowSuccess(true);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF2F2]/30 flex font-serif">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex flex-col w-full min-h-screen md:ml-64">
        {/* Page Content */}
        <div className="flex-grow px-4 sm:px-6 md:p-8 py-6">
          <div className="pt-14 md:pt-0">
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E] mb-2">
              Security Settings
            </h1>
            <p className="text-gray-600 mb-8 font-sans italic">
              "Protecting your academic legacy with vintage-grade security."
            </p>

            <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10 w-full max-w-3xl border border-red-50 border-t-4 border-t-[#722F37]">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-red-50 rounded-xl text-[#722F37]">
                  <Lock size={24} />
                </div>
                <h2 className="text-xl font-bold text-gray-800">Update Credentials</h2>
              </div>

              <form onSubmit={handleSubmit} className="font-sans">
                {/* Old Password */}
                <div className="mb-6">
                  <label className="block mb-2 text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      type={showOld ? "text" : "password"}
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 px-4 py-3.5 rounded-xl pr-12 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition-all"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowOld(!showOld)}
                      className="absolute right-4 top-4 text-gray-400 hover:text-[#722F37]"
                    >
                      {showOld ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                  {errors.oldPassword && (
                    <p className="text-red-500 text-xs mt-2 font-bold italic">{errors.oldPassword}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                  {/* New Password */}
                  <div>
                    <label className="block mb-2 text-sm font-bold text-gray-700 uppercase tracking-wider">
                      New Password
                    </label>
                    <div className="relative">
                      <input
                        type={showNew ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 px-4 py-3.5 rounded-xl pr-12 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition-all"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNew(!showNew)}
                        className="absolute right-4 top-4 text-gray-400 hover:text-[#722F37]"
                      >
                        {showNew ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    {errors.newPassword && (
                      <p className="text-red-500 text-xs mt-2 font-bold italic">{errors.newPassword}</p>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block mb-2 text-sm font-bold text-gray-700 uppercase tracking-wider">
                      Retype Password
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 px-4 py-3.5 rounded-xl pr-12 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition-all"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirm(!showConfirm)}
                        className="absolute right-4 top-4 text-gray-400 hover:text-[#722F37]"
                      >
                        {showConfirm ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <p className="text-red-500 text-xs mt-2 font-bold italic">{errors.confirmPassword}</p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto bg-[#722F37] text-white px-10 py-4 rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-lg text-sm md:text-base uppercase tracking-widest"
                >
                  Change Password
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-[#4A0E0E] text-amber-50 text-center py-6 px-4 font-sans">
          <p className="text-xs md:text-sm opacity-70">© 2026 EduWine. All Rights Reserved.</p>
          <p className="text-xs md:text-sm mt-1 font-bold text-amber-400/80">Premium Recruitment Cellar</p>
        </footer>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl p-8 md:p-12 w-full max-w-md text-center shadow-2xl transform transition-all border border-red-50">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-green-200">
                <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-[#4A0E0E] mb-3">
              Credentials Updated
            </h2>
            <p className="text-sm md:text-base text-gray-600 mb-8 font-sans">
              Your password has been aged and refined. Please use your new credentials for future decanting.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="w-full bg-[#722F37] text-white px-8 py-3 rounded-full font-bold hover:bg-[#4A0E0E] transition shadow-md"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChangePassword;