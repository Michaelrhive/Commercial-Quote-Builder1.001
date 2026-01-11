import React from 'react';

export const COLORS = {
  PINK: '#ec028b',
  BLACK: '#000000',
  WHITE: '#ffffff',
  BLUE: '#08137C',
  GOLD: '#e2ab49',
  GRAY: '#cccccc',
  DARK_GRAY: '#111827',
};

export const LOGOS = {
  BLACK: 'https://i.imgur.com/EyBDHoK.png', 
  WHITE: 'https://i.imgur.com/EyBDHoK.png',
  OC_LOGO: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Owens_Corning_logo.svg/512px-Owens_Corning_logo.svg.png',
  OC_CAT: 'https://i.imgur.com/f7jYy3U.png'
};

export const Icons = {
  Check: ({ className = "" }: { className?: string }) => (
    <svg className={`w-4 h-4 text-rhive-pink ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
    </svg>
  ),
  Plus: ({ className = "" }: { className?: string }) => (
    <svg className={`w-4 h-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
    </svg>
  ),
  Trash: ({ className = "" }: { className?: string }) => (
    <svg className={`w-4 h-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  ),
  Sparkles: ({ className = "" }: { className?: string }) => (
    <svg className={`w-4 h-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ),
  MagicWand: ({ className = "" }: { className?: string }) => (
    <svg className={`w-4 h-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  X: ({ className = "" }: { className?: string }) => (
    <svg className={`w-4 h-4 ${className}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
  HexagonQR: ({ className = "", size = 24, data = "https://www.rhiveconstruction.com/services" }: { className?: string; size?: number; data?: string }) => (
    <div 
      className={`relative flex items-center justify-center bg-white p-1 rounded-sm border-2 border-gray-900 overflow-hidden shrink-0 ${className}`}
      style={{ width: size, height: size }}
    >
      <img 
        src={`https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}`}
        alt="Technical Specs" 
        className="w-full h-full object-contain"
      />
    </div>
  )
};