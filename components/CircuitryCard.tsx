
import React from 'react';
import PlexusShape from './PlexusShape';

interface CircuitryCardProps {
  children: React.ReactNode;
  title?: string;
  icon?: React.ReactNode;
  className?: string;
  variant?: 'white' | 'glass';
}

const CircuitryCard: React.FC<CircuitryCardProps> = ({ children, title, icon, className = "", variant = 'white' }) => {
  const chamferSize = "24px";
  const clipPathValue = `polygon(${chamferSize} 0, 100% 0, 100% calc(100% - ${chamferSize}), calc(100% - ${chamferSize}) 100%, 0 100%, 0 ${chamferSize})`;

  return (
    <div className={`relative flex flex-col print:block group isolate ${className}`}>
      {/* 1. Background Layers - Hidden in Print to prevent layout breakage */}
      <div
        className={`absolute inset-0 ${variant === 'glass' ? 'bg-black/5' : 'bg-white'} transition-colors duration-300 shadow-sm border border-gray-100 print:hidden`}
        style={{ clipPath: clipPathValue }}
      />
      
      {variant === 'white' && (
        <div className="absolute inset-[1px] bg-white z-0 overflow-hidden print:hidden" style={{ clipPath: clipPathValue }}>
          <PlexusShape 
            backgroundColor="#FFFFFF" 
            dotColor="#ec028b" 
            lineColor="236, 2, 139" 
            density={25}
          />
        </div>
      )}

      {/* Print Fallback Border - Simple box for reliable paging */}
      <div className="hidden print:block absolute inset-0 border-2 border-gray-100 rounded-sm bg-white -z-10" />

      {/* 2. Border Construction - Hidden in Print */}
      <div className="absolute left-0 top-6 bottom-0 w-[1px] bg-gray-200 z-10 print:hidden" />
      
      <svg className="absolute top-0 left-0 w-6 h-6 z-10 overflow-visible pointer-events-none print:hidden">
        <line x1="0" y1="24" x2="24" y2="0" stroke="#e5e7eb" strokeWidth="1" strokeLinecap="square" />
      </svg>
      <svg className="absolute top-0 left-0 w-6 h-6 z-20 overflow-visible pointer-events-none print:hidden">
        <line x1="8" y1="16" x2="16" y2="8" stroke="#ec028b" strokeWidth="2" strokeLinecap="square" className="drop-shadow-[0_0_3px_rgba(236,2,139,0.8)]" />
      </svg>

      <div className="absolute right-0 top-0 bottom-6 w-[1px] bg-gray-200 z-10 print:hidden" />
      <div className="absolute left-6 right-0 top-0 h-[1px] bg-gray-200 z-10 print:hidden" />
      <div className="absolute left-0 right-6 bottom-0 h-[1px] bg-gray-200 z-10 print:hidden" />

      <svg className="absolute bottom-0 right-0 w-6 h-6 z-10 overflow-visible pointer-events-none print:hidden">
        <line x1="0" y1="24" x2="24" y2="0" stroke="#e5e7eb" strokeWidth="1" strokeLinecap="square" />
      </svg>
      <svg className="absolute bottom-0 right-0 w-6 h-6 z-20 overflow-visible pointer-events-none print:hidden">
        <line x1="8" y1="16" x2="16" y2="8" stroke="#ec028b" strokeWidth="2" strokeLinecap="square" className="drop-shadow-[0_0_3px_rgba(236,2,139,0.8)]" />
      </svg>

      {/* 3. Card Content */}
      <div className="relative z-20 p-6 flex flex-col h-full print:h-auto print:block print:p-4 print:border-none">
        {title && (
          <div 
            className="flex items-center gap-3 mb-6 border-b border-gray-100 pb-4 print:mb-2 print:pb-2 print:border-gray-200"
            style={{ breakAfter: 'avoid', pageBreakAfter: 'avoid' }}
          >
            {icon && (
              <div className="text-rhive-pink p-2 bg-rhive-pink/5 rounded-sm border border-rhive-pink/10 print:border-0 print:p-0">
                {icon}
              </div>
            )}
            <h3 className="text-xl font-bold text-gray-900 tracking-tight font-ui uppercase">{title}</h3>
          </div>
        )}
        <div className="flex-grow print:block">
          {children}
        </div>
      </div>
    </div>
  );
};

export default CircuitryCard;
