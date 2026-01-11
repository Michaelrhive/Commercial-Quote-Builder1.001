
import React, { useState, useRef, useEffect } from 'react';
import CircuitryCard from './CircuitryCard';
import { Icons, LOGOS } from '../constants';
import { ServiceTemplate, ColorSwatch } from '../serviceData';
import AIEditAssist from './AIEditAssist';
import { GoogleGenAI } from "@google/genai";

interface ServiceLibraryProps {
  category: string | null;
  onCategoryChange: (cat: string | null) => void;
  search: string;
  onSearchChange: (search: string) => void;
  templates: ServiceTemplate[];
  onUpdateTemplate: (updated: ServiceTemplate) => void;
}

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(val);
};

// --- Sub-Components ---

const PerformanceInfographic: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 py-4">
      {[
        { label: 'MATERIAL', val: '50YR', sub: 'Non-Prorated', icon: '🛡️' },
        { label: 'WIND', val: '130', sub: 'MPH Rated', icon: '💨' },
        { label: 'ALGAE', val: '25YR', sub: 'StreakGuard™', icon: '✨' },
        { label: 'LABOR', val: '10YR', sub: 'Installer Rated', icon: '🛠️' }
      ].map(item => (
        <div key={item.label} className="bg-white border border-gray-900 p-2 flex flex-col items-center text-center group hover:bg-rhive-pink hover:border-rhive-pink transition-all shadow-sm">
          <span className="text-xl mb-1 group-hover:scale-110 transition-transform">{item.icon}</span>
          <span className="text-[12px] font-black text-gray-900 group-hover:text-white leading-none tracking-tighter">{item.val}</span>
          <span className="text-[7px] font-black text-gray-400 group-hover:text-white/80 uppercase tracking-widest mt-1">{item.sub}</span>
        </div>
      ))}
    </div>
  );
};

