import React from 'react';
import { X } from 'lucide-react';

export default function Modal({ title, children, onClose, footer }) {
  // Close on backdrop click logic
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#4A0E0E]/40 backdrop-blur-sm p-4 animate-in fade-in duration-300"
      onClick={handleBackdropClick}
    >
      <div className="relative bg-white rounded-[2.5rem] shadow-2xl w-full max-w-2xl mx-auto my-8 max-h-[90vh] flex flex-col overflow-hidden border border-red-50 animate-in zoom-in-95 duration-300">
        
        {/* Header - The Registry Seal */}
        <div className="bg-white border-b border-gray-100 px-8 py-6 flex items-center justify-between z-10">
          <div className="flex items-center gap-3">
            <div className="w-1.5 h-8 bg-[#722F37] rounded-full"></div>
            <h3 className="text-2xl font-bold text-[#4A0E0E] font-serif tracking-tight">
              {title}
            </h3>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 rounded-xl bg-gray-50 text-gray-400 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
            aria-label="Close Modal"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content Area */}
        <div className="px-8 py-6 overflow-y-auto font-sans text-gray-600 custom-scrollbar">
          {children}
        </div>

        {/* Footer - Formal Actions */}
        {footer && (
          <div className="bg-gray-50/50 border-t border-gray-100 px-8 py-5 flex justify-end gap-3 rounded-b-[2.5rem]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}