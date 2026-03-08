import { useState } from 'react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageSquare, 
  CheckCircle, 
  ShieldCheck, 
  HelpCircle,
  Globe,
  Clock
} from 'lucide-react';
import Navbar from '../../components/common/Navbar';
import Modal from '../../components/common/Modal';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowSuccessModal(true);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-[#FDF2F2]/50 font-serif">
      <Navbar />

      {/* Hero Section - The Decanting of Communication */}
      <section className="relative py-24 md:py-32 px-4 bg-[#4A0E0E] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img 
            src="https://images.unsplash.com/photo-1516387933999-ed331c51886e?auto=format&fit=crop&q=80&w=2000" 
            alt="Ink and parchment background" 
            className="w-full h-full object-cover"
           />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 backdrop-blur-md border border-amber-400/30 px-4 py-2 rounded-full mb-8">
             <Globe size={14} className="text-amber-400" />
             <span className="text-amber-100 text-[10px] font-black uppercase tracking-[0.2em] font-sans">Global Concierge</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Connect with <span className="text-amber-400">EduWine</span>
          </h1>
          <p className="text-xl md:text-2xl text-amber-100/80 italic leading-relaxed max-w-3xl mx-auto">
            "We value communication as much as a well-aged vintage. Allow our concierge to assist with your academic journey."
          </p>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-20 md:py-32 px-4 relative z-20 -mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* Contact Information - Institutional Pillars */}
            <div className="lg:col-span-1 space-y-8">
              {[
                {
                  icon: <Phone className="w-7 h-7 text-[#722F37]" />,
                  bg: "bg-red-50",
                  title: "Institutional Support",
                  lines: ["+91 1800-ED-WINE", "Mon-Sat, 8AM-8PM"],
                },
                {
                  icon: <Mail className="w-7 h-7 text-[#722F37]" />,
                  bg: "bg-red-50",
                  title: "Registry Inquiries",
                  lines: ["concierge@eduwine.com", "partners@eduwine.com"],
                },
                {
                  icon: <MapPin className="w-7 h-7 text-[#722F37]" />,
                  bg: "bg-red-50",
                  title: "Headquarters",
                  lines: ["42 Academic Row", "Hyderabad, Telangana 500081"],
                },
              ].map((item, index) => (
                <div key={index} className="bg-white rounded-[2rem] p-8 shadow-2xl border-l-8 border-[#722F37] hover:transform hover:-translate-x-2 transition-all duration-500">
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center shadow-inner`}>
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#4A0E0E] mb-2 font-serif">
                        {item.title}
                      </h3>
                      {item.lines.map((line, i) => (
                        <p key={i} className="text-sm font-sans text-gray-500 font-medium">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-[#4A0E0E] rounded-[2.5rem] p-8 text-white shadow-2xl relative overflow-hidden">
                 <div className="relative z-10">
                    <h3 className="text-lg font-bold flex items-center gap-2 mb-2">
                       <ShieldCheck className="text-amber-400" /> Data Privacy Shield
                    </h3>
                    <p className="text-xs text-amber-100/60 font-sans italic">Your inquiries are encrypted and aged securely within our institutional records.</p>
                 </div>
              </div>
            </div>

            {/* Contact Form - The Ledger Entry */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-[3rem] p-8 md:p-14 shadow-2xl border border-red-50 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
                   <MessageSquare size={200} className="text-[#722F37]" />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-10">
                    <div className="w-2 h-10 bg-[#722F37] rounded-full"></div>
                    <h2 className="text-3xl md:text-4xl font-bold text-[#4A0E0E]">
                      Send a Formal Note
                    </h2>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-8 font-sans">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Your Identity</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-medium"
                          placeholder="Scholar or Institution Name"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Registry Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-medium"
                          placeholder="you@eduwine.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Nature of Inquiry</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none text-sm font-medium"
                        placeholder="Enrollment / Recruitment / System Support"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 px-1">Pedagogical Statement</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="5"
                        className="w-full px-6 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-[#722F37] outline-none resize-none text-sm italic"
                        placeholder="How can we help refine your academic growth today?"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#722F37] hover:bg-[#4A0E0E] text-white font-black py-5 rounded-full transition-all duration-300 shadow-xl flex items-center justify-center space-x-3 text-xs uppercase tracking-[0.2em]"
                    >
                      <Send className="w-4 h-4 text-amber-400" />
                      <span>Deliver to Registry</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section - The Library Archive */}
      <section className="py-24 px-4 bg-white border-y border-red-50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#722F37] font-black text-[10px] uppercase tracking-[0.4em] mb-2 font-sans">Common Knowledge</p>
            <h2 className="text-3xl md:text-5xl font-bold text-[#4A0E0E]">
              The FAQ Archive
            </h2>
          </div>

          <div className="space-y-6 font-sans">
            {[
              {
                q: "How are teachers vetted on EduWine?",
                a: "Every educator enters a rigorous decanting process. We verify academic credentials, historical merits, and pedagogical excellence before any 'Vintage' certification is issued."
              },
              {
                q: "Dual Role Registry Access?",
                a: "A scholar can also be a curator. Our platform enables multiple registry roles, provided each profile undergoes separate credential aging."
              },
              {
                q: "Gateway Security Protocols?",
                a: "All financial capital for courses is aged in a secure vault. Funds are only decanted to curators upon successful session completion and scholar satisfaction."
              }
            ].map((faq, i) => (
              <div key={i} className="bg-[#FDF2F2]/40 rounded-[2rem] p-8 border border-red-100 shadow-sm hover:shadow-md transition-all group">
                <div className="flex items-center gap-3 mb-4">
                   <HelpCircle size={20} className="text-[#722F37]" />
                   <h3 className="text-lg font-bold text-[#4A0E0E] font-serif group-hover:text-[#722F37] transition-colors">
                     {faq.q}
                   </h3>
                </div>
                <p className="text-gray-600 leading-relaxed italic border-l-2 border-red-100 pl-4 ml-2">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Modal Adaptation */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#4A0E0E]/80 backdrop-blur-md">
           <div className="bg-white rounded-[3rem] p-12 max-w-sm w-full text-center shadow-2xl border border-red-50">
              <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-[#4A0E0E] mb-4 font-serif">Entry Recorded</h3>
              <p className="text-gray-500 text-sm font-sans italic mb-8">"Your scholarly inquiry has been decanted into our concierge registry. Expect a response soon."</p>
              <button 
                onClick={() => setShowSuccessModal(false)} 
                className="w-full bg-[#722F37] text-white py-3 rounded-full font-bold text-xs uppercase tracking-widest"
              >
                Excellent
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default Contact;