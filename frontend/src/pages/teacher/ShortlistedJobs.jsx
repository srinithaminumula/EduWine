import { useState } from 'react';
import { Heart, MapPin, Briefcase, Clock, Trash2, CheckCircle, GraduationCap, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Sidebar from '../../components/common/Sidebar';
import Modal from '../../components/common/Modal';

const ShortlistedJobs = () => {
  const [savedJobs, setSavedJobs] = useState([
    {
      id: 1,
      title: 'Senior Mathematics Lecturer',
      company: 'Heritage International School',
      location: 'Hyderabad, TS',
      type: 'Full-time',
      salary: 'Rs. 60,000 - Rs. 85,000',
      posted: '2 days ago',
      saved: true,
    },
    {
      id: 2,
      title: 'Physics Professor',
      company: 'St. Xavier’s College',
      location: 'Mumbai, MH',
      type: 'Full-time',
      salary: 'Rs. 95,000 - Rs. 1,20,000',
      posted: '1 week ago',
      saved: true,
    },
    {
      id: 3,
      title: 'Online STEM Tutor',
      company: 'EduWine Premium',
      location: 'Remote',
      type: 'Part-time',
      salary: 'Rs. 40,000 - Rs. 60,000',
      posted: '3 days ago',
      saved: true,
    },
  ]);

  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicationData, setApplicationData] = useState({
    coverLetter: '',
    expectedSalary: '',
    availability: '',
  });

  const handleRemoveClick = (job) => {
    setSelectedJob(job);
    setShowRemoveModal(true);
  };

  const handleConfirmRemove = () => {
    setSavedJobs(savedJobs.filter((job) => job.id !== selectedJob.id));
    setShowRemoveModal(false);
    setSelectedJob(null);
  };

  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setShowApplyModal(true);
  };

  const handleSubmitApplication = () => {
    setSuccessMessage(`Application dispatched for ${selectedJob.title}!`);
    setShowSuccessModal(true);
    setShowApplyModal(false);
    setApplicationData({ coverLetter: '', expectedSalary: '', availability: '' });
    setSelectedJob(null);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gray-50 font-serif">
      <Sidebar />

      <div className="flex-1 md:ml-64 p-4 sm:p-8">
        {/* Header */}
        <div className="mb-8 text-center md:text-left pt-14 md:pt-0">
          <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Shortlisted Roles</h1>
          <p className="text-gray-600 mt-2 font-sans italic">
            "Roles curated for your vintage profile."
          </p>
          <div className="mt-2 inline-block px-4 py-1 bg-red-50 border border-red-100 rounded-full">
            <span className="text-[#722F37] font-bold text-sm font-sans">{savedJobs.length} Positions in Cellar</span>
          </div>
        </div>

        {savedJobs.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center shadow-xl border border-red-50">
            <Heart className="w-16 h-16 text-red-100 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Cellar is Empty</h2>
            <p className="text-gray-600 mb-8 font-sans">Start bookmarking premium teaching roles to see them here.</p>
            <Link
              to="/jobs"
              className="inline-block bg-[#722F37] text-white px-8 py-3 rounded-full font-bold hover:bg-[#4A0E0E] transition shadow-lg"
            >
              Browse Roles
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {savedJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl border border-gray-100 transition-all duration-300 group relative overflow-hidden"
              >
                {/* Decorative Accent */}
                <div className="absolute top-0 left-0 w-1.5 h-full bg-[#722F37] opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="flex flex-col lg:flex-row justify-between gap-6">
                  <div className="flex-1 flex gap-5">
                    <div className="w-14 h-14 bg-red-50 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                      <GraduationCap className="text-[#722F37]" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1 group-hover:text-[#722F37] transition-colors">
                        {job.title}
                      </h3>
                      <div className="flex items-center gap-2 text-gray-500 font-sans font-medium mb-3">
                        <Building2 size={16} /> {job.company}
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 font-sans">
                        <div className="flex items-center gap-1">
                          <MapPin size={14} className="text-[#722F37]" /> {job.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase size={14} className="text-[#722F37]" /> {job.type}
                        </div>
                        <div className="font-bold text-[#722F37]">{job.salary}</div>
                        <div className="flex items-center gap-1 text-gray-400">
                          <Clock size={14} /> {job.posted}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 lg:self-center font-sans">
                    <button
                      onClick={() => handleApplyClick(job)}
                      className="bg-[#722F37] text-white px-6 py-2 rounded-full font-bold hover:bg-[#4A0E0E] transition shadow-md"
                    >
                      Apply Now
                    </button>

                    <Link
                      to={`/teacher/job/${job.id}`}
                      className="border-2 border-[#722F37] text-[#722F37] px-6 py-2 rounded-full font-bold hover:bg-red-50 transition"
                    >
                      Details
                    </Link>

                    <button
                      onClick={() => handleRemoveClick(job)}
                      className="flex items-center gap-1 text-red-400 hover:text-red-600 font-bold px-3 py-2 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span className="text-xs uppercase tracking-widest">Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Remove Modal */}
        {showRemoveModal && selectedJob && (
          <Modal isOpen={showRemoveModal} onClose={() => setShowRemoveModal(false)} title="Remove Selection">
            <div className="space-y-4 font-sans">
              <p className="text-gray-600">
                Are you sure you want to remove <span className="font-bold text-gray-900">{selectedJob.title}</span> from your shortlist?
              </p>
              <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
                <button
                  onClick={() => setShowRemoveModal(false)}
                  className="px-6 py-2 border-2 border-gray-200 text-gray-500 rounded-full font-bold hover:bg-gray-50"
                >
                  Discard
                </button>
                <button
                  onClick={handleConfirmRemove}
                  className="px-6 py-2 bg-red-600 text-white rounded-full font-bold hover:bg-red-700 shadow-md"
                >
                  Confirm Removal
                </button>
              </div>
            </div>
          </Modal>
        )}

        {/* Apply Modal */}
        {showApplyModal && selectedJob && (
          <Modal isOpen={showApplyModal} onClose={() => setShowApplyModal(false)} title={`Apply for ${selectedJob.title}`}>
            <div className="space-y-5 font-sans">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Cover Letter</label>
                <textarea 
                  rows="4"
                  placeholder="Explain your academic merits..." 
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none" 
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Expected Monthly Salary</label>
                  <input type="text" placeholder="e.g. 75,000" className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Availability Date</label>
                  <input type="date" className="w-full px-4 py-3 border border-gray-300 rounded-xl outline-none" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t">
                <button
                  onClick={() => setShowApplyModal(false)}
                  className="px-6 py-2 text-gray-400 font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitApplication}
                  className="px-10 py-3 bg-[#722F37] text-white rounded-full font-bold hover:bg-[#4A0E0E] shadow-lg"
                >
                  Dispatch Application
                </button>
              </div>
            </div>
          </Modal>
        )}

        {/* Success Modal */}
        {showSuccessModal && (
          <Modal isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)} title="Excellent Choice">
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4 border-2 border-green-100">
                <CheckCircle className="w-12 h-12 text-green-600" />
              </div>
              <p className="text-xl font-bold text-gray-900 font-serif mb-2">Submission Successful</p>
              <p className="text-gray-500 text-sm font-sans">{successMessage}</p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="mt-8 px-12 py-3 bg-[#722F37] text-white rounded-full font-bold hover:bg-[#4A0E0E] transition shadow-md"
              >
                Wonderful
              </button>
            </div>
          </Modal>
        )}
      </div>
    </div>
  );
};

export default ShortlistedJobs;