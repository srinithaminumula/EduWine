import { useState, useEffect } from 'react';
import { 
  Star, 
  MessageSquare, 
  Send, 
  CheckCircle, 
  BookOpen, 
  Quote, 
  ThumbsUp,
  RefreshCw
} from 'lucide-react';
import axios from 'axios';
import Sidebar from '../../components/common/Sidebar';
import { useAuth } from '../../context/useAuth';

const StudentFeedback = () => {
  const { token } = useAuth();
  const [courses, setCourses] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(true);

  // 🍷 Fetch enrolled courses to rate from your Academic Vault
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await axios.get('http://localhost:3000/api/student/my-courses', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCourses(res.data);
      } catch (err) {
        console.error("Failed to load vintages:", err.message);
      } finally {
        setLoading(false);
      }
    };
    if (token) fetchCourses();
  }, [token]);

  // 🍷 Submit Synthesis to Backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Safety check: ensure a selection exists before firing the request
    if (!selectedCourse || rating === 0) {
      alert("Please select a vintage and provide a rating.");
      return;
    }
    
    try {
      // 🍷 Capturing the course_id from your enrollment table
      const courseIdToSend = selectedCourse.course_id || selectedCourse.id;

      await axios.post('http://localhost:3000/api/student/feedback', {
        courseId: courseIdToSend,
        rating,
        comment
      }, { headers: { Authorization: `Bearer ${token}` } });

      setShowSuccess(true);
      
      // Institutional reset of the form state
      setTimeout(() => {
        setShowSuccess(false);
        setRating(0);
        setComment('');
        setSelectedCourse(null);
      }, 3000);
    } catch (err) {
      console.error("Submission failed:", err.message);
      alert("Error archiving your testimonial into the vault.");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#FDF2F2]">
        <RefreshCw className="animate-spin text-[#722F37]" size={48} />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0 max-w-4xl mx-auto">
          
          <header className="mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Tutor Feedback</h1>
            <p className="text-gray-500 font-sans italic mt-1">"Your observations help us maintain the aging quality of our academic vintages."</p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            
            <div className="lg:col-span-3 space-y-6">
              <form onSubmit={handleSubmit} className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-sm border border-red-50 relative overflow-hidden">
                <div className="relative z-10 space-y-8">
                  
                  <div className="font-sans">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Select Vintage to Rate</label>
                    <div className="space-y-3">
                      {courses.length > 0 ? (
                        courses.map((course) => (
                          <button
                            key={course.id}
                            type="button"
                            onClick={() => setSelectedCourse(course)}
                            className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                              selectedCourse?.id === course.id 
                              ? 'border-[#722F37] bg-red-50/50 shadow-sm' 
                              : 'border-gray-100 bg-gray-50 hover:bg-white'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <BookOpen size={18} className={selectedCourse?.id === course.id ? 'text-[#722F37]' : 'text-gray-400'} />
                              <div className="text-left">
                                {/* 🍷 Maps to course_title and tutor_name from your database */}
                                <p className={`text-sm font-bold ${selectedCourse?.id === course.id ? 'text-[#722F37]' : 'text-gray-900'}`}>
                                  {course.course_title || course.title}
                                </p>
                                <p className="text-[10px] text-gray-400 font-bold italic">
                                  {course.tutor_name || course.tutor}
                                </p>
                              </div>
                            </div>
                            {selectedCourse?.id === course.id && <CheckCircle size={16} className="text-[#722F37]" />}
                          </button>
                        ))
                      ) : (
                        <div className="p-8 text-center border-2 border-dashed border-gray-100 rounded-2xl">
                          <p className="text-gray-400 italic text-sm">No active vintages found in your vault to rate.</p>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="font-sans text-center md:text-left">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Quality Rating</label>
                    <div className="flex items-center justify-center md:justify-start gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className="transition-transform hover:scale-125 focus:outline-none"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHover(star)}
                          onMouseLeave={() => setHover(0)}
                        >
                          <Star 
                            size={36} 
                            fill={(hover || rating) >= star ? '#f59e0b' : 'none'} 
                            className={(hover || rating) >= star ? 'text-amber-500' : 'text-gray-200'} 
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="font-sans">
                    <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Academic Testimonial</label>
                    <textarea 
                      rows={5}
                      value={comment}
                      onChange={(e) => setComment(e.target.value)}
                      placeholder="Share your experience with the tutor's pedagogy and course materials..."
                      className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-[#722F37] italic text-gray-600"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full bg-[#722F37] text-white py-4 rounded-full font-bold font-sans uppercase tracking-widest text-sm shadow-xl hover:bg-[#4A0E0E] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                  >
                    <Send size={18} className="text-amber-400" />
                    Submit Review
                  </button>
                </div>
                <Quote className="absolute -right-10 -bottom-10 w-48 h-48 text-red-50/50 -rotate-12 pointer-events-none" />
              </form>
            </div>

            <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#4A0E0E] rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <ThumbsUp size={20} className="text-amber-400" /> Merit Ethics
                  </h3>
                  <ul className="space-y-4 font-sans text-xs text-amber-100/70 leading-relaxed list-disc pl-4">
                    <li>Be objective regarding the pedagogical clarity.</li>
                    <li>Critique the course materials based on depth and preservation.</li>
                    <li>Professionalism ensures the registry remains high-end.</li>
                  </ul>
                </div>
                <MessageSquare className="absolute -right-8 -bottom-8 w-40 h-40 text-white/5 -rotate-12" />
              </div>

              <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-red-50">
                <h4 className="font-black text-[#4A0E0E] mb-4 uppercase text-[10px] tracking-[0.3em]">Institutional Verification</h4>
                <div className="space-y-4 font-sans italic text-sm text-gray-400">
                  <p>All reviews are digitally signed by verified scholars.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {showSuccess && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right font-sans">
          <div className="bg-[#4A0E0E] text-white flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border border-amber-400/30">
            <CheckCircle className="w-5 h-5 text-amber-400" />
            <span className="font-bold text-sm">Feedback decanted successfully into the vault.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentFeedback;