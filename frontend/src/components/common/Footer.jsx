import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Linkedin, 
  Instagram, 
  ShieldCheck,
  Globe,
  Award
} from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#4A0E0E] text-amber-50/80 py-16 font-serif border-t border-white/5 relative overflow-hidden">
      {/* Subtle Background Watermark */}
      <Award className="absolute -right-20 -bottom-20 w-96 h-96 text-white opacity-[0.02] -rotate-12 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & Narrative */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-12 h-12 bg-amber-400 rounded-xl flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <span className="text-[#4A0E0E] font-bold text-2xl">E</span>
              </div>
              <span className="text-3xl font-bold text-white tracking-tighter">EduWine</span>
            </Link>
            <p className="text-sm font-sans italic leading-relaxed opacity-70">
              "Education, like fine wine, gets better with age. We curate the global cellar of distinguished educators and prestigious institutions."
            </p>
            <div className="flex items-center gap-3">
               <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest text-amber-400">
                  <ShieldCheck size={12} /> Registry Secured
               </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em] font-sans">The Archives</h3>
            <ul className="space-y-4 text-sm font-sans">
              <li><Link to="/" className="hover:text-amber-400 transition-colors flex items-center gap-2">Home</Link></li>
              <li><Link to="/jobs" className="hover:text-amber-400 transition-colors flex items-center gap-2">Browse the Cellar</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition-colors flex items-center gap-2">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition-colors flex items-center gap-2">Concierge</Link></li>
            </ul>
          </div>

          {/* Registry Sectors */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em] font-sans">Registry Sectors</h3>
            <ul className="space-y-4 text-sm font-sans">
              <li><a href="#" className="hover:text-amber-400 transition-colors">School Master Registry</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">University Professorships</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Online Academic Curators</a></li>
              <li><a href="#" className="hover:text-amber-400 transition-colors">Institutional Management</a></li>
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-[0.2em] font-sans">Reach the Cellar</h3>
            <ul className="space-y-4 text-sm font-sans">
              <li className="flex items-center gap-3"><Mail size={16} className="text-amber-400" /> concierge@eduwine.com</li>
              <li className="flex items-center gap-3"><Phone size={16} className="text-amber-400" /> +91 1800-ED-WINE</li>
              <li className="pt-4 flex space-x-5">
                <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-amber-400 hover:text-[#4A0E0E] transition-all"><Facebook size={18} /></a>
                <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-amber-400 hover:text-[#4A0E0E] transition-all"><Twitter size={18} /></a>
                <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-amber-400 hover:text-[#4A0E0E] transition-all"><Linkedin size={18} /></a>
                <a href="#" className="p-2 bg-white/5 rounded-lg hover:bg-amber-400 hover:text-[#4A0E0E] transition-all"><Instagram size={18} /></a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & Legal */}
        <div className="border-t border-white/10 pt-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 font-sans">
              &copy; 2026 EduWine • Fine Academic Preservation. All rights reserved.
            </p>
            <div className="flex space-x-8 text-[10px] font-black uppercase tracking-widest font-sans text-white/40">
              <Link to="/privacy" className="hover:text-amber-400 transition-colors">Privacy Shield</Link>
              <Link to="/terms" className="hover:text-amber-400 transition-colors">Registry Terms</Link>
              <Link to="/cookies" className="hover:text-amber-400 transition-colors">Cookie Policy</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;