import React from 'react';

const Logo = ({ size = 'md', hideText = false }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-xl',
    lg: 'text-3xl',
  };

  const subtextSizes = {
    sm: 'text-[8px]',
    md: 'text-[10px]',
    lg: 'text-xs',
  };

  return (
    <div className="flex items-center gap-3">
      {/* EduWine Stamp Icon */}
      <div className={`${sizeClasses[size]} relative flex items-center justify-center shrink-0`}>
        <svg
          viewBox="0 0 100 100"
          className="w-full h-full drop-shadow-md"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Outer Decorative Gear/Wax Seal edge */}
          <circle cx="50" cy="50" r="48" fill="#4A0E0E" />
          <path 
            d="M50 5 L55 15 L65 10 L68 20 L78 18 L78 28 L88 30 L85 40 L93 45 L88 55 L93 65 L83 68 L85 78 L75 78 L70 88 L60 85 L55 93 L45 88 L35 93 L30 83 L20 85 L22 75 L12 70 L17 60 L7 55 L12 45 L7 35 L17 32 L15 22 L25 25 L30 15 L40 18 Z" 
            fill="#722F37" 
          />
          
          {/* Inner Golden Border */}
          <circle cx="50" cy="50" r="38" fill="#FBBF24" opacity="0.1" stroke="#FBBF24" strokeWidth="2" />
          
          {/* Center Background */}
          <circle cx="50" cy="50" r="32" fill="#722F37" />

          {/* E Letter - Serif Typography */}
          <text
            x="50"
            y="65"
            textAnchor="middle"
            fontSize="45"
            fontWeight="900"
            fill="#FBBF24"
            fontFamily="Georgia, serif"
            style={{ filter: 'drop-shadow(0px 2px 2px rgba(0,0,0,0.3))' }}
          >
            E
          </text>

          {/* Subtle Shine Overlay */}
          <path d="M30 30 Q50 10 70 30" fill="none" stroke="white" strokeWidth="1" opacity="0.2" />
        </svg>
      </div>

      {/* Brand Text Section */}
      {!hideText && (
        <div className="flex flex-col leading-tight select-none">
          <div className="flex items-baseline">
            <span className={`${textSizes[size]} font-serif font-black text-[#4A0E0E] tracking-tighter`}>
              Edu
            </span>
            <span className={`${textSizes[size]} font-serif font-black text-[#722F37] tracking-tighter`}>
              Wine
            </span>
          </div>
          <div className="flex items-center gap-1 overflow-hidden whitespace-nowrap">
            <div className="h-[1px] bg-amber-400 flex-grow opacity-50" />
            <span className={`${subtextSizes[size]} font-sans font-black text-gray-400 uppercase tracking-[0.3em]`}>
              Est. 2026
            </span>
            <div className="h-[1px] bg-amber-400 flex-grow opacity-50" />
          </div>
        </div>
      )}
    </div>
  );
};

export default Logo;