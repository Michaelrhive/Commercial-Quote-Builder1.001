
import React from 'react';
import { QuoteData, BuildingData, ServiceComponent } from '../types';
import { LOGOS } from '../constants';
import { BuildingSection } from './BuildingSection';
import PlexusShape from './PlexusShape';

interface EstimateReportProps {
  data: QuoteData;
  onUpdateLogo?: (updates: Partial<QuoteData>) => void;
}

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', { 
    style: 'currency', 
    currency: 'USD', 
    minimumFractionDigits: 2,
    maximumFractionDigits: 2 
  }).format(val);
};

// Global Print Footer Component
const PersistentContactFooter: React.FC = () => (
  <div className="print-footer fixed bottom-0 left-0 right-0 hidden print:flex justify-between items-center px-[0.75in] py-4 border-t border-gray-100 bg-white z-[9999]">
    <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">435.41.ROOFS</span>
    <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">OFFICE@RHIVECONSTRUCTION.COM</span>
    <span className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">WWW.RHIVECONSTRUCTION.COM</span>
  </div>
);

const OverviewItem: React.FC<{ component: ServiceComponent }> = ({ component }) => {
  const { material, labor, overhead, profit, totalOverride } = component.costs;
  const hasBreakdown = material > 0 || labor > 0 || overhead > 0 || profit > 0;
  const total = hasBreakdown ? (material + labor + overhead + profit) : (totalOverride || 0);

  return (
    <div className="flex justify-between items-end border-b border-gray-50 py-3 break-inside-avoid">
        <div>
             <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 bg-rhive-pink rotate-45 shrink-0"></div>
                <span className="text-sm font-black text-gray-900 font-ui uppercase tracking-tighter">
                    {component.name || (component.packages.length > 0 ? component.packages[0].name : "UNSPECIFIED SERVICE")}
                </span>
             </div>
             {component.subtitle && (
                <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pl-4.5 block mt-0.5">
                    {component.subtitle}
                </span>
             )}
        </div>
        <span className="text-lg font-black text-gray-900 font-mono tracking-tighter">
            {formatCurrency(total)}
        </span>
    </div>
  );
};

