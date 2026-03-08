import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Users, 
  Target, 
  Heart, 
  GraduationCap, 
  BookOpen, 
  Award, 
  ShieldCheck, 
  History, 
  Globe 
} from 'lucide-react';
import Navbar from '../../components/common/Navbar';

const About = () => {
  return (
    <div className="min-h-screen bg-[#FDF2F2]/50 font-serif">
      <Navbar />

      {/* Hero Section - The Decanting of a Vision */}
      <section className="relative py-24 md:py-32 px-4 bg-[#4A0E0E] overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&q=80&w=2000" 
            alt="Library background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 backdrop-blur-md border border-amber-400/30 px-4 py-2 rounded-full mb-8">
             <ShieldCheck size={14} className="text-amber-400" />
             <span className="text-amber-100 text-[10px] font-black uppercase tracking-[0.2em] font-sans">Institutional Legacy</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            The Essence of <span className="text-amber-400">EduWine</span>
          </h1>
          <p className="text-xl md:text-2xl text-amber-100/80 italic leading-relaxed max-w-3xl mx-auto">
            "Knowledge, like a fine vintage, requires the right environment to reach its full potential. We curate the pedagogical excellence of the ages."
          </p>
        </div>
        <BookOpen className="absolute -right-20 -bottom-20 w-96 h-96 text-white opacity-[0.03] -rotate-12 pointer-events-none" />
      </section>

      {/* Mission Section - The Pillars of Quality */}
      <section className="py-20 md:py-32 px-4 relative z-20 -mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                title: 'Our Mission', 
                desc: 'To pair world-class educators with prestigious institutions, ensuring the decanting of pure knowledge to the next generation.', 
                icon: Target, 
                border: 'border-[#722F37]', 
                color: 'text-[#722F37]', 
                bg: 'bg-red-50' 
              },
              { 
                title: 'Our Vision', 
                desc: 'To serve as the global cellar of academic excellence where masters find their stage and scholars find their inspiration.', 
                icon: GraduationCap, 
                border: 'border-amber-400', 
                color: 'text-amber-600', 
                bg: 'bg-amber-50' 
              },
              { 
                title: 'Our Values', 
                desc: 'Meritocracy, integrity, and the timeless belief that a refined teacher is the most valuable asset in a maturing society.', 
                icon: Award, 
                border: 'border-[#722F37]', 
                color: 'text-[#722F37]', 
                bg: 'bg-red-50' 
              }
            ].map((pillar, i) => (
              <div key={i} className={`bg-white rounded-[2.5rem] p-10 shadow-2xl border-t-8 ${pillar.border} hover:transform hover:-translate-y-2 transition-all duration-500`}>
                <div className={`w-16 h-16 ${pillar.bg} rounded-2xl flex items-center justify-center mb-8 shadow-inner`}>
                  <pillar.icon className={`w-8 h-8 ${pillar.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-[#4A0E0E] mb-4">{pillar.title}</h3>
                <p className="text-gray-500 font-sans leading-relaxed italic">
                  "{pillar.desc}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section - Metrics of Maturation */}
      <section className="py-20 px-4 bg-white border-y border-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-[#722F37] font-black text-[10px] uppercase tracking-[0.4em] mb-2 font-sans">Registry Audit</p>
            <h2 className="text-3xl md:text-5xl font-bold text-[#4A0E0E]">A Legacy in the Making</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            {[
              { label: 'Expert Tutors', val: '5,000+', icon: Users },
              { label: 'Partner Schools', val: '1,200+', icon: Building2 },
              { label: 'Maturing Scholars', val: '25,000+', icon: GraduationCap },
              { label: 'Institutional Trust', val: '98%', icon: ShieldCheck },
            ].map((stat, i) => (
              <div key={i} className="text-center group">
                <div className="text-4xl md:text-6xl font-black text-[#722F37] mb-3 group-hover:scale-110 transition-transform duration-500">{stat.val}</div>
                <div className="text-[10px] md:text-xs text-gray-400 font-bold font-sans uppercase tracking-[0.2em]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section - The Fermentation of an Idea */}
      <section className="py-24 md:py-32 px-4 bg-[#FDF2F2]/30 relative overflow-hidden">
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="w-full md:w-1/2 relative">
               <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                  <img 
                    src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&q=80&w=1000" 
                    alt="Study room" 
                    className="w-full h-full object-cover"
                  />
               </div>
               <div className="absolute -bottom-8 -right-8 bg-amber-400 p-8 rounded-[2rem] shadow-xl hidden md:block">
                  <History size={40} className="text-[#4A0E0E]" />
               </div>
            </div>
            
            <div className="w-full md:w-1/2">
              <h2 className="text-4xl md:text-5xl font-bold text-[#4A0E0E] mb-8">Our Story</h2>
              <div className="space-y-6 font-sans text-gray-600 leading-relaxed text-lg italic">
                <p>
                  EduWine was born from a simple observation: the best teachers don't just instruct; they <span className="text-[#722F37] font-bold not-italic">ferment curiosity</span> and age wisdom. Much like a fine vintage, the impact of a master educator only becomes more profound over time.
                </p>
                <p>
                  We realized that traditional recruitment lacked the "human touch." EduWine was created to serve as a digital <span className="text-[#722F37] font-bold not-italic">Sommelier for Education</span>—carefully selecting and pairing the right masters with the right institutions.
                </p>
                <p>
                  Today, we are more than a portal. We are a community of curators. Whether it's a primary teacher in Hyderabad or a PhD teaching quantum physics online, we ensure every interaction is aged to perfection.
                </p>
              </div>
              <div className="mt-10 pt-10 border-t border-red-100 flex items-center gap-4">
                 <div className="w-12 h-12 bg-[#722F37] rounded-xl flex items-center justify-center text-amber-400 font-bold text-xl">E</div>
                 <div>
                    <p className="text-sm font-bold text-[#4A0E0E]">The Chancellor’s Seal</p>
                    <p className="text-xs text-gray-400 uppercase tracking-widest font-sans">EduWine Registry Board</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
        <Globe className="absolute -left-20 bottom-0 w-96 h-96 text-[#722F37] opacity-[0.02] pointer-events-none" />
      </section>

      {/* CTA Section - Enter the Registry */}
      <section className="py-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#4A0E0E] rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="relative z-10 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-8">Experience the Vintage</h2>
              <p className="text-xl text-amber-100/70 mb-12 font-sans italic">
                "Join the elite community of educators and institutions today. Your academic legacy starts here."
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6">
                <Link
                  to="/register"
                  className="bg-amber-400 text-[#4A0E0E] px-12 py-5 rounded-full font-bold hover:bg-amber-300 transition-all shadow-xl text-xs uppercase tracking-[0.2em] font-sans"
                >
                  Begin Enrollment
                </Link>
                <Link
                  to="/jobs"
                  className="bg-white/10 backdrop-blur-md border-2 border-white/20 text-white px-12 py-5 rounded-full font-bold hover:bg-white hover:text-[#722F37] transition-all text-xs uppercase tracking-[0.2em] font-sans"
                >
                  Browse the Cellar
                </Link>
              </div>
            </div>
            {/* Background Watermark */}
            <Award className="absolute -right-10 -top-10 w-64 h-64 text-white/5 -rotate-12" />
          </div>
        </div>
      </section>
    </div>
  );
};

const Building2 = ({ className, size }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/></svg>
);

export default About;