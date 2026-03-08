import React, { useState } from 'react';
import { 
  UploadCloud, 
  FileText, 
  Video, 
  Link as LinkIcon, 
  Trash2, 
  Eye, 
  Plus, 
  CheckCircle,
  X,
  BookOpen
} from 'lucide-react';
import Sidebar from '../../components/common/Sidebar';

const MaterialsUpload = () => {
  const [selectedCourse, setSelectedCourse] = useState('Advanced Physics Vintage');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Mock data for uploaded materials
  const [materials, setMaterials] = useState([
    { id: 1, title: 'Introduction to Quantum Mechanics', type: 'PDF', size: '2.4 MB', date: '2026-03-01' },
    { id: 2, title: 'Laws of Motion - Video Lecture', type: 'Video', size: 'Link', date: '2026-02-28' },
    { id: 3, title: 'Formula Reference Sheet', type: 'DOCX', size: '1.1 MB', date: '2026-02-25' },
  ]);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you wish to remove this material from the vault?")) {
      setMaterials(prev => prev.filter(m => m.id !== id));
    }
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    setShowUploadModal(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="flex min-h-screen bg-[#FDF2F2]/30 font-serif">
      <Sidebar />

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        <div className="pt-14 md:pt-0">
          
          {/* Header */}
          <header className="mb-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">Lecture Vault</h1>
              <p className="text-gray-500 font-sans italic mt-1">"Preserving and distributing high-end academic materials."</p>
            </div>
            <button 
              onClick={() => setShowUploadModal(true)}
              className="flex items-center justify-center gap-2 bg-[#722F37] text-white px-8 py-3 rounded-full font-bold font-sans text-sm hover:bg-[#4A0E0E] transition-all shadow-xl"
            >
              <UploadCloud size={18} className="text-amber-400" />
              Upload to Vault
            </button>
          </header>

          {/* Course Selection */}
          <div className="mb-8 font-sans max-w-sm">
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block">Current Selection</label>
            <select 
              className="w-full px-4 py-3 bg-white border border-red-50 rounded-2xl shadow-sm outline-none focus:ring-2 focus:ring-[#722F37] font-bold text-[#4A0E0E]"
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
            >
              <option>Advanced Physics Vintage</option>
              <option>Pure Mathematics Reserve</option>
              <option>Calculus 101</option>
            </select>
          </div>

          {/* Materials List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 font-sans">
            {materials.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl p-6 shadow-sm border border-red-50 hover:shadow-xl transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                   <button className="p-2 bg-gray-50 text-gray-400 hover:text-[#722F37] rounded-lg shadow-sm"><Eye size={16} /></button>
                   <button onClick={() => handleDelete(item.id)} className="p-2 bg-gray-50 text-gray-400 hover:text-red-600 rounded-lg shadow-sm"><Trash2 size={16} /></button>
                </div>

                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${
                  item.type === 'Video' ? 'bg-amber-50 text-amber-600' : 'bg-blue-50 text-blue-600'
                }`}>
                  {item.type === 'Video' ? <Video size={24} /> : <FileText size={24} />}
                </div>

                <h3 className="font-bold text-[#4A0E0E] text-lg mb-1 leading-tight">{item.title}</h3>
                <div className="flex items-center gap-3 text-xs text-gray-400 font-bold uppercase tracking-tighter">
                  <span>{item.type}</span>
                  <span>•</span>
                  <span>{item.size}</span>
                </div>

                <div className="mt-6 pt-4 border-t border-gray-50 flex items-center justify-between text-[10px] text-gray-400 font-bold uppercase">
                  <div className="flex items-center gap-1">
                    <CheckCircle size={12} className="text-green-500" /> Preservation Date
                  </div>
                  <span>{item.date}</span>
                </div>
              </div>
            ))}

            {/* Add New Placeholder */}
            <button 
              onClick={() => setShowUploadModal(true)}
              className="border-2 border-dashed border-red-100 rounded-3xl p-6 flex flex-col items-center justify-center text-gray-400 hover:bg-red-50 hover:border-red-200 transition-all gap-3"
            >
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#722F37]">
                <Plus size={24} />
              </div>
              <span className="font-bold text-sm">Add New Material</span>
            </button>
          </div>
        </div>
      </main>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-2xl font-bold text-[#4A0E0E]">Archive New Asset</h3>
                <button onClick={() => setShowUploadModal(false)} className="text-gray-400 hover:text-[#722F37]"><X size={24} /></button>
              </div>

              <form onSubmit={handleUploadSubmit} className="space-y-6 font-sans">
                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Asset Title</label>
                  <input type="text" required placeholder="e.g. Wave Particle Duality" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#722F37] outline-none" />
                </div>

                <div>
                  <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Asset Type</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['PDF', 'DOCX', 'Video'].map(type => (
                      <button key={type} type="button" className="py-2 border border-gray-200 rounded-xl text-sm font-bold text-gray-500 hover:bg-red-50 hover:text-[#722F37] hover:border-red-100 transition-all">
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="border-2 border-dashed border-red-100 rounded-2xl p-10 text-center hover:bg-red-50 transition-all cursor-pointer">
                  <UploadCloud size={32} className="mx-auto text-[#722F37] mb-2" />
                  <p className="text-sm font-bold text-gray-500">Drop your file or <span className="text-[#722F37] underline">Browse</span></p>
                  <p className="text-[10px] text-gray-400 mt-1 uppercase">PDF, DOCX, MP4 (MAX 50MB)</p>
                </div>

                <button type="submit" className="w-full bg-[#722F37] text-white py-4 rounded-full font-bold shadow-lg hover:bg-[#4A0E0E] transition-all">
                  Synchronize with Vault
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {showSuccess && (
        <div className="fixed top-6 right-6 z-50 animate-in slide-in-from-right">
          <div className="bg-[#4A0E0E] text-white flex items-center gap-4 px-8 py-4 rounded-2xl shadow-2xl border border-amber-400/30">
            <CheckCircle className="w-5 h-5 text-amber-400" />
            <span className="font-bold font-sans text-sm">Asset archived successfully in the vault.</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MaterialsUpload;