import { useState } from "react";
import { Eye, EyeOff, Lock, CheckCircle, ShieldCheck } from "lucide-react";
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
    let newErrors = {};

    if (!oldPassword) newErrors.oldPassword = "Current credentials required";

    if (!newPassword) {
      newErrors.newPassword = "New security code required";
    } else if (newPassword.length < 6) {
      newErrors.newPassword = "Password must be aged at least 6 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please retype your refined password";
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = "Security codes do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setShowSuccess(true);
      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF2F2]/30 flex font-serif">
      {/* Sidebar - Dynamically renders Tutor links */}
      <Sidebar />

      {/* Right Content */}
      <div className="flex flex-col w-full min-h-screen md:ml-64">
        <div className="flex-grow px-4 sm:px-6 md:px-10 py-6 md:py-8 pt-20 md:pt-8">
          <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E] mb-2">
            Tutor Security Vault
          </h1>
          <p className="text-gray-500 mb-8 font-sans italic">
            "Protecting your pedagogical assets and institutional access."
          </p>

          <div className="bg-white rounded-[2rem] shadow-xl p-6 sm:p-10 w-full max-w-3xl border border-red-50 border-t-8 border-t-[#722F37]">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-red-50 rounded-2xl text-[#722F37]">
                <ShieldCheck size={28} />
              </div>
              <h2 className="text-xl font-bold text-gray-800 font-sans uppercase tracking-tight">Refine Access Keys</h2>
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
                    className="w-full bg-gray-50 border border-gray-200 px-5 py-4 rounded-2xl pr-14 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition-all"
                    placeholder="Enter current password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowOld(!showOld)}
                    className="absolute right-5 top-4 text-gray-400 hover:text-[#722F37]"
                  >
                    {showOld ? <EyeOff size={22} /> : <Eye size={22} />}
                  </button>
                </div>
                {errors.oldPassword && (
                  <p className="text-red-600 text-xs mt-2 font-bold italic">{errors.oldPassword}</p>
                )}
              </div>

              {/* Grid for New & Confirm */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {/* New Password */}
                <div>
                  <label className="block mb-2 text-sm font-bold text-gray-700 uppercase tracking-wider">
                    New Security Key
                  </label>
                  <div className="relative">
                    <input
                      type={showNew ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 px-5 py-4 rounded-2xl pr-14 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition-all"
                      placeholder="Min 6 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNew(!showNew)}
                      className="absolute right-5 top-4 text-gray-400 hover:text-[#722F37]"
                    >
                      {showNew ? <EyeOff size={22} /> : <Eye size={22} />}
                    </button>
                  </div>
                  {errors.newPassword && (
                    <p className="text-red-600 text-xs mt-2 font-bold italic">{errors.newPassword}</p>
                  )}
                </div>

                {/* Confirm Password */}
                <div>
                  <label className="block mb-2 text-sm font-bold text-gray-700 uppercase tracking-wider">
                    Confirm New Key
                  </label>
                  <div className="relative">
                    <input
                      type={showConfirm ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 px-5 py-4 rounded-2xl pr-14 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition-all"
                      placeholder="Retype new password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-5 top-4 text-gray-400 hover:text-[#722F37]"
                    >
                      {showConfirm ? <EyeOff size={22} /> : <Eye size={22} />}
                    </button>
                  </div>
                  {errors.confirmPassword && (
                    <p className="text-red-600 text-xs mt-2 font-bold italic">{errors.confirmPassword}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#722F37] text-white px-10 py-4 rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-lg w-full sm:w-auto uppercase tracking-widest text-sm"
              >
                Update Security Key
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-[#4A0E0E] text-amber-50 text-center py-8 px-4 font-sans">
          <p className="text-xs md:text-sm opacity-60 font-medium tracking-wide">
            © 2026 EduWine Tutor Portal. All Rights Reserved.
          </p>
        </footer>
      </div>

      {/* Success Modal */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-[2rem] p-8 md:p-12 w-full max-w-md text-center shadow-2xl border border-red-50">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-green-100">
                <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-[#4A0E0E] mb-4">
              Credentials Aged
            </h2>
            <p className="text-gray-600 mb-8 font-sans leading-relaxed">
              Your tutor access credentials have been refined and updated successfully.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="bg-[#722F37] text-white px-12 py-3 rounded-full font-bold hover:bg-[#4A0E0E] transition shadow-md w-full uppercase tracking-widest text-sm"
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