const WarrantyInfographic: React.FC<{
  manufacturer: string;
  installer: string;
  manufacturerLogo?: string;
  installerLogo?: string;
}> = ({ manufacturer, installer, manufacturerLogo, installerLogo }) => {
  const formatText = (text: string) => {
    return text.split('\n').map((line, i) => {
      const cleanLine = line.trim().replace(/^[\*•-]\s*/, '');
      if (cleanLine) return <li key={i}>{cleanLine}</li>;
      return null;
    });
  };

  const isList = (text: string) => text.includes('*') || text.includes('•') || text.includes('-');

  return (
    <div className="flex flex-col gap-2 mt-3 w-full">
      <div className="flex items-center gap-2">
        <span className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-400">TECHNICAL SPECIFICATIONS</span>
        <div className="h-[1px] bg-gray-100 flex-grow"></div>
      </div>

      <div className="grid grid-cols-2 gap-0 w-full border border-gray-200">
        <div className="bg-[#fcfcfc] border-r border-gray-200 p-3 shadow-sm relative group overflow-hidden flex flex-col h-full">
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-5 w-auto max-w-[80px] flex items-center justify-start overflow-hidden">
                {manufacturerLogo ? (
                  <img src={manufacturerLogo} alt="Mfr" className="h-full w-auto object-contain" />
                ) : (
                  <div className="p-1 bg-gray-900 text-white rounded-sm shrink-0">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                )}
              </div>
              <span className="text-[7px] font-black uppercase tracking-[0.1em] text-gray-500 border-l border-gray-200 pl-2">MANUFACTURER</span>
            </div>
            <div className="text-[7.5pt] font-bold text-gray-900 font-ui leading-tight pr-1">
              {isList(manufacturer) ? <ul className="list-disc pl-3 space-y-1">{formatText(manufacturer)}</ul> : manufacturer}
            </div>
          </div>
        </div>

        <div className="bg-white p-3 shadow-sm relative group overflow-hidden flex flex-col h-full">
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-2">
              <div className="h-5 w-auto max-w-[80px] flex items-center justify-start overflow-hidden">
                <img src={installerLogo || LOGOS.BLACK} alt="Rhive" className="h-full w-auto object-contain" />
              </div>
              <span className="text-[7px] font-black uppercase tracking-[0.1em] text-rhive-pink border-l border-rhive-pink/20 pl-2">INSTALLER</span>
            </div>
            <div className="text-[7.5pt] font-black text-gray-900 font-ui leading-tight pr-1">
              {isList(installer) ? <ul className="list-disc pl-3 space-y-1">{formatText(installer)}</ul> : installer}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ColorPalette: React.FC<{ colors: ColorSwatch[] }> = ({ colors }) => {
  const standard = colors.filter(c => !c.isDesigner);
  const designer = colors.filter(c => c.isDesigner);

  return (
    <div className="space-y-6 mt-6">
      <div>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[9px] font-black uppercase text-gray-400 tracking-[0.3em]">STANDARD DURATION COLORS</span>
          <div className="h-[1px] bg-gray-100 flex-grow" />
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {standard.map(c => (
            <div key={c.name} className="group cursor-pointer">
              <div
                className="aspect-square border-2 border-white shadow-sm group-hover:border-rhive-pink transition-all"
                style={{ backgroundColor: c.hex }}
              />
              <span className="text-[7px] font-black uppercase text-gray-400 mt-1 block tracking-tighter leading-none group-hover:text-rhive-pink truncate">{c.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-3">
          <span className="text-[9px] font-black uppercase text-rhive-pink tracking-[0.3em]">DURATION DESIGNER COLORS</span>
          <div className="h-[1px] bg-rhive-pink/10 flex-grow" />
        </div>
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {designer.map(c => (
            <div key={c.name} className="group cursor-pointer">
              <div
                className="aspect-square border-2 border-rhive-pink/10 shadow-sm group-hover:border-rhive-pink transition-all"
                style={{ backgroundColor: c.hex }}
              />
              <span className="text-[7px] font-black uppercase text-rhive-pink mt-1 block tracking-tighter leading-none group-hover:text-black truncate">{c.name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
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
      className="relative w-full aspect-[3/2] overflow-hidden rounded-sm shadow-xl transition-all duration-200 ease-out preserve-3d group cursor-crosshair"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: '1200px' }}
    >
      <div
        className="w-full h-full transition-transform duration-300 ease-out"
        style={{ transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) scale3d(1.02, 1.02, 1.02)` }}
      >
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

// --- Preview Item ---
const QuotePreviewItem: React.FC<{ pkg: ServiceTemplate }> = ({ pkg }) => {
  const descriptionSummary = pkg.description.split('\n\n')[0];
  const isPerformance = pkg.name.includes("O.C. DURATION") || pkg.name.includes("PERFORMANCE");
  const primaryImage = pkg.photos && pkg.photos.length > 0 ? pkg.photos[0] : pkg.imageUrl;
  const isCustom = pkg.name === 'CUSTOM SERVICE';

  // Mock State for Pricing Simulation
  const [costs, setCosts] = useState({ material: 12500, labor: 6800, overhead: 1200, profit: 4500 });
  const total = costs.material + costs.labor + costs.overhead + costs.profit;

  const noteLines = pkg.notes ? pkg.notes.split('\n').filter(line => line.trim() !== '') : [];

  return (
    <div className="bg-white p-8 border border-gray-100 shadow-xl rounded-sm">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-6">
        {/* Left Column: Details */}
        <div className="lg:col-span-8 space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="h-[4px] w-10 bg-rhive-pink"></div>
              <h4 className="text-xl font-black text-gray-900 uppercase font-ui tracking-tighter leading-none italic max-w-md">
                {pkg.name}
              </h4>
            </div>

            <div className="space-y-6 pl-6 border-l-4 border-gray-100">
              {descriptionSummary && (
                <p className="text-[11pt] text-gray-800 italic leading-relaxed font-report max-w-xl">
                  {descriptionSummary}
                </p>
              )}

              {isPerformance && (
                <div className="space-y-4 max-w-xl">
                  <div className="flex items-center justify-between gap-4 bg-gray-50 p-4 border-2 border-gray-900 relative overflow-hidden group rounded-sm shadow-sm transition-all">
                    <div className="flex items-center gap-4 relative z-10">
                      <img src={LOGOS.OC_LOGO} alt="Owens Corning" className="h-6 w-auto object-contain" />
                      <div className="h-6 w-[2px] bg-gray-900" />
                      <div className="min-w-0">
                        <span className="text-[9px] font-black uppercase text-gray-900 tracking-[0.3em] block leading-none mb-1 truncate">TOTAL PROTECTION SYSTEM®</span>
                      </div>
                    </div>
                  </div>
                  <PerformanceInfographic />
                </div>
              )}

              <WarrantyInfographic
                manufacturer={pkg.manufacturerWarranty}
                installer={pkg.installerWarranty}
                manufacturerLogo={pkg.manufacturerLogo}
                installerLogo={pkg.installerLogo}
              />

              <p className="text-rhive-pink text-[10px] font-black uppercase tracking-wide">
                All system installations are inspected and certified by GAF for registered and certifeid warranties
              </p>

              {pkg.parameters && pkg.parameters.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-100">
                  <span className="text-[8px] font-black uppercase tracking-[0.3em] text-gray-400 block mb-3">Service Parameters</span>
                  <div className="flex flex-wrap gap-2">
                    {pkg.parameters.map(param => (
                      <div key={param} className="bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-sm">
                        <span className="text-[9px] font-black uppercase text-gray-600 tracking-wider">{param}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {isPerformance && pkg.colors && <ColorPalette colors={pkg.colors} />}
            </div>
          </div>
        </div>

        {/* Right Column: Visuals */}
        <div className="lg:col-span-4 space-y-4 flex flex-col justify-start">
          {primaryImage ? (
            <TiltImage src={primaryImage} alt={pkg.name} />
          ) : (
            <div className="aspect-[3/2] bg-gray-50 flex items-center justify-center border border-dashed border-gray-200">
              <span className="text-[8px] font-black text-gray-300 uppercase tracking-widest text-center px-4">ASSET UNAVAILABLE</span>
            </div>
          )}

          <div className="flex flex-col gap-2">
            {!isCustom && (
              <div className="bg-gray-50 p-2 border border-gray-200 flex items-center gap-3 transition-all relative overflow-hidden group rounded-sm">
                <Icons.HexagonQR
                  size={40}
                  className="shrink-0"
                  data={pkg.qrCodeUrl || "https://www.rhiveconstruction.com/services"}
                />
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

      {/* Compact Pricing Section */}
      <div className="mt-2 pt-4 border-t-2 border-gray-900 w-full">
        <div className="flex flex-col gap-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-0">
            {[
              { label: 'MATERIALS', val: costs.material, field: 'material', color: 'text-gray-900' },
              { label: 'LABOR', val: costs.labor, field: 'labor', color: 'text-gray-900' },
              { label: 'OPERATIONS', val: costs.overhead, field: 'overhead', color: 'text-gray-500' },
              { label: 'GROWTH', val: costs.profit, field: 'profit', color: 'text-rhive-pink' }
            ].map(item => (
              <div key={item.label} className="flex flex-col border-l-[1px] border-gray-100 pl-3 group">
                <span className="text-[7px] font-black uppercase tracking-[0.2em] text-gray-400 mb-0.5">{item.label}</span>
                <div className="relative">
                  <span className="absolute top-1/2 -translate-y-1/2 left-0 text-[9px] font-bold text-gray-400">$</span>
                  <input
                    type="number"
                    value={item.val}
                    onChange={(e) => setCosts({ ...costs, [item.field]: parseFloat(e.target.value) || 0 })}
                    className={`w-full bg-transparent border-b border-dashed border-gray-200 focus:border-rhive-pink outline-none pl-2.5 text-sm font-black ${item.color} font-mono leading-none tracking-tighter transition-all hover:bg-gray-50`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-end mt-1">
            <div className="relative flex items-center bg-gray-900 text-white shadow-xl overflow-hidden min-w-[280px] h-[50px]" style={{ clipPath: 'polygon(8% 0, 100% 0, 100% 100%, 0 100%, 0 100%)' }}>
              <div className="pl-8 pr-4 border-r border-white/10 text-right">
                <span className="text-[7px] font-black uppercase tracking-[0.3em] text-rhive-pink block mb-0.5">TOTAL INVESTMENT</span>
                <span className="text-[7px] font-bold text-white/30 uppercase font-ui tracking-widest italic">VALUATION</span>
              </div>
              <div className="px-6 flex items-baseline gap-2">
                <span className="text-2xl font-black text-white font-mono tracking-tighter">{formatCurrency(total)}</span>
                <span className="text-[8px] font-black text-rhive-pink font-ui uppercase italic tracking-widest">USD</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Profile Configuration View ---
const ServiceProfile: React.FC<{
  template: ServiceTemplate;
  onBack: () => void;
  onUpdate: (updated: ServiceTemplate) => void;
}> = ({ template, onBack, onUpdate }) => {
  const [formData, setFormData] = useState<ServiceTemplate>({ ...template });
  const [inputValue, setInputValue] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [paramInput, setParamInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (field: keyof ServiceTemplate, val: any) => {
    const updated = { ...formData, [field]: val };
    setFormData(updated);
    onUpdate(updated);
  };

  const handleAddAsset = (url: string) => {
    const currentPhotos = formData.photos || (formData.imageUrl ? [formData.imageUrl] : []);
    const updatedPhotos = [...currentPhotos, url];

    const updated = {
      ...formData,
      photos: updatedPhotos,
      imageUrl: updatedPhotos[0]
    };
    setFormData(updated);
    onUpdate(updated);
    setInputValue('');
  };

  const handleGenerateImage = async () => {
    if (!inputValue.trim()) return;
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: inputValue }] },
        config: { imageConfig: { aspectRatio: "3:4", imageSize: "1K" } }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64String = part.inlineData.data;
          const mimeType = part.inlineData.mimeType || 'image/png';
          const imageUrl = `data:${mimeType};base64,${base64String}`;
          handleAddAsset(imageUrl);
          break;
        }
      }
    } catch (e) { console.error("Image generation failed", e); }
    finally { setIsGenerating(false); }
  };

  const handleInputSubmit = () => {
    if (!inputValue.trim()) return;
    const isUrl = /^(http|data:)/.test(inputValue);
    if (isUrl) handleAddAsset(inputValue);
    else handleGenerateImage();
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => handleAddAsset(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        const blob = items[i].getAsFile();
        if (blob) {
          const reader = new FileReader();
          reader.onload = () => handleAddAsset(reader.result as string);
          reader.readAsDataURL(blob);
          e.preventDefault();
          return;
        }
      }
    }
  };

  const handleRemovePhoto = (index: number) => {
    const currentPhotos = formData.photos || [];
    const updatedPhotos = currentPhotos.filter((_, i) => i !== index);
    const updated = {
      ...formData,
      photos: updatedPhotos,
      imageUrl: updatedPhotos.length > 0 ? updatedPhotos[0] : undefined
    };
    setFormData(updated);
    onUpdate(updated);
  };

  const handleSetPrimaryPhoto = (index: number) => {
    const currentPhotos = formData.photos || [];
    if (index >= currentPhotos.length) return;
    const selected = currentPhotos[index];
    const others = currentPhotos.filter((_, i) => i !== index);
    const updatedPhotos = [selected, ...others];
    const updated = { ...formData, photos: updatedPhotos, imageUrl: selected };
    setFormData(updated);
    onUpdate(updated);
  };

  const handleAddParameter = () => {
    if (!paramInput.trim()) return;
    const current = formData.parameters || [];
    const updated = { ...formData, parameters: [...current, paramInput.trim()] };
    setFormData(updated);
    onUpdate(updated);
    setParamInput('');
  };

  const handleRemoveParameter = (idx: number) => {
    const current = formData.parameters || [];
    const updated = { ...formData, parameters: current.filter((_, i) => i !== idx) };
    setFormData(updated);
    onUpdate(updated);
  };

  return (
    <div className="animate-fade-in max-w-6xl mx-auto pb-24 px-4 lg:px-8 pt-8">
      <div className="flex items-center justify-between mb-10 no-print sticky top-0 bg-white/95 backdrop-blur-md z-30 py-4 border-b border-gray-100">
        <div className="flex items-center gap-6">
          <button onClick={onBack} className="flex items-center justify-center w-12 h-12 bg-gray-900 text-white rounded-sm hover:bg-rhive-pink transition-all shadow-xl group">
            <svg className="w-6 h-6 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={4} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div className="min-w-0">
            <span className="text-rhive-pink font-black text-[10px] tracking-[0.4em] uppercase block mb-0.5 italic">TECHNICAL PROFILE CONFIGURATION</span>
            <input
              className="text-2xl lg:text-3xl font-black text-gray-900 uppercase font-ui tracking-tighter leading-none italic w-full bg-transparent border-b border-transparent focus:border-rhive-pink outline-none"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value.toUpperCase())}
            />
          </div>
        </div>
        <button onClick={onBack} className="bg-gray-900 text-white px-6 py-3 text-[10px] font-black uppercase tracking-[0.3em] clip-chamfer hover:bg-rhive-pink transition-all shadow-xl active:scale-95 shrink-0 ml-4">
          SAVE & EXIT
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        <div className="xl:col-span-4 space-y-6 no-print">
          <CircuitryCard className="bg-white" variant="white">
            <div className="space-y-6 py-2">
              <div className="bg-gray-900 p-4 rounded-sm shadow-xl relative overflow-hidden group flex items-center gap-4">
                <div className="shrink-0 relative z-10">
                  <Icons.HexagonQR size={60} data={formData.qrCodeUrl || "https://www.rhiveconstruction.com/services"} />
                </div>
                <div className="relative z-10 min-w-0 w-full">
                  <h5 className="text-white font-black text-[14px] tracking-tighter uppercase italic leading-none mb-0.5">CLIENT QR</h5>
                  <input
                    type="text"
                    placeholder="https://rhive.com/item"
                    className="w-full bg-black/30 border border-white/10 text-white text-[9px] p-1.5 rounded-sm outline-none focus:border-rhive-pink truncate font-mono"
                    value={formData.qrCodeUrl || ''}
                    onChange={(e) => handleChange('qrCodeUrl', e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-6">
                <section className="space-y-2">
                  <AIEditAssist
                    label="MASTER SCOPE DEFINITION"
                    placeholder="Enter raw technical notes or a draft description to optimize with AI..."
                    value={formData.description}
                    type="description"
                    onChange={(val) => handleChange('description', val)}
                  />
                </section>

                <section className="space-y-2">
                  <AIEditAssist
                    label="SCOPE NOTATIONS (BULLETS)"
                    placeholder="Add specific bulleted build items..."
                    value={formData.notes || ''}
                    type="notes"
                    onChange={(val) => handleChange('notes', val)}
                  />
                </section>

                <div className="grid grid-cols-1 gap-4">
                  <section className="space-y-2">
                    <label className="flex items-center gap-3">
                      <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">SERVICE CATEGORY</span>
                      <div className="h-[1px] bg-gray-100 flex-grow" />
                    </label>
                    <select
                      className="w-full text-[11px] font-black p-3 bg-gray-50 border-2 border-transparent focus:border-rhive-pink focus:bg-white outline-none transition-all rounded-sm shadow-inner uppercase appearance-none"
                      value={formData.category}
                      onChange={(e) => handleChange('category', e.target.value)}
                    >
                      <option value="roofing">ROOFING</option>
                      <option value="membrane">MEMBRANE</option>
                      <option value="gutter">GUTTER</option>
                      <option value="maintenance">MAINTENANCE</option>
                      <option value="addon">ADD-ON</option>
                    </select>
                  </section>

                  <section className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">MANUFACTURER WARRANTY</label>
                      <input
                        type="text"
                        placeholder="LOGO URL"
                        className="w-20 text-[9px] bg-gray-50 border border-gray-200 p-1 rounded-sm text-right"
                        value={formData.manufacturerLogo || ''}
                        onChange={(e) => handleChange('manufacturerLogo', e.target.value)}
                      />
                    </div>
                    <AIEditAssist
                      label="TERMS & COVERAGE"
                      placeholder="Paste warranty details..."
                      value={formData.manufacturerWarranty}
                      type="warranty"
                      onChange={(val) => handleChange('manufacturerWarranty', val)}
                    />
                  </section>

                  <section className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">INSTALLER WARRANTY</label>
                      <input
                        type="text"
                        placeholder="LOGO URL"
                        className="w-20 text-[9px] bg-gray-50 border border-gray-200 p-1 rounded-sm text-right"
                        value={formData.installerLogo || ''}
                        onChange={(e) => handleChange('installerLogo', e.target.value)}
                      />
                    </div>
                    <AIEditAssist
                      label="WORKMANSHIP GUARANTEE"
                      placeholder="Paste installer warranty details..."
                      value={formData.installerWarranty}
                      type="warranty"
                      onChange={(val) => handleChange('installerWarranty', val)}
                    />
                  </section>

                  <section className="space-y-2">
                    <label className="flex items-center gap-3">
                      <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">SERVICE PARAMETERS (BUILD ITEMS)</span>
                      <div className="h-[1px] bg-gray-100 flex-grow" />
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add parameter..."
                        className="flex-grow text-[10px] p-2 bg-gray-50 border border-gray-200 rounded-sm outline-none focus:border-rhive-pink"
                        value={paramInput}
                        onChange={(e) => setParamInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleAddParameter()}
                      />
                      <button onClick={handleAddParameter} className="bg-gray-900 text-white px-3 py-1 text-[9px] font-black rounded-sm hover:bg-rhive-pink transition-colors">ADD</button>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {(formData.parameters || []).map((param, idx) => (
                        <div key={`${param}-${idx}`} className="bg-gray-100 border border-gray-200 px-2 py-1 rounded-sm flex items-center gap-2 group">
                          <span className="text-[9px] font-black uppercase text-gray-700 tracking-wider">{param}</span>
                          <button onClick={() => handleRemoveParameter(idx)} className="text-gray-400 hover:text-red-500"><Icons.X className="w-3 h-3" /></button>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="space-y-2 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <label className="flex items-center gap-3">
                        <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em]">ASSET GALLERY</span>
                      </label>
                      <span className="text-[8px] font-bold text-gray-400 uppercase tracking-wide">REC. RATIO: 3:2</span>
                    </div>

                    <div className="bg-gray-50 border border-gray-200 p-3 rounded-sm">
                      <div className="flex gap-2">
                        <div className="relative flex-grow">
                          <input
                            type="text"
                            placeholder="Paste URL, Image (Ctrl+V), or Describe for AI..."
                            className="w-full text-[10px] p-2 pr-8 bg-white border border-gray-200 rounded-sm outline-none focus:border-rhive-pink transition-all placeholder:text-gray-400"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleInputSubmit()}
                            onPaste={handlePaste}
                          />
                          {inputValue && (
                            <button onClick={() => setInputValue('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black">
                              <Icons.X className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                        <div className="flex gap-1">
                          <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />
                          <button onClick={() => fileInputRef.current?.click()} className="bg-white border border-gray-200 text-gray-600 px-2 rounded-sm hover:border-rhive-pink hover:text-rhive-pink transition-all" title="Upload Image"><Icons.Plus className="w-4 h-4" /></button>
                          <button onClick={handleInputSubmit} disabled={isGenerating || !inputValue.trim()} className="bg-gray-900 text-white px-3 py-1 rounded-sm text-[9px] font-bold uppercase hover:bg-rhive-pink disabled:opacity-50 transition-all flex items-center gap-2 whitespace-nowrap min-w-[60px] justify-center">
                            {isGenerating ? '...' : (inputValue.match(/^(http|data:)/) ? 'ADD' : 'GENERATE')}
                          </button>
                        </div>
                      </div>
                      <div className="mt-1 flex justify-end">
                        <span className="text-[7px] font-bold text-gray-400 uppercase tracking-wide">AI POWERED BY BANANA PRO</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mt-2">
                      {(formData.photos || (formData.imageUrl ? [formData.imageUrl] : [])).map((url, idx) => (
                        <div key={idx} className={`relative aspect-square group border-2 ${idx === 0 ? 'border-rhive-pink' : 'border-gray-200'} rounded-sm overflow-hidden bg-white`}>
                          <img src={url} alt="" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-1">
                            {idx !== 0 && (
                              <button onClick={() => handleSetPrimaryPhoto(idx)} className="text-[8px] font-bold text-white bg-rhive-pink px-2 py-1 rounded-sm">SET MAIN</button>
                            )}
                            <button onClick={() => handleRemovePhoto(idx)} className="text-white hover:text-red-400">
                              <Icons.Trash className="w-4 h-4" />
                            </button>
                          </div>
                          {idx === 0 && <div className="absolute top-0 left-0 bg-rhive-pink text-white text-[7px] font-bold px-1.5 py-0.5">MAIN</div>}
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </CircuitryCard>
        </div>

        <div className="xl:col-span-8 space-y-8">
          <div className="flex items-center gap-4 mb-1 no-print">
            <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.3em]">LIVE CATALOG MIRROR</span>
            <div className="h-[1px] bg-gray-200 flex-grow" />
          </div>
          <div className="space-y-8">
            <QuotePreviewItem pkg={formData} />
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Gallery Card Component ---
const ServiceCard: React.FC<{ pkg: ServiceTemplate; onClick: () => void }> = ({ pkg, onClick }) => {
  const primaryImage = pkg.photos && pkg.photos.length > 0 ? pkg.photos[0] : pkg.imageUrl;

  return (
    <div
      onClick={onClick}
      className="group relative bg-white border border-gray-200 hover:border-rhive-pink transition-all duration-300 cursor-pointer overflow-hidden flex flex-col h-full shadow-sm hover:shadow-pink-glow-sm"
    >
      <div className="aspect-[3/2] w-full relative overflow-hidden bg-gray-100">
        {primaryImage ? (
          <img
            src={primaryImage}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            alt={pkg.name}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              const fallback = (e.target as HTMLImageElement).parentElement?.querySelector('.image-fallback');
              if (fallback) (fallback as HTMLElement).style.display = 'flex';
            }}
          />
        ) : null}
        <div className={`image-fallback w-full h-full flex items-center justify-center ${primaryImage ? 'hidden' : 'flex'}`}>
          <span className="text-[10px] font-black text-gray-300 uppercase tracking-[0.2em] text-center px-4 leading-tight opacity-50">
            {pkg.name}
          </span>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
          <span className="text-white text-[9px] font-black uppercase tracking-[0.2em] flex items-center gap-2">
            <Icons.MagicWand className="w-3 h-3" />
            Configure Profile
          </span>
        </div>
        <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-sm text-white px-2 py-1 text-[8px] font-bold uppercase tracking-wider rounded-sm border-l-2 border-rhive-pink">
          {pkg.category}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-sm font-black text-gray-900 uppercase font-ui tracking-tight leading-tight mb-2 line-clamp-2 min-h-[2.5em]">
          {pkg.name}
        </h3>
        <p className="text-[10px] text-gray-500 font-report leading-relaxed line-clamp-3 mb-4 flex-grow">
          {pkg.description.substring(0, 150)}...
        </p>
        <div className="pt-3 border-t border-gray-100 flex justify-between items-center mt-auto">
          <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest">
            {pkg.manufacturerWarranty !== 'N/A' ? 'Warranty Active' : 'Std Coverage'}
          </span>
          <div className="w-6 h-6 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-rhive-pink group-hover:text-white transition-colors">
            <Icons.Plus className="w-3 h-3" />
          </div>
        </div>
      </div>
    </div>
  );
};

export const ServiceLibrary: React.FC<ServiceLibraryProps> = ({
  category,
  onCategoryChange,
  search,
  onSearchChange,
  templates,
  onUpdateTemplate
}) => {
  const [selectedTemplate, setSelectedTemplate] = useState<ServiceTemplate | null>(null);

  const filtered = templates.filter(t => {
    const matchCat = category ? t.category === category : true;
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  if (selectedTemplate) {
    return (
      <ServiceProfile
        template={selectedTemplate}
        onBack={() => setSelectedTemplate(null)}
        onUpdate={(updated) => {
          onUpdateTemplate(updated);
          setSelectedTemplate(updated);
        }}
      />
    );
  }

  return (
    <div className="w-full min-h-screen pb-20 bg-gray-50/50">
      <div className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-100 px-8 py-4 mb-8 flex items-center justify-between shadow-sm">
        <div className="flex items-center gap-4 w-full max-w-2xl">
          <div className="text-rhive-pink">
            <Icons.MagicWand className="w-5 h-5" />
          </div>
          <input
            type="text"
            className="w-full bg-transparent text-lg font-black uppercase italic tracking-tighter placeholder:text-gray-300 outline-none text-gray-900"
            placeholder="SEARCH SERVICE PROTOCOLS..."
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {search && (
            <button onClick={() => onSearchChange('')} className="text-gray-400 hover:text-black transition-colors">
              <Icons.X className="w-5 h-5" />
            </button>
          )}
        </div>
        <div className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-300 hidden md:block">
          {filtered.length} PROTOCOLS ACTIVE
        </div>
      </div>

      <div className="px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((pkg, idx) => (
            <ServiceCard
              key={`${pkg.name}-${idx}`}
              pkg={pkg}
              onClick={() => setSelectedTemplate(pkg)}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 opacity-30 border-2 border-dashed border-gray-300 rounded-sm">
            <Icons.HexagonQR size={80} className="mb-6 grayscale" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-gray-900">No Matching Service Protocols</span>
          </div>
        )}
      </div>
    </div>
  );
};
