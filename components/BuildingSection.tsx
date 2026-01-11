
import React, { useState } from 'react';
import { BuildingData, ServiceComponent, ServicePackage } from '../types';
import CircuitryCard from './CircuitryCard';
import { SERVICE_TEMPLATES } from '../serviceData';
import { LOGOS, Icons } from '../constants';

interface BuildingSectionProps {
  building: BuildingData;
}

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', { 
    style: 'currency', 
    currency: 'USD', 
    minimumFractionDigits: 2,
    maximumFractionDigits: 2 
  }).format(val);
};

const TiltImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    setRotate({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
  };

  return (
    <div 
      className="relative w-full aspect-[3/2] overflow-hidden rounded-sm shadow-2xl transition-all duration-200 ease-out preserve-3d group cursor-crosshair no-print"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1000px' }}
    >
      <div 
        className="w-full h-full transition-transform duration-300 ease-out"
        style={{ transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.05, 1.05, 1.05)` }}
      >
        <img src={src} alt={alt} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  );
};

const PerformanceInfographic: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 py-2">
      {[
        { label: 'MATERIAL', val: '50YR', sub: 'Non-Prorated', icon: '🛡️' },
        { label: 'WIND', val: '130', sub: 'MPH Rated', icon: '💨' },
        { label: 'ALGAE', val: '25YR', sub: 'StreakGuard™', icon: '✨' },
        { label: 'LABOR', val: '10YR', sub: 'Installer Rated', icon: '🛠️' }
      ].map(item => (
        <div key={item.label} className="bg-white border-[1px] border-gray-900 p-1.5 flex flex-col items-center text-center transition-all shadow-sm">
          <span className="text-lg mb-0.5">{item.icon}</span>
          <span className="text-[12px] font-black text-gray-900 leading-none tracking-tighter">{item.val}</span>
          <span className="text-[6px] font-black text-gray-400 uppercase tracking-widest mt-0.5">{item.sub}</span>
        </div>
      ))}
    </div>
  );
};

const WarrantyInfographic: React.FC<{ manufacturer: string; installer: string }> = ({ manufacturer, installer }) => {
  // Parsing lists from string if they exist
  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      const cleanLine = line.trim().replace(/^[\*•-]\s*/, '');
      if (cleanLine) return <li key={i}>{cleanLine}</li>;
      return null;
    });
  };

  const isList = (text: string) => text.includes('*') || text.includes('•') || text.includes('-');

  return (
    <div className="flex flex-col gap-2 mt-3">
      <div className="flex items-center gap-2">
        <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-400">TECHNICAL SPECIFICATIONS</span>
        <div className="h-[1px] bg-gray-100 flex-grow"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Manufacturer Infographic Block */}
        <div className="bg-[#fcfcfc] border-l-2 border-gray-900 p-2.5 shadow-sm relative group overflow-hidden border border-gray-50">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1 bg-gray-900 text-white rounded-sm shrink-0">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <span className="text-[8px] font-black uppercase tracking-[0.1em] text-gray-500">MANUFACTURER</span>
            </div>
            <div className="text-[8pt] font-bold text-gray-900 font-ui leading-tight pr-1">
               {isList(manufacturer) ? <ul className="list-disc pl-3 space-y-1">{formatText(manufacturer)}</ul> : manufacturer}
            </div>
          </div>
        </div>

        {/* Installer Infographic Block */}
        <div className="bg-white border-l-2 border-rhive-pink p-2.5 shadow-sm relative group overflow-hidden border border-gray-100">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <div className="p-1 bg-rhive-pink text-white rounded-sm shrink-0">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-[8px] font-black uppercase tracking-[0.1em] text-rhive-pink">INSTALLER</span>
            </div>
            <div className="text-[8pt] font-black text-gray-900 font-ui leading-tight pr-1">
              {isList(installer) ? <ul className="list-disc pl-3 space-y-1">{formatText(installer)}</ul> : installer}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PackageItem: React.FC<{ pkg: ServicePackage; index: number }> = ({ pkg, index }) => {
  const noteLines = pkg.notes ? pkg.notes.split('\n').filter(line => line.trim() !== '') : [];
  const isPerformance = pkg.name.includes("O.C. DURATION") || pkg.name.includes("PERFORMANCE");
  const descriptionSummary = pkg.description.split('\n\n')[0];
  const template = SERVICE_TEMPLATES.find(t => t.name === pkg.name);
  
  const isRoofingOrMembrane = template?.category === 'roofing' || template?.category === 'membrane';
  const hasWarrantyInfo = pkg.manufacturerWarranty && pkg.manufacturerWarranty !== 'N/A' && pkg.installerWarranty && pkg.installerWarranty !== 'N/A';
  const showWarranties = isRoofingOrMembrane && hasWarrantyInfo;

  const isCustom = !template || pkg.name === 'CUSTOM SERVICE';
  const displayImage = pkg.customImage || template?.imageUrl;

  return (
    <div className={`py-6 print:py-4 ${index !== 0 ? 'border-t-2 border-gray-50 mt-4 print:mt-4' : ''}`}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-4">
              <div className="h-[4px] w-8 bg-rhive-pink shrink-0"></div>
              <h4 className="text-xl md:text-2xl font-black text-gray-900 uppercase font-ui tracking-tighter leading-none italic max-w-lg">
                {pkg.name}
              </h4>
            </div>
          </div>

          <div className="pl-4 border-l-2 border-gray-100 space-y-4">
            <p className="text-[11pt] text-gray-800 italic leading-snug font-report whitespace-pre-wrap max-w-2xl">
              {descriptionSummary}
            </p>

            {isPerformance && (
              <div className="max-w-xl">
                <div className="flex items-center justify-center gap-4 bg-white p-2 border-[1px] border-gray-900 relative overflow-hidden rounded-sm shadow-sm mb-2">
                  <div className="flex items-center gap-4 relative z-10">
                    <div className="h-4 w-[1px] bg-gray-900" />
                    <div className="text-center">
                      <span className="text-[10px] font-black uppercase text-gray-900 tracking-[0.15em] block leading-none">TOTAL PROTECTION SYSTEM®</span>
                    </div>
                  </div>
                </div>
                <PerformanceInfographic />
              </div>
            )}

            {showWarranties && (
              <>
                <WarrantyInfographic 
                  manufacturer={pkg.manufacturerWarranty} 
                  installer={pkg.installerWarranty} 
                />
                <p className="text-rhive-pink text-[10px] font-black uppercase tracking-wide mt-2">
                  All system installations are inspected and certified by GAF for registered and certifeid warranties
                </p>
              </>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 space-y-4 flex flex-col justify-start">
          {displayImage ? (
            <>
              <TiltImage src={displayImage} alt={pkg.name} />
              <div className="hidden print:block w-full aspect-[3/2] overflow-hidden rounded-sm border-[1px] border-gray-100 mb-4">
                <img src={displayImage} className="w-full h-full object-cover" alt="Service Asset" />
              </div>
            </>
          ) : (
            <div className="aspect-[3/2] bg-gray-50 flex items-center justify-center border border-dashed border-gray-200">
               <span className="text-[8px] font-black text-gray-300 uppercase tracking-widest text-center px-4">ASSET UNAVAILABLE</span>
            </div>
          )}
          
          <div className="flex flex-col gap-2">
            {!isCustom && (
              <div className="bg-gray-50 p-2 border border-gray-200 flex items-center gap-3 transition-all relative overflow-hidden group rounded-sm">
                 <Icons.HexagonQR size={40} className="shrink-0" />
                 <div className="space-y-0">
                    <span className="text-[7px] font-black text-gray-400 uppercase tracking-[0.3em] block">SCAN TO VIEW</span>
                    <span className="text-sm font-black text-gray-900 uppercase italic tracking-tighter leading-none block group-hover:text-rhive-pink transition-colors">SYSTEM SPECS</span>
                    <p className="text-[7px] font-bold text-gray-400 uppercase leading-tight tracking-wider">OFFICIAL DATA</p>
                 </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {noteLines.length > 0 && (
        <div className="mt-8 border-t-[1px] border-gray-100 pt-4 w-full">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-[8px] font-black uppercase tracking-[0.3em] text-rhive-pink">PROJECT SPECIFIC MODIFICATIONS</span>
            <div className="h-[1px] bg-gray-100 flex-grow"></div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-1 w-full">
            {noteLines.map((line, i) => (
              <div key={i} className="flex gap-2 text-black font-ui uppercase font-bold text-[6.5pt] leading-tight items-center py-0 group tracking-tight">
                <span className="text-rhive-pink font-black text-[6px] shrink-0">⬢</span>
                <span className="truncate whitespace-nowrap overflow-hidden text-ellipsis w-full">
                  {line.trim().startsWith('*') ? line.trim().substring(1).trim() : line.trim()}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const ComponentCard: React.FC<{ component: ServiceComponent }> = ({ component }) => {
  const { material, labor, overhead, profit, totalOverride } = component.costs;
  const hasBreakdown = material > 0 || labor > 0 || overhead > 0 || profit > 0;
  const componentTotal = hasBreakdown ? (material + labor + overhead + profit) : (totalOverride || 0);

  return (
    <div className="mb-8 last:mb-0 relative z-10 print:mb-4">
      <CircuitryCard className="overflow-visible" title={component.name}>
        {/* Subtitle Render */}
        {component.subtitle && (
            <div 
              className="text-[10px] font-bold text-gray-500 uppercase tracking-widest -mt-4 mb-6 print:mb-2 print:mt-[-0.5rem]"
              style={{ breakAfter: 'avoid', pageBreakAfter: 'avoid' }}
            >
                {component.subtitle}
            </div>
        )}

        <div className="divide-y-2 divide-gray-50/30">
          {component.packages.length > 0 && component.packages.map((pkg, idx) => (
            <PackageItem key={pkg.id} pkg={pkg} index={idx} />
          ))}
        </div>

        <div className="mt-4 pt-4 border-t-2 border-gray-900 break-inside-avoid">
          <div className="flex flex-col gap-4">
            {hasBreakdown && (
              <div className="grid grid-cols-4 gap-2 px-2">
                {[
                  { label: 'MATERIALS', val: material, color: 'text-gray-900' },
                  { label: 'LABOR', val: labor, color: 'text-gray-900' },
                  { label: 'OPERATIONS', val: overhead, color: 'text-gray-500' },
                  { label: 'GROWTH', val: profit, color: 'text-rhive-pink' }
                ].map(item => (
                  <div key={item.label} className="flex flex-col border-l-[1px] border-gray-100 pl-2">
                    <span className="text-[6px] font-black uppercase tracking-[0.2em] text-gray-400 mb-0.5">{item.label}</span>
                    <span className={`text-sm font-black ${item.color} font-mono leading-none tracking-tighter`}>{formatCurrency(item.val)}</span>
                  </div>
                ))}
              </div>
            )}
            
            <div className="flex justify-end mt-1">
              <div className="relative flex items-center bg-gray-900 text-white shadow-xl overflow-hidden min-w-[260px] h-[50px]" style={{ clipPath: 'polygon(8% 0, 100% 0, 100% 100%, 0 100%, 0 100%)' }}>
                <div className="pl-6 pr-4 border-r border-white/10 text-right">
                  <span className="text-[7px] font-black uppercase tracking-[0.3em] text-rhive-pink block mb-0.5">TOTAL INVESTMENT</span>
                  <span className="text-[7px] font-bold text-white/30 uppercase font-ui tracking-widest italic">VALUATION</span>
                </div>
                <div className="px-6 flex items-baseline gap-2">
                  <span className="text-2xl font-black text-white font-mono tracking-tighter">{formatCurrency(componentTotal)}</span>
                  <span className="text-[9px] font-black text-rhive-pink font-ui uppercase italic tracking-widest">USD</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CircuitryCard>
    </div>
  );
};

export const BuildingSection: React.FC<BuildingSectionProps> = ({ building }) => {
  const hasComponents = building.components.length > 0;
  const showHeader = building.name || hasComponents;

  return (
    <section className="mb-12 last:mb-0 relative z-20 print:mb-8 print:block">
      {showHeader && (
        <div 
          className="mb-8 border-b-4 border-gray-900 pb-2 flex items-end justify-between print:mb-2 print:pb-1"
          style={{ breakAfter: 'avoid', pageBreakAfter: 'avoid' }}
        >
          <div className="flex flex-col min-w-0 max-w-[95%]">
            <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tighter font-ui uppercase italic leading-none pr-12 drop-shadow-sm">
              {building.name || "UNSPECIFIED SECTOR"}
            </h2>
          </div>
          <div className="h-[4px] bg-rhive-pink/20 flex-grow ml-6 mb-3"></div>
        </div>
      )}

      <div className="space-y-12 print:space-y-6">
        {hasComponents && building.components.map(comp => <ComponentCard key={comp.id} component={comp} />)}
      </div>
    </section>
  );
};