export const EstimateReport: React.FC<EstimateReportProps> = ({ data }) => {
  const calculateExpiry = (dateStr: string) => {
    const issueDate = new Date(dateStr);
    if (isNaN(issueDate.getTime())) return "14 DAYS FROM ISSUE";
    const expiry = new Date(issueDate.getTime() + 14 * 24 * 60 * 60 * 1000);
    return expiry.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).toUpperCase();
  };

  const expiryDate = calculateExpiry(data.date);
  const hasBg = !!data.headerBgUrl;

  // Flatten components for linear display without grouping logic
  const allComponents = data.buildings.flatMap(b => b.components);

  return (
    <div className="relative bg-white min-h-[11in] print:min-h-0 overflow-visible select-none">
      <div className="quote-page relative bg-white shadow-2xl mx-auto max-w-[8.5in] p-12 overflow-hidden print:overflow-visible print:p-[0.5in] print:shadow-none pb-24 print:pb-32">
        <PlexusShape 
          backgroundColor="#FFFFFF" 
          dotColor="#ec028b" 
          lineColor="236, 2, 139" 
          density={8}
          className="opacity-[0.05]"
        />

        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rhive-pink via-rhive-gold to-rhive-blue opacity-30"></div>
        
        <header className="relative z-10 mb-0 pt-0">
          <div className="flex justify-between items-start mb-10 px-0">
            <div className="flex-shrink-0 pt-1">
              <img 
                src={data.logoUrl || LOGOS.BLACK} 
                alt="Brand Logo" 
                className="h-24 w-auto object-contain transition-all" 
              />
            </div>
            
            <div className="flex flex-col items-end text-right">
              <h1 className="text-[14px] md:text-[16px] font-black text-gray-900 font-ui leading-none tracking-[0.2em] uppercase m-0 italic border-b-2 border-rhive-pink pb-2">
                Certified Commercial Quote
              </h1>
              
              <div className="flex items-center gap-4 mt-3 opacity-70">
                <span className="text-rhive-pink font-black text-[11px] tracking-[0.45em] uppercase">
                  {data.quoteNumber || "EST-414"}
                </span>
                <span className="text-gray-400 font-mono text-[10px] tracking-[0.3em] uppercase">
                  {data.date || "JANUARY 2, 2026"}
                </span>
              </div>
            </div>
          </div>

          {/* Client Header Section */}
          <div className="relative overflow-hidden mb-8 border-t border-b border-gray-100 min-h-[160px] flex items-stretch">
            {hasBg && (
              <>
                <img 
                  src={data.headerBgUrl} 
                  className="absolute inset-0 w-full h-full object-cover" 
                  alt="Site Background" 
                />
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]"></div>
              </>
            )}
            
            <div className="relative z-10 grid grid-cols-2 gap-0 w-full py-6">
              <div className="relative pl-10 border-l-[8px] border-rhive-pink space-y-1">
                <span className={`text-[10px] font-black uppercase tracking-[0.25em] ${hasBg ? 'text-gray-400' : 'text-gray-500'} font-ui block leading-none`}>PREPARED FOR:</span>
                <h2 className={`text-4xl font-black ${hasBg ? 'text-white' : 'text-gray-900'} font-ui tracking-tight uppercase leading-tight`}>
                  {data.billTo.name || ""}
                </h2>
                {data.billTo.propertyName && (
                  <h3 className={`text-xl font-bold ${hasBg ? 'text-gray-300' : 'text-gray-600'} font-ui tracking-tight uppercase leading-none`}>
                    {data.billTo.propertyName}
                  </h3>
                )}
                <p className={`${hasBg ? 'text-gray-400' : 'text-gray-500'} font-report italic text-lg leading-snug`}>
                  {data.billTo.address || ""}
                </p>
              </div>
              
              <div className="relative pr-10 border-r-[8px] border-rhive-pink flex flex-col items-end justify-center text-right">
                <span className={`text-[10px] font-black ${hasBg ? 'text-gray-400' : 'text-gray-500'} font-ui uppercase tracking-[0.2em] block mb-2 leading-none`}>PROJECT STANDARD</span>
                <span className={`text-3xl font-black ${hasBg ? 'text-white' : 'text-gray-900'} font-ui block leading-[0.85] uppercase tracking-tighter`}>
                  CERTIFIED<br/>INSTALLATION
                </span>
                <div className="mt-3 flex flex-col items-end">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`text-[10px] font-black ${hasBg ? 'text-gray-400' : 'text-gray-400'} uppercase tracking-widest`}>DESIGN SPECIALIST:</span>
                    <span className="text-[10px] font-black text-rhive-pink font-ui uppercase tracking-widest">
                      {data.designSpecialist.toUpperCase()}
                    </span>
                  </div>
                  <span className={`text-[10px] font-black ${hasBg ? 'text-gray-400' : 'text-gray-400'} font-ui block leading-none uppercase tracking-widest`}>
                    VALID UNTIL: {expiryDate}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="relative z-10 mb-8">
          <div className="max-w-4xl">
            <div className="text-[18px] leading-[1.4] text-black font-report relative pl-12 pt-0">
              <div className="absolute left-0 top-1 text-rhive-pink/20">
                <svg className="w-7 h-7 rotate-180" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C14.9124 8 14.017 7.10457 14.017 6V5C14.017 3.34315 15.3601 2 17.017 2H19.017C20.6739 2 22.017 3.34315 22.017 5V15C22.017 18.3137 19.3307 21 16.017 21H14.017ZM3.01697 21L3.01697 18C3.01697 16.8954 3.9124 16 5.01697 16H8.01697C8.56925 16 9.01697 15.5523 9.01697 15V9C9.01697 8.44772 8.56925 8 8.01697 8H5.01697C3.9124 8 3.01697 7.10457 3.01697 6V5C3.01697 3.34315 4.36012 2 6.01697 2H8.01697C9.67383 2 11.017 3.33067 11.017 5V15C11.017 18.3137 8.33067 21 5.01697 21H3.01697Z" />
                </svg>
              </div>
              <p className="italic">{data.introText}</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-12 mb-10">
          <div 
            className="flex items-center gap-4 mb-6 print:mb-4"
            style={{ breakAfter: 'avoid', pageBreakAfter: 'avoid' }}
          >
            <span className="text-[10px] font-black text-gray-500 uppercase tracking-[0.3em]">INVESTMENT OVERVIEW</span>
            <div className="h-[1px] bg-gray-100 flex-grow"></div>
          </div>
          
          <div className="space-y-1 pl-4">
            {allComponents.length > 0 ? (
              allComponents.map(comp => (
                <OverviewItem key={comp.id} component={comp} />
              ))
            ) : (
              <div className="py-10 border-2 border-dashed border-gray-100 text-center rounded-sm">
                <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Awaiting scope configuration...</span>
              </div>
            )}
          </div>
        </div>

        <div className="print:block hidden" style={{ breakBefore: 'page' }}></div>

        <div className="relative z-10">
          {data.buildings.map((b) => (
            <BuildingSection key={b.id} building={b} />
          ))}
        </div>

        <footer className="relative z-10 mt-20 pt-20 break-inside-avoid text-center">
          <div className="flex flex-col items-center gap-10">
            <div className="relative">
               <div className="w-80 h-32 bg-gray-50 flex items-center justify-center clip-chamfer opacity-30 group hover:opacity-100 transition-opacity p-8">
                  <img src={data.logoUrl || LOGOS.BLACK} alt="Brand" className="max-w-full max-h-full object-contain grayscale group-hover:grayscale-0 transition-all" />
               </div>
            </div>
            
            <div className="max-w-3xl">
              <h3 className="text-4xl font-black text-gray-900 font-ui leading-none mb-6 tracking-tighter uppercase italic">
                Performance Standards
              </h3>
              <p className="text-gray-500 font-report text-xl leading-relaxed px-10">
                This estimate is an official commercial proposal. All materials and labor are fully insured. We adhere to current industry trade practices or higher, ensuring total building code compliance.
              </p>
            </div>
          </div>

          <div className="mt-20 text-center border-t border-gray-100 pt-10 pb-10">
            <p className="text-[11px] text-gray-400 font-ui uppercase tracking-[0.4em]">
              PRODUCED VIA RHIVE CORE ENGINE © 2026 | ALL RIGHTS RESERVED | SITE INTEGRITY MAINTAINED
            </p>
          </div>
        </footer>

        <PersistentContactFooter />
      </div>
    </div>
  );
};
