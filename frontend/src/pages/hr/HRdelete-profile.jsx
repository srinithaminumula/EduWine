import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, AlertTriangle, Trash2, Loader2 } from "lucide-react";
import axios from "axios";
import Sidebar from "../../components/common/Sidebar";
import { useAuth } from "../../context/useAuth";

const HRDeleteProfile = () => {
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const { token, logout } = useAuth(); // 🍷 Accessing digital pass and logout vault
    const navigate = useNavigate();

    const handleDelete = async (e) => {
        e.preventDefault();

        if (!password) {
            setError("Password authentication is required to proceed.");
            return;
        }

        setError("");

        // Final confirmation for a premium institutional account
        const isConfirmed = window.confirm(
            "Final Warning: This will permanently decant all your job postings, applicant history, and institutional data from EduWine. Proceed?"
        );

        if (isConfirmed) {
            try {
                setLoading(true);
                // 🏛️ Transmitting termination request to the backend cellar
                await axios.delete('http://localhost:3000/api/auth/delete-profile', {
                    headers: { Authorization: `Bearer ${token}` },
                    data: { password } // 🍷 Sending password for backend verification
                });

                alert("Institutional profile has been successfully decanted from the registry.");
                logout(); // 🍷 Clear local session before redirect
                navigate("/");
            } catch (err) {
                // 🍷 Capturing registry errors (e.g., incorrect administrator password)
                const serverMsg = err.response?.data?.message || "Error during institutional termination.";
                setError(serverMsg);
            } finally {
                setLoading(false);
            }
        }
    };

    return (
        <div className="min-h-screen bg-[#FDF2F2]/30 flex font-serif">
            {/* Sidebar */}
            <Sidebar />

            {/* Right Content */}
            <div className="flex flex-col w-full min-h-screen md:ml-64">
                <div className="flex-grow px-4 sm:px-6 md:px-10 py-6 md:py-8 pt-20 md:pt-8">
                    <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E] mb-2">
                        Institutional Termination
                    </h1>
                    <p className="text-gray-500 mb-8 font-sans italic">
                        "Removing your institution's presence from our premium cellar."
                    </p>

                    <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-10 w-full max-w-4xl border border-red-100 border-t-8 border-t-red-600">
                        <div className="flex items-center gap-4 mb-6 text-red-600">
                            <AlertTriangle size={32} />
                            <h2 className="text-xl md:text-2xl font-bold font-sans uppercase tracking-tight">
                                Irreversible Action
                            </h2>
                        </div>

                        <p className="text-gray-600 mb-8 font-sans leading-relaxed">
                            Deleting your institutional profile is permanent. You will lose access to all 
                            <span className="font-bold text-gray-900"> active job postings, archived candidate merits, and interview schedules</span>. 
                            This data cannot be recovered once decanted from our systems.
                        </p>

                        <form onSubmit={handleDelete} className="font-sans">
                            <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">
                                Enter Administrator Password to Confirm:
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter current password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-gray-50 border border-gray-200 px-5 py-4 rounded-2xl pr-14 focus:outline-none focus:ring-2 focus:ring-red-500 transition-all"
                                    disabled={loading}
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-5 top-4 text-gray-400 hover:text-red-600"
                                    aria-label={showPassword ? "Hide password" : "Show password"}
                                >
                                    {showPassword ? <EyeOff size={22} /> : <Eye size={22} />}
                                </button>
                            </div>

                            {error && <p className="text-red-600 text-xs mt-3 font-bold italic">{error}</p>}

                            <div className="mt-10 flex flex-col sm:flex-row gap-4">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className={`bg-red-600 text-white px-10 py-4 rounded-full font-bold hover:bg-red-700 transition-all shadow-lg flex items-center justify-center gap-2 uppercase tracking-widest text-sm ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                                >
                                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 size={18} />}
                                    {loading ? "Decanting..." : "Terminate Profile"}
                                </button>
                                
                                <button
                                    type="button"
                                    onClick={() => navigate('/employer/dashboard')}
                                    className="px-10 py-4 border-2 border-gray-200 text-gray-500 rounded-full font-bold hover:bg-gray-50 transition-all uppercase tracking-widest text-sm"
                                >
                                    Cancel & Return
                                </button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Footer */}
                <footer className="bg-[#4A0E0E] text-amber-50 text-center py-8 px-4 font-sans">
                    <p className="text-xs md:text-sm opacity-60 font-medium tracking-wide">
                        © 2026 EduWine Institution Portal. All Rights Reserved.
                    </p>
                    <p className="text-[10px] mt-1 font-bold text-amber-400/50 uppercase tracking-tighter">
                        Data Retention & Privacy Protocols
                    </p>
                </footer>
            </div>
        </div>
    );
};

export default HRDeleteProfile;