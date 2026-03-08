import { useState, useEffect, useMemo } from 'react';
import { Calendar, Clock, MapPin, Video, Phone, X, CheckCircle, GraduationCap, Trash2 } from 'lucide-react';
import axios from 'axios';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const Interviews = () => {
  const { token } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [shortlisted, setShortlisted] = useState([]); // 🍷 Populates the selection dropdown
  const [filter, setFilter] = useState('upcoming');
  const [loading, setLoading] = useState(true);

  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);
  const [notification, setNotification] = useState(null);

  const [formData, setFormData] = useState({
    candidateName: '',
    applicationId: '', // 🍷 Critical: Links the interview to the application record
    date: '',
    time: '',
    type: 'Virtual Classroom (Video)',
    interviewer: '',
    location: '',
  });

  // 🍷 Fetch live schedules and shortlisted candidates from the registry
  const fetchData = async () => {
    try {
      setLoading(true);
      const [intRes, shortRes] = await Promise.all([
        axios.get('http://localhost:3000/api/employer/interviews', { headers: { Authorization: `Bearer ${token}` } }),
        axios.get('http://localhost:3000/api/employer/shortlisted', { headers: { Authorization: `Bearer ${token}` } })
      ]);
      
      setInterviews(intRes.data.map(item => ({
        id: item.id,
        candidateName: item.candidate,
        position: item.role,
        date: item.date,
        time: item.time,
        type: item.format || 'Video Call',
        interviewer: item.lead || 'Faculty Lead',
        location: item.meeting_link,
        status: 'upcoming' 
      })));

      setShortlisted(shortRes.data); 
    } catch (err) {
      console.error("Registry Sync Error:", err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) fetchData();
  }, [token]);

  const filteredInterviews = useMemo(() => {
    return interviews.filter((interview) => filter === 'all' || interview.status === filter);
  }, [interviews, filter]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // 🍷 DELETE: Purge a specific record from the cellar
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to decant this record from the registry permanently?")) return;
    
    try {
      await axios.delete(`http://localhost:3000/api/employer/interviews/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      showNotification("Interview record successfully removed.");
      fetchData(); // 🍷 Refresh the list to remove the card immediately
    } catch (err) {
      alert("Error removing the record from the registry.");
    }
  };

  const handleJoinInterview = (interview) => {
    if (interview.location && interview.location.startsWith('http')) {
      showNotification(`Entering Virtual Classroom for ${interview.candidateName}...`);
      setTimeout(() => window.open(interview.location, '_blank', 'noopener,noreferrer'), 500);
    } else {
      showNotification(`Logistics: ${interview.location || 'Link not generated'}`);
    }
  };

  const handleScheduleInterview = () => {
    setShowScheduleModal(true);
    setFormData({ candidateName: '', applicationId: '', date: '', time: '', type: 'Virtual Classroom (Video)', interviewer: '', location: '' });
  };

  const handleReschedule = (interview) => {
    setSelectedInterview(interview);
    setFormData({ ...interview });
    setShowRescheduleModal(true);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmitSchedule = async (e) => {
    e.preventDefault();
    if (!formData.applicationId) return alert("Please select a candidate from the registry selection.");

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

      setShowScheduleModal(false);
      fetchData(); 
      showNotification(`Interview scheduled with ${formData.candidateName}`);
    } catch (err) {
      alert("Error archiving schedule: Check the terminal for registry mismatches.");
    }
  };

  const handleSubmitReschedule = (e) => {
    e.preventDefault();
    setShowRescheduleModal(false);
    showNotification(`Schedule refined for ${formData.candidateName}`);
  };

  return (
    <div className="font-serif">
      <Sidebar />

      <div className="ml-0 md:ml-64 min-h-screen bg-[#FDF2F2]/30 p-4 md:p-8 pt-20 md:pt-8">
        <div className="mb-8 flex flex-col md:flex-row md:justify-between md:items-center gap-6">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Interview Cellar</h1>
            <p className="text-gray-600 mt-2 font-sans italic">Preserving and managing institutional recruitment schedules.</p>
          </div>

          <button
            onClick={handleScheduleInterview}
            className="w-full md:w-auto bg-[#722F37] text-white px-8 py-3 rounded-full font-bold font-sans hover:bg-[#4A0E0E] transition-all shadow-lg flex items-center justify-center gap-2"
          >
            <Calendar className="w-5 h-5 text-amber-400" />
            Schedule Review
          </button>
        </div>

        <div className="mb-8 font-sans overflow-x-auto no-scrollbar">
          <div className="flex gap-4 p-1">
            {['upcoming', 'completed', 'all'].map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`shrink-0 px-8 py-2 rounded-full font-bold transition-all ${
                  filter === status ? 'bg-[#722F37] text-white shadow-md' : 'bg-white text-gray-500 border border-gray-100 hover:bg-red-50'
                }`}
              >
                {status.charAt(0).toUpperCase() + status.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6 font-sans">
          {loading ? (
            <div className="p-20 text-center text-gray-400 italic font-serif">Accessing the interview vault...</div>
          ) : filteredInterviews.length === 0 ? (
            <div className="bg-white rounded-3xl p-16 text-center shadow-sm border border-red-50 italic text-gray-400">
               No academic reviews currently decanting in this category.
            </div>
          ) : filteredInterviews.map((interview) => (
            <div key={interview.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-xl transition-all group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#722F37] opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <h3 className="text-xl font-bold text-gray-900 font-serif">{interview.candidateName}</h3>
                    <span className="bg-amber-50 text-amber-700 border border-amber-200 px-4 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      Upcoming
                    </span>
                  </div>

                  <p className="text-[#722F37] font-semibold text-sm mb-6 flex items-center gap-2">
                    <GraduationCap size={16} /> {interview.position}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-gray-500">
                    <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
                      <Calendar className="w-4 h-4 text-[#722F37]" />
                      <span className="font-medium">{interview.date}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
                      <Clock className="w-4 h-4 text-[#722F37]" />
                      <span className="font-medium">{interview.time}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
                      <Video className="w-4 h-4 text-[#722F37]" />
                      <span className="font-medium">{interview.type}</span>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg">
                      <CheckCircle className="w-4 h-4 text-[#722F37]" />
                      <span className="font-medium truncate">Lead: {interview.interviewer}</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col gap-3">
                  <button onClick={() => handleJoinInterview(interview)} className="px-6 py-2.5 bg-[#722F37] text-white rounded-xl hover:bg-[#4A0E0E] font-bold transition-all shadow-md text-sm">
                    Launch Session
                  </button>
                  <div className="flex gap-2">
                    <button onClick={() => handleReschedule(interview)} className="flex-1 px-4 py-2.5 border-2 border-[#722F37] text-[#722F37] rounded-xl hover:bg-red-50 font-bold transition-all text-sm">
                      Refine
                    </button>
                    {/* 🍷 TRASH TRIGGER: Specifically for redundant records */}
                    <button onClick={() => handleDelete(interview.id)} className="px-3 py-2.5 border-2 border-red-200 text-red-500 rounded-xl hover:bg-red-50 transition-all">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {(showScheduleModal || showRescheduleModal) && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl border border-red-50 animate-in fade-in zoom-in duration-200">
            <form onSubmit={showScheduleModal ? handleSubmitSchedule : handleSubmitReschedule}>
              <div className="p-8">
                <div className="flex justify-between items-center mb-8 border-b border-red-50 pb-4">
                  <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif">
                    {showScheduleModal ? 'Schedule Institutional Review' : 'Refine Interview Details'}
                  </h3>
                  <button type="button" onClick={() => {setShowScheduleModal(false); setShowRescheduleModal(false);}} className="text-gray-400 hover:text-[#722F37]"><X size={24} /></button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-sans">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Select Talent</label>
                    <select 
                      name="applicationId" 
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#722F37]"
                      onChange={(e) => {
                        const selected = shortlisted.find(c => c.id == e.target.value);
                        setFormData({...formData, applicationId: e.target.value, candidateName: selected?.name || ''});
                      }}
                    >
                      <option value="">Choose an educator from the Merit Shortlist...</option>
                      {shortlisted.map(c => <option key={c.id} value={c.id}>{c.name} - {c.role}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Date</label>
                    <input type="date" name="date" required value={formData.date} onChange={handleFormChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Time</label>
                    <input type="time" name="time" required value={formData.time} onChange={handleFormChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Review Format</label>
                    <select name="type" value={formData.type} onChange={handleFormChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none text-[#722F37] font-bold">
                      <option value="Virtual Classroom (Video)">Virtual Classroom (Video)</option>
                      <option value="Phone">Screening (Phone)</option>
                      <option value="In-Person">Campus Visit (In-Person)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Lead Interviewer</label>
                    <input type="text" name="interviewer" value={formData.interviewer} onChange={handleFormChange} required placeholder="e.g. Raju" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none" />
                  </div>
                </div>
              </div>

              <div className="bg-red-50 p-6 flex justify-end gap-4">
                <button type="button" onClick={() => {setShowScheduleModal(false); setShowRescheduleModal(false);}} className="text-gray-500 font-bold px-4 hover:text-[#722F37]">Discard</button>
                <button type="submit" className="bg-[#722F37] text-white px-10 py-3 rounded-full font-bold shadow-lg hover:bg-[#4A0E0E] transition-all">
                  Confirm Schedule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {notification && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right">
          <div className="bg-[#4A0E0E] text-white flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border border-amber-400/30">
            <div className="bg-amber-400 rounded-full p-1"><CheckCircle className="w-5 h-5 text-[#4A0E0E]" /></div>
            <span className="font-bold font-sans text-sm">{notification.message}</span>
            <button onClick={() => setNotification(null)}><X size={18} className="opacity-50 hover:opacity-100" /></button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Interviews;