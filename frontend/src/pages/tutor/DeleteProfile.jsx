import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, AlertTriangle, Trash2, ShieldAlert } from "lucide-react";
import Sidebar from "../../components/common/Sidebar";

const DeleteProfile = () => {
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleDelete = (e) => {
        e.preventDefault();

        if (!password) {
            setError("Administrator authentication is required.");
            return;
        }

        setError("");

        // Final institutional warning
        const isConfirmed = window.confirm(
            "Final Warning: This will permanently decant your courses, lecture materials, and student merit history. This action is irreversible. Proceed?"
        );

        if (isConfirmed) {
            alert("Tutor profile has been successfully removed from the cellar.");
            navigate("/");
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
                        Tutor Termination
                    </h1>
                    <p className="text-gray-500 mb-8 font-sans italic">
                        "Removing your pedagogical legacy from the EduWine vault."
                    </p>

                    <div className="bg-white rounded-[2rem] shadow-xl p-6 sm:p-10 w-full max-w-4xl border border-red-100 border-t-8 border-t-red-600 relative overflow-hidden">
                        {/* Background watermark icon */}
                        <ShieldAlert className="absolute -right-10 -bottom-10 w-64 h-64 text-red-50/50 -rotate-12 pointer-events-none" />

                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-6 text-red-600">
                                <AlertTriangle size={36} />
                                <h2 className="text-xl md:text-2xl font-bold font-sans uppercase tracking-tight">
                                    Irreversible Deletion
                                </h2>
                            </div>

                            <p className="text-gray-600 mb-8 font-sans leading-relaxed text-lg">
                                By terminating your profile, you will permanently lose access to your 
                                <span className="font-black text-gray-900"> active courses, uploaded lecture materials, student feedback, and earned merit registries</span>. 
                                This pedagogical data cannot be recovered once decanted.
                            </p>

                            <form onSubmit={handleDelete} className="font-sans">
                                <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-widest">
                                    Confirm with Access Key
                                </label>

                                <div className="relative max-w-md">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        placeholder="Enter your security key"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full bg-gray-50 border border-gray-200 px-5 py-4 rounded-2xl pr-14 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-5 top-4 text-gray-400 hover:text-red-600"
                                    >
                                        {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                                    </button>
                                </div>

                                {error && <p className="text-red-600 text-xs mt-3 font-bold italic">{error}</p>}

                                <div className="mt-10 flex flex-col sm:flex-row gap-4">
                                    <button
                                        type="submit"
                                        className="bg-red-600 text-white px-10 py-4 rounded-full font-bold hover:bg-red-700 transition-all shadow-lg flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
                                    >
                                        <Trash2 size={18} />
                                        Terminate Legacy
                                    </button>
                                    
                                    <button
                                        type="button"
                                        onClick={() => navigate('/tutor/dashboard')}
                                        className="px-10 py-4 border-2 border-gray-200 text-gray-500 rounded-full font-bold hover:bg-gray-50 transition-all uppercase tracking-widest text-sm"
                                    >
                                        Cancel & Return
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="bg-[#4A0E0E] text-amber-50/50 text-center py-8 px-4 font-sans">
                    <p className="text-xs md:text-sm font-medium tracking-wide">
                        © 2026 EduWine Tutor Cellar. All Rights Reserved.
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default DeleteProfile;