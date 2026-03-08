import { useState, useEffect } from 'react';
import { Calendar, Clock, Video, GraduationCap, School, Loader2, ExternalLink } from 'lucide-react';
import axios from 'axios';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const TeacherInterviews = () => {
  const { token } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchInterviews = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3000/api/teacher/dashboard', {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // 🍷 Map backend kpis/recentApps to show specific interview cards
      // For now, we will fetch the teacher's scheduled sessions directly
      const intRes = await axios.get('http://localhost:3000/api/teacher/interviews', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setInterviews(intRes.data);
    } catch (err) {
      console.error("Interview Retrieval Error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchInterviews();
  }, [token]);

  return (
    <div className="flex min-h-screen bg-gray-50 font-serif">
      <Sidebar />
      <div className="flex-1 md:ml-64 p-4 md:p-8 pt-20 md:pt-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#4A0E0E]">My Interview Cellar</h1>
          <p className="text-gray-500 italic mt-2">"Preparing for your next vintage academic milestone."</p>
        </div>

        {loading ? (
          <div className="flex justify-center py-20"><Loader2 className="animate-spin text-[#722F37]" size={40} /></div>
        ) : interviews.length === 0 ? (
          <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-red-50 italic text-gray-400">
            No scheduled reviews currently aging in your registry.
          </div>
        ) : (
          <div className="space-y-6 font-sans">
            {interviews.map((interview) => (
              <div key={interview.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all">
                <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold text-gray-900 font-serif">{interview.role}</h3>
                      <span className="bg-green-50 text-green-700 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-green-200">Confirmed</span>
                    </div>
                    <p className="text-[#722F37] font-semibold text-sm mb-6 flex items-center gap-2">
                      <School size={16} /> {interview.institution}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-gray-500">
                      <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg"><Calendar className="w-4 h-4 text-[#722F37]" /> {interview.date}</div>
                      <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg"><Clock className="w-4 h-4 text-[#722F37]" /> {interview.time}</div>
                      <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg"><Video className="w-4 h-4 text-[#722F37]" /> {interview.format}</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => window.open(interview.meeting_link, '_blank')}
                    className="w-full md:w-auto px-8 py-3 bg-[#722F37] text-white rounded-xl hover:bg-[#4A0E0E] font-bold transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    Launch Session <ExternalLink size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default TeacherInterviews;