import { useState } from 'react';
import {
  Upload,
  Download,
  Eye,
  Edit2,
  FileText,
  Briefcase,
  GraduationCap,
  Award,
  Plus,
  Trash2,
  CheckCircle,
  BookOpen,
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';
import Modal from '../../components/common/Modal';

const Resume = () => {
  const [resumeFile, setResumeFile] = useState({
    name: 'Professor_Doe_Curriculum_Vitae.pdf',
    size: '312 KB',
    uploadedDate: '2026-01-10',
  });

  const [profileCompletion] = useState(85);

  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showExperienceModal, setShowExperienceModal] = useState(false);
  const [showEducationModal, setShowEducationModal] = useState(false);
  const [showSummaryModal, setShowSummaryModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showViewModal, setShowViewModal] = useState(false);

  const [successMessage, setSuccessMessage] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);

  const [summary, setSummary] = useState(
    'Distinguished educator with 10+ years of experience in higher education and curriculum development. Specialized in Advanced Mathematics and Physics with a proven track record of mentoring students for national competitive exams and fermenting a culture of curiosity.'
  );

  const [experiences, setExperiences] = useState([
    {
      id: 1,
      title: 'Senior Mathematics Lecturer',
      company: 'Heritage International School',
      location: 'Hyderabad, TS',
      startDate: '2020',
      endDate: 'Present',
      description:
        'Led the Department of Mathematics, implemented innovative pedagogical techniques for Grade 12 Calculus, and achieved a 98% distinction rate in board examinations.',
    },
  ]);

  const [educations, setEducations] = useState([
    {
      id: 1,
      degree: 'Master of Science in Mathematics (M.Sc)',
      institution: 'Indian Institute of Technology (IIT)',
      location: 'Delhi, India',
      startYear: '2016',
      endYear: '2018',
    },
  ]);

  const [experienceForm, setExperienceForm] = useState({
    title: '',
    company: '',
    location: '',
    startDate: '',
    endDate: '',
    description: '',
  });

  const [educationForm, setEducationForm] = useState({
    degree: '',
    institution: '',
    location: '',
    startYear: '',
    endYear: '',
  });

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setShowSuccessModal(true);
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) setSelectedFile(file);
  };

  const handleUploadResume = () => {
    if (!selectedFile) return;
    setResumeFile({
      name: selectedFile.name,
      size: `${(selectedFile.size / 1024).toFixed(0)} KB`,
      uploadedDate: new Date().toISOString().split('T')[0],
    });
    setShowUploadModal(false);
    setSelectedFile(null);
    showSuccess('Academic CV uploaded successfully!');
  };

  const handleSaveSummary = () => {
    setShowSummaryModal(false);
    showSuccess('Professional summary updated!');
  };

  const handleAddExperience = () => {
    const newExperience = { id: experiences.length + 1, ...experienceForm };
    setExperiences([...experiences, newExperience]);
    setExperienceForm({ title: '', company: '', location: '', startDate: '', endDate: '', description: '' });
    setShowExperienceModal(false);
    showSuccess('Academic experience added!');
  };

  const handleDeleteExperience = (id) => {
    setExperiences(experiences.filter((exp) => exp.id !== id));
    showSuccess('Experience removed!');
  };

  const handleAddEducation = () => {
    const newEducation = { id: educations.length + 1, ...educationForm };
    setEducations([...educations, newEducation]);
    setEducationForm({ degree: '', institution: '', location: '', startYear: '', endYear: '' });
    setShowEducationModal(false);
    showSuccess('Educational merit added!');
  };

  const handleDeleteEducation = (id) => {
    setEducations(educations.filter((edu) => edu.id !== id));
    showSuccess('Educational record removed!');
  };

  const handleDownloadResume = () => showSuccess(`Downloading ${resumeFile.name}...`);
  const handleViewResume = () => setShowViewModal(true);

  return (
    <div className="min-h-screen bg-gray-50 font-serif">
      <Sidebar />

      <div className="w-full md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#4A0E0E]">My Academic Merits</h1>
            <p className="text-sm md:text-base text-gray-600 mt-2 font-sans italic">
              "Curating your legacy. Refine your resume to attract top-tier institutions."
            </p>
          </div>

          {/* Profile Maturity Bar */}
          <div className="bg-gradient-to-r from-[#722F37] to-[#4A0E0E] rounded-2xl p-6 mb-8 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-white text-xl font-bold mb-1">Profile Maturity</h3>
                <p className="text-amber-100/80 text-sm font-sans">
                  Complete your vintage profile for maximum visibility to employers.
                </p>
              </div>
              <div className="text-4xl font-bold text-amber-400">
                {profileCompletion}%
              </div>
            </div>
            <div className="w-full bg-black/20 rounded-full h-3">
              <div
                className="bg-amber-400 h-3 rounded-full transition-all duration-700"
                style={{ width: `${profileCompletion}%` }}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 font-sans">
            <div className="lg:col-span-2 space-y-8">
              
              {/* CV Document Section */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-50">
                <h2 className="text-xl font-bold text-[#4A0E0E] mb-6 font-serif">
                  Curriculum Vitae (CV)
                </h2>

                {resumeFile ? (
                  <div className="border-2 border-dashed border-red-100 rounded-xl p-6 bg-red-50/20">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-14 h-14 bg-red-100 rounded-xl flex items-center justify-center">
                          <FileText className="w-7 h-7 text-[#722F37]" />
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900">{resumeFile.name}</h3>
                          <p className="text-xs text-gray-500">
                            {resumeFile.size} • Uploaded {resumeFile.uploadedDate}
                          </p>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <button onClick={handleViewResume} className="p-2 text-[#722F37] hover:bg-red-50 rounded-lg transition-colors">
                          <Eye className="w-6 h-6" />
                        </button>
                        <button onClick={handleDownloadResume} className="p-2 text-[#722F37] hover:bg-red-50 rounded-lg transition-colors">
                          <Download className="w-6 h-6" />
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => setShowUploadModal(true)}
                      className="w-full py-3 text-[#722F37] bg-white border-2 border-[#722F37] rounded-xl font-bold flex items-center justify-center space-x-2 hover:bg-[#722F37] hover:text-white transition-all"
                    >
                      <Upload className="w-5 h-5" />
                      <span>Replace Document</span>
                    </button>
                  </div>
                ) : (
                  <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-bold text-gray-900 mb-2">Upload Academic CV</h3>
                    <p className="text-sm text-gray-500 mb-6 font-sans">PDF or DOCX (Max 5MB)</p>
                    <button
                      onClick={() => setShowUploadModal(true)}
                      className="bg-[#722F37] text-white px-8 py-3 rounded-full font-bold hover:bg-[#4A0E0E] transition-all shadow-md"
                    >
                      Choose File
                    </button>
                  </div>
                )}
              </div>

              {/* Summary */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-50">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold text-[#4A0E0E] font-serif">Academic Summary</h2>
                  <button onClick={() => setShowSummaryModal(true)} className="text-[#722F37] hover:bg-red-50 p-2 rounded-lg transition-colors">
                    <Edit2 className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-gray-700 leading-relaxed italic">"{summary}"</p>
              </div>

              {/* Work Experience */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-50">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-[#4A0E0E] font-serif">Teaching Experience</h2>
                  <button onClick={() => setShowExperienceModal(true)} className="text-[#722F37] font-bold flex items-center space-x-2 text-sm">
                    <Plus className="w-4 h-4" />
                    <span>Add Experience</span>
                  </button>
                </div>

                <div className="space-y-8">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="relative pl-6 border-l-2 border-amber-400">
                      <div className="absolute -left-[9px] top-0 w-4 h-4 bg-amber-400 rounded-full border-2 border-white shadow-sm" />
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-gray-900 text-lg">{exp.title}</h3>
                          <div className="flex items-center gap-2 text-[#722F37] font-medium text-sm">
                             <BookOpen size={14} /> {exp.company}
                          </div>
                        </div>
                        <button onClick={() => handleDeleteExperience(exp.id)} className="text-red-400 hover:text-red-600 transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mb-3">
                        {exp.startDate} - {exp.endDate} • {exp.location}
                      </p>
                      <p className="text-gray-600 text-sm leading-relaxed">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Education */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-red-50">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold text-[#4A0E0E] font-serif">Education & Merits</h2>
                  <button onClick={() => setShowEducationModal(true)} className="text-[#722F37] font-bold flex items-center space-x-2 text-sm">
                    <Plus className="w-4 h-4" />
                    <span>Add Education</span>
                  </button>
                </div>

                <div className="space-y-6">
                  {educations.map((edu) => (
                    <div key={edu.id} className="flex items-start gap-4 p-4 rounded-xl border border-gray-100 hover:bg-gray-50 transition-colors">
                      <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0 text-amber-600">
                        <GraduationCap size={24} />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                           <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                           <button onClick={() => handleDeleteEducation(edu.id)} className="text-red-400 hover:text-red-600">
                            <Trash2 size={18} />
                           </button>
                        </div>
                        <p className="text-gray-600 text-sm">{edu.institution}</p>
                        <p className="text-xs text-gray-400 mt-1">{edu.startYear} - {edu.endYear} • {edu.location}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Actions Sidebar */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-red-50 border-t-4 border-t-[#722F37]">
                <h2 className="text-lg font-bold text-[#4A0E0E] mb-6 font-serif uppercase tracking-wider text-center">Refinement</h2>
                <div className="space-y-3">
                  {[
                    { onClick: () => setShowExperienceModal(true), icon: Briefcase, label: "Add Experience", color: "bg-red-50 text-[#722F37]" },
                    { onClick: () => setShowEducationModal(true), icon: GraduationCap, label: "Add Education", color: "bg-amber-50 text-amber-600" },
                    { onClick: () => setShowSummaryModal(true), icon: Award, label: "Edit Summary", color: "bg-purple-50 text-purple-600" }
                  ].map((action, i) => (
                    <button
                      key={i}
                      onClick={action.onClick}
                      className="w-full flex items-center space-x-4 p-4 rounded-xl hover:bg-gray-50 transition-all border border-transparent hover:border-gray-100"
                    >
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${action.color}`}>
                        <action.icon size={20} />
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-gray-900 text-sm">{action.label}</div>
                        <div className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Update now</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Modals - Simplified for brevity but keeping EduWine Style */}
          {showUploadModal && (
            <Modal isOpen={showUploadModal} onClose={() => setShowUploadModal(false)} title="Upload Academic Document">
               <div className="p-4 space-y-4">
                  <div className="border-2 border-dashed border-red-100 rounded-2xl p-8 text-center bg-red-50/20">
                     <Upload className="mx-auto mb-4 text-[#722F37]" />
                     <input type="file" onChange={handleFileChange} className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-red-50 file:text-[#722F37] hover:file:bg-red-100" />
                  </div>
                  <button onClick={handleUploadResume} disabled={!selectedFile} className="w-full bg-[#722F37] text-white py-3 rounded-xl font-bold disabled:opacity-30">Confirm Upload</button>
               </div>
            </Modal>
          )}

          {/* Success Modal */}
          {showSuccessModal && (
            <Modal isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)} title="Masterpiece Saved">
              <div className="text-center py-6">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <p className="text-lg font-bold text-gray-900 font-serif">{successMessage}</p>
                <button onClick={() => setShowSuccessModal(false)} className="mt-6 px-10 py-2 bg-[#722F37] text-white rounded-full font-bold">Excellent</button>
              </div>
            </Modal>
          )}

          {/* Resume View Modal */}
          {showViewModal && (
            <Modal isOpen={showViewModal} onClose={() => setShowViewModal(false)} title="Document Preview">
              <div className="p-6 text-center">
                <FileText size={48} className="mx-auto text-[#722F37] mb-4" />
                <h3 className="font-bold text-xl">{resumeFile.name}</h3>
                <div className="mt-6 p-12 bg-gray-50 border rounded-xl italic text-gray-400">Previewing academic records...</div>
                <div className="flex justify-center gap-4 mt-8">
                  <button onClick={() => setShowViewModal(false)} className="px-6 py-2 border rounded-full font-bold">Close</button>
                  <button onClick={handleDownloadResume} className="px-6 py-2 bg-[#722F37] text-white rounded-full font-bold flex items-center gap-2"><Download size={16}/> Download</button>
                </div>
              </div>
            </Modal>
          )}
          
          {/* Reuse standard Modal patterns for Education/Experience forms as per previous Profile.jsx refactors */}
        </div>
      </div>
    </div>
  );
};

export default Resume;