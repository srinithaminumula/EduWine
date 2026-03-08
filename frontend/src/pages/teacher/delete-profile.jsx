import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, AlertTriangle, Trash2 } from "lucide-react";
import Sidebar from "../../components/common/Sidebar";

const DeleteProfile = () => {
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleDelete = (e) => {
        e.preventDefault();

        if (!password) {
            setError("Password is required to confirm deletion.");
            return;
        }

        setError("");

        // 🔴 API call for profile deletion will be integrated here
        const confirmed = window.confirm("Are you absolutely sure? This action will permanently remove your academic legacy from EduWine.");
        
        if (confirmed) {
            alert("Your vintage profile has been removed successfully.");
            navigate("/");
        }
    };

    return (
        <div className="min-h-screen bg-[#FDF2F2]/30 flex font-serif">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex flex-col w-full min-h-screen md:ml-64">
                <div className="flex-grow px-4 sm:px-6 md:px-10 py-6 md:py-8">
                    
                    {/* Mobile Spacing Fix */}
                    <div className="pt-14 md:pt-0">
                        <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E] mb-2">
                            Account Termination
                        </h1>
                        <p className="text-gray-600 mb-8 font-sans italic">
                            "Every vintage has its end. We are sorry to see you go."
                        </p>

                        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10 w-full max-w-3xl border border-red-100 border-t-4 border-t-red-600">
                            <div className="flex items-center gap-3 mb-6 text-red-600">
                                <AlertTriangle size={28} />
                                <h2 className="text-xl font-bold font-sans uppercase tracking-tight">
                                    Final Confirmation Required
                                </h2>
                            </div>

                            <p className="text-sm md:text-base text-gray-500 mb-6 font-sans leading-relaxed">
                                Deleting your profile is permanent. All your **applied jobs, academic merits, and interview history** will be decanted from our system. This action cannot be undone.
                            </p>

                            <form onSubmit={handleDelete} className="font-sans">
                                <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">
                                    Confirm with your Password
                                </label>

                                <div className="relative">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your current password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 px-4 py-3.5 rounded-xl pr-12 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-4 text-gray-400 hover:text-red-600"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>

                                {error && (
                                    <p className="text-red-600 text-xs mt-3 font-bold italic">
                                        {error}
                                    </p>
                                )}

                                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                                    <button
                                        type="submit"
                                        className="flex items-center justify-center gap-2 bg-red-600 text-white px-8 py-3.5 rounded-full font-bold hover:bg-red-700 transition-all shadow-lg text-sm md:text-base uppercase tracking-widest"
                                    >
                                        <Trash2 size={18} />
                                        Delete My Profile
                                    </button>
                                    
                                    <button
                                        type="button"
                                        onClick={() => navigate('/teacher/dashboard')}
                                        className="px-8 py-3.5 border-2 border-gray-200 text-gray-500 rounded-full font-bold hover:bg-gray-50 transition-all text-sm md:text-base uppercase tracking-widest"
                                    >
                                        Keep My Account
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="bg-[#4A0E0E] text-amber-50 text-center py-6 px-4 font-sans">
                    <p className="text-xs md:text-sm opacity-70">© 2026 EduWine. Fine Education aged to perfection.</p>
                    <p className="text-xs md:text-sm mt-1 font-bold text-amber-400/80">Academic Recruitment Cellar</p>
                </footer>
            </div>
        </div>
    );
};

export default DeleteProfile;