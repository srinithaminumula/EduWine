import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // 🍷 Hook for institutional redirection
import axios from 'axios';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';
import { Star, UserCheck, Calendar, X, CheckCircle } from 'lucide-react';

const ShortlistedApplicants = () => {
  const { token } = useAuth();
  const navigate = useNavigate(); // 🍷 Initializing the navigator
  const [shortlisted, setShortlisted] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🍷 Scheduling Modal States
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    candidateName: '',
    applicationId: '',
    date: '',
    time: '',
    interviewer: '', 
    type: 'Virtual Classroom (Video)'
  });

  const fetchShortlist = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:3000/api/employer/shortlisted', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setShortlisted(response.data);
    } catch (err) {
      console.error("Shortlist Decanting Error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchShortlist();
  }, [token]);

  const handleScheduleClick = (candidate) => {
    setFormData({
      ...formData,
      candidateName: candidate.name,
      applicationId: candidate.id,
      interviewer: '' 
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/employer/schedule', {
        applicationId: formData.applicationId,
        date: formData.date,
        time: formData.time,
        lead: formData.interviewer,
        format: formData.type
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setShowModal(false);
      
      // 🍷 Redirect Raju to the Interviews page upon success
      alert(`Institutional review successfully scheduled for ${formData.candidateName}.`);
      navigate('/employer/interviews'); 
      
    } catch (err) {
      alert("Error archiving schedule in the registry.");
    }
  };

  return (
    <div className="flex font-serif">
      <Sidebar />
      <div className="min-h-screen bg-[#FDF2F2]/30 p-8 md:ml-64 w-full">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-[#4A0E0E]">Merit Shortlist</h1>
          <p className="text-gray-500 italic mt-2">"Your curated selection of premium educators."</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 font-sans">
          {shortlisted.map((candidate) => (
            <div key={candidate.id} className="bg-white p-8 rounded-3xl shadow-sm border border-red-50 relative group hover:shadow-xl transition-all">
              <Star className="absolute top-6 right-6 text-amber-400 fill-current" size={24} />
              
              <div className="flex items-center gap-6 mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[#722F37] to-[#4A0E0E] rounded-2xl flex items-center justify-center text-amber-400 text-3xl font-bold shadow-lg">
                  {candidate.name.charAt(0)}
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">{candidate.name}</h3>
                  <p className="text-[#722F37] font-bold text-sm uppercase tracking-widest">{candidate.role}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-50 p-4 rounded-xl flex flex-col items-center">
                  <UserCheck className="text-green-600 mb-1" size={20} />
                  <p className="text-[10px] font-black uppercase text-gray-400">Verified Merit</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl flex flex-col items-center">
                  <Calendar className="text-[#722F37] mb-1" size={20} />
                  <p className="text-[10px] font-black uppercase text-gray-400">Shortlisted: {candidate.date}</p>
                </div>
              </div>

              <div className="flex gap-4">
                {candidate.status?.toLowerCase() !== 'interview scheduled' ? (
                  <button 
                    onClick={() => handleScheduleClick(candidate)}
                    className="flex-1 py-3 bg-[#722F37] text-white rounded-xl font-bold hover:bg-[#4A0E0E] transition-all shadow-lg"
                  >
                    Schedule Interview
                  </button>
                ) : (
                  <div className="flex-1 py-3 bg-green-50 text-green-700 rounded-xl font-bold text-center border border-green-200 flex items-center justify-center gap-2">
                    <CheckCircle size={18} /> Session Scheduled
                  </div>
                )}
                
                <button className="px-6 py-3 border border-gray-200 text-gray-400 rounded-xl font-bold hover:text-red-600 transition-all">
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        
        {shortlisted.length === 0 && !loading && (
          <div className="text-center py-32 text-gray-400 font-serif italic text-lg">
            "No star candidates have been decanted into this shortlist yet."
          </div>
        )}
      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-red-50">
            <form onSubmit={handleSubmit}>
              <div className="p-8 font-sans">
                <div className="flex justify-between items-center mb-8 border-b border-red-50 pb-4">
                  <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">Schedule Institutional Review</h3>
                  <button type="button" onClick={() => setShowModal(false)} className="text-gray-400 hover:text-[#722F37] transition-colors">
                    <X size={24} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Talent Name</label>
                    <input type="text" readOnly value={formData.candidateName} className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded-xl outline-none font-bold text-gray-600" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Review Date</label>
                    <input type="date" required onChange={(e) => setFormData({...formData, date: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#722F37]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Review Time</label>
                    <input type="time" required onChange={(e) => setFormData({...formData, time: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#722F37]" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Review Format</label>
                    <select onChange={(e) => setFormData({...formData, type: e.target.value})} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none text-[#722F37] font-bold">
                      <option value="Virtual Classroom (Video)">Virtual Classroom (Video)</option>
                      <option value="Phone">Screening (Phone)</option>
                      <option value="In-Person">Campus Visit (In-Person)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Lead Interviewer</label>
                    <input 
                      type="text" 
                      required 
                      placeholder="e.g. Dean of Faculty" 
                      value={formData.interviewer}
                      onChange={(e) => setFormData({...formData, interviewer: e.target.value})} 
                      className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#722F37] text-gray-900" 
                    />
                  </div>
                </div>
              </div>

              <div className="bg-red-50 p-6 flex justify-end gap-4">
                <button type="button" onClick={() => setShowModal(false)} className="text-gray-500 font-bold px-4 hover:text-[#722F37] transition-colors">Discard</button>
                <button type="submit" className="bg-[#722F37] text-white px-10 py-3 rounded-full font-bold shadow-lg hover:bg-[#4A0E0E] transition-all">
                  Confirm Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ShortlistedApplicants;