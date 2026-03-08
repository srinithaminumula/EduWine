import { useState } from "react";
import { Eye, EyeOff, CheckCircle, ShieldAlert, Trash2, KeyRound, RefreshCw } from "lucide-react";
import axios from "axios";
import Sidebar from "../../components/common/Sidebar";
import { useAuth } from "../../context/useAuth";
import { useNavigate } from "react-router-dom";

const DeleteProfile = () => {
  const { token, logout } = useAuth();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!password) {
      setErrors({ password: "Security key required for institutional erasure" });
      return;
    }

    const confirmErasure = window.confirm(
      "Are you certain? This will permanently decant your academic registry and vault data."
    );
    if (!confirmErasure) return;

    setIsSubmitting(true);
    try {
      // 🍷 Permanent Registry Erasure via Backend
      const res = await axios.delete("http://localhost:3000/api/student/delete-profile", {
        headers: { Authorization: `Bearer ${token}` },
        data: { password: password } // 🍷 Verifying key before final decanting
      });

      setShowSuccess(true);
      setPassword("");
      
      // 🍷 Finalizing erasure and returning to registry home
      setTimeout(() => {
        logout();
        navigate("/");
      }, 4000);

    } catch (err) {
      setErrors({
        api: err.response?.data?.message || "Error performing institutional erasure."
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDF2F2]/30 flex font-serif">
      <Sidebar />

      <div className="flex flex-col w-full min-h-screen md:ml-64">
        <main className="flex-grow px-4 sm:px-6 md:px-10 py-6 md:py-8 pt-20 md:pt-8">
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">
              Institutional Erasure
            </h1>
            <p className="text-gray-500 font-sans italic mt-1">
              "Permanently clearing your academic footprint and vault registry."
            </p>
          </header>

          <div className="bg-white rounded-[2.5rem] shadow-xl p-6 sm:p-10 w-full max-w-3xl border border-red-50 relative overflow-hidden">
            <KeyRound className="absolute -right-6 -top-6 w-32 h-32 text-red-50/50 -rotate-12 pointer-events-none" />

            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-red-50 rounded-2xl text-red-600">
                  <ShieldAlert size={28} />
                </div>
                <h2 className="text-xl font-bold text-gray-800 font-sans uppercase tracking-tight">Erasure Authorization</h2>
              </div>

              <form onSubmit={handleSubmit} className="font-sans">
                {/* 🍷 API Error Display */}
                {errors.api && (
                  <div className="mb-6 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-bold italic flex items-center gap-2">
                    <Trash2 size={16} /> {errors.api}
                  </div>
                )}

                <div className="mb-8">
                  <label className="block mb-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                    Confirm Security Key
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-100 px-5 py-4 rounded-2xl pr-14 focus:outline-none focus:ring-2 focus:ring-red-600 transition-all"
                      placeholder="Enter current password to confirm"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-5 top-4 text-gray-400 hover:text-red-600"
                    >
                      {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                    </button>
                  </div>
                  {errors.password && (
                    <p className="text-red-600 text-xs mt-2 font-bold italic">{errors.password}</p>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-t border-gray-50 pt-8">
                   <p className="text-[10px] text-gray-400 font-bold italic max-w-[250px]">
                     Warning: This action is irreversible. All merit scores and certificates will be lost.
                   </p>
                   <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-red-600 text-white px-12 py-4 rounded-full font-bold hover:bg-red-800 transition-all shadow-xl w-full sm:w-auto uppercase tracking-widest text-xs flex items-center justify-center gap-2"
                   >
                    {isSubmitting ? <RefreshCw size={16} className="animate-spin" /> : <Trash2 size={16} />}
                    Erase Registry
                   </button>
                </div>
              </form>
            </div>
          </div>
        </main>

        <footer className="bg-[#4A0E0E] text-amber-50/50 text-center py-8 px-4 font-sans mt-auto">
          <p className="text-xs font-medium tracking-widest uppercase">
            © 2026 EduWine Scholar Vault • Permanent Erasure Protocol
          </p>
        </footer>
      </div>

      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-[2.5rem] p-10 md:p-12 w-full max-w-md text-center shadow-2xl border border-red-50 animate-in zoom-in duration-300">
            <div className="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-red-100">
                <CheckCircle className="w-12 h-12 text-red-600" />
            </div>
            <h2 className="text-2xl font-bold text-[#4A0E0E] mb-4 font-serif">
              Registry Decanted
            </h2>
            <p className="text-gray-500 mb-8 font-sans italic text-sm">
              Your institutional records have been permanently erased. You will be redirected shortly.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default DeleteProfile;