import { useState } from "react";
import { Eye, EyeOff, Lock, CheckCircle, ShieldCheck, KeyRound, RefreshCw } from "lucide-react";
import axios from "axios";
import Sidebar from "../../components/common/Sidebar";
import { useAuth } from "../../context/useAuth";

const ChangePassword = () => {
  const { token } = useAuth();
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!oldPassword) newErrors.oldPassword = "Current credentials required";

    if (!newPassword) {
      newErrors.newPassword = "New security key required";
    } else if (newPassword.length < 8) {
      newErrors.newPassword = "Key must be aged at least 8 characters";
    }

    if (!confirmPassword) {
      newErrors.confirmPassword = "Please retype your refined key";
    } else if (newPassword !== confirmPassword) {
      newErrors.confirmPassword = "Security keys do not match";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      try {
        // 🍷 Refining Access Credentials via Backend
        await axios.put(
          "http://localhost:3000/api/student/change-password",
          {
            currentPassword: oldPassword,
            newPassword: newPassword,
          },
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        setShowSuccess(true);
        setOldPassword("");
        setNewPassword("");
        setConfirmPassword("");
      } catch (err) {
        setErrors({
          api: err.response?.data?.message || "Error refining security keys.",
        });
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF2F2]/30 flex font-serif">
      <Sidebar />

      <div className="flex flex-col w-full min-h-screen md:ml-64">
        <main className="flex-grow px-4 sm:px-6 md:px-10 py-6 md:py-8 pt-20 md:pt-8">
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Security Keys</h1>
            <p className="text-gray-500 font-sans italic mt-1">
              "Refining your access credentials to protect your academic registry."
            </p>
          </header>

          <div className="bg-white rounded-[2.5rem] shadow-xl p-6 sm:p-10 w-full max-w-3xl border border-red-50 relative overflow-hidden">
            <KeyRound className="absolute -right-6 -top-6 w-32 h-32 text-red-50/50 -rotate-12 pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-red-50 rounded-2xl text-[#722F37]">
                  <ShieldCheck size={28} />
                </div>
                <h2 className="text-xl font-bold text-gray-800 font-sans uppercase tracking-tight">
                  Access Refinement
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="font-sans">
                {/* 🍷 API Error Display */}
                {errors.api && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-bold italic">
                    {errors.api}
                  </div>
                )}

                {/* Current Key */}
                <div className="mb-8">
                  <label className="block mb-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                    Current Security Key
                  </label>
                  <div className="relative">
                    <input
                      type={showOld ? "text" : "password"}
                      value={oldPassword}
                      onChange={(e) => setOldPassword(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-100 px-5 py-4 rounded-2xl pr-14 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition-all"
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

                {/* New Keys Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                  <div>
                    <label className="block mb-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                      New Security Key
                    </label>
                    <div className="relative">
                      <input
                        type={showNew ? "text" : "password"}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-100 px-5 py-4 rounded-2xl pr-14 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition-all"
                        placeholder="Min 8 characters"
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

                  <div>
                    <label className="block mb-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                      Confirm New Key
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirm ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-100 px-5 py-4 rounded-2xl pr-14 focus:outline-none focus:ring-2 focus:ring-[#722F37] transition-all"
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
                      <p className="text-red-600 text-xs mt-2 font-bold italic">
                        {errors.confirmPassword}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-gray-50 pt-8">
                  <p className="text-[10px] text-gray-400 font-bold italic max-w-[250px]">
                    A complex key ensures your academic merits remain exclusive to your dossier.
                  </p>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#722F37] text-white px-12 py-4 rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-xl w-full sm:w-auto uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? <RefreshCw size={16} className="animate-spin" /> : null}
                    Update Access Key
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>

        <footer className="bg-[#4A0E0E] text-amber-50/50 text-center py-8 px-4 font-sans mt-auto">
          <p className="text-xs font-medium tracking-widest uppercase">
            © 2026 EduWine Scholar Vault • Secured Interface
          </p>
        </footer>
      </div>

      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-[2.5rem] p-10 md:p-12 w-full max-w-md text-center shadow-2xl border border-red-50 animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-green-100">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-[#4A0E0E] mb-4 font-serif">Keys Refined</h2>
            <p className="text-gray-500 mb-8 font-sans italic text-sm">
              Your security credentials have been updated. Your academic legacy is now secured with a fresh seal.
            </p>
            <button
              onClick={() => setShowSuccess(false)}
              className="bg-[#722F37] text-white px-12 py-3 rounded-full font-bold hover:bg-[#4A0E0E] transition shadow-lg w-full uppercase tracking-widest text-xs"
            >
              Excellent
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChangePassword;