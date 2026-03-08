import React from 'react';
import Navbar from '../common/Navbar';
import { ShieldCheck, Globe } from 'lucide-react';

const Header = () => {
  return (
    <header className="relative w-full">
      {/* 🍷 Institutional Top Bar (The Chancellor's Notice) */}
      <div className="bg-[#4A0E0E] text-white py-2 px-4 hidden md:block border-b border-white/5">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] font-black uppercase tracking-[0.2em] font-sans">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-amber-400">
              <ShieldCheck size={12} /> Registry Secured
            </span>
            <span className="opacity-50">|</span>
            <span className="flex items-center gap-1.5 opacity-80 hover:opacity-100 transition-opacity cursor-default">
              <Globe size={12} /> Global Scholarship Access
            </span>
          </div>
          
          <div className="italic text-amber-100/60 lowercase tracking-normal font-serif">
            "Education, like fine wine, gets better with age."
          </div>
        </div>
      </div>

      {/* Main Navigation Component */}
      <Navbar />
      
      {/* Subtle bottom shadow/glow to separate header from page content */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-red-100/50 to-transparent shadow-sm" />
    </header>
  );
};

export default Header;