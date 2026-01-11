
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { EstimateReport } from './components/EstimateReport';
import { ServiceLibrary } from './components/ServiceLibrary';
import AIEditAssist from './components/AIEditAssist';
import { QuoteData, BuildingData, ServiceComponent, ServicePackage } from './types';
import { LOGOS, Icons } from './constants';
import { SERVICE_TEMPLATES, ServiceTemplate } from './serviceData';
import { GoogleGenAI } from "@google/genai";

const INITIAL_DATA: QuoteData = {
  quoteNumber: 'EST-' + Math.floor(100 + Math.random() * 900),
  date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }).toUpperCase(),
  logoUrl: LOGOS.BLACK,
  headerBgUrl: '',
  logoX: 48,
  logoY: 48,
  logoWidth: 180,
  designSpecialist: 'Kara',
  billTo: {
    name: '',
    propertyName: '',
    address: ''
  },
  introText: "Multi-Party Aerial measurements have been confirmed via RHIVE AI. Your project is ready for manufacture and building code certification and compliance. This high-fidelity estimate incorporates performance-grade solutions tailored for longevity and structural integrity.",
  buildings: []
};

const App: React.FC = () => {
  const [data, setData] = useState<QuoteData>(INITIAL_DATA);
  const [activeTab, setActiveTab] = useState<'client' | 'buildings' | 'catalog'>('buildings');
  const [focusedPkgId, setFocusedPkgId] = useState<string | null>(null);
  const [addressSuggestions, setAddressSuggestions] = useState<string[]>([]);
  const [isSearchingAddress, setIsSearchingAddress] = useState(false);
  const [showAddressDropdown, setShowAddressDropdown] = useState(false);
  const [sessionTemplates, setSessionTemplates] = useState<ServiceTemplate[]>([]);

  const [sidebarWidth, setSidebarWidth] = useState(480);
  const [isResizing, setIsResizing] = useState(false);

  const [catalogCategory, setCatalogCategory] = useState<string | null>(null);
  const [catalogSearch, setCatalogSearch] = useState('');

  const [pkgImageInput, setPkgImageInput] = useState<{ [key: string]: string }>({});
  const [isGeneratingImg, setIsGeneratingImg] = useState<{ [key: string]: boolean }>({});

  const searchTimeoutRef = useRef<number>(null);

  const startResizing = useCallback(() => {
    setIsResizing(true);
  }, []);

  const stopResizing = useCallback(() => {
    setIsResizing(false);
  }, []);

  const resize = useCallback((e: MouseEvent) => {
    if (isResizing) {
      const newWidth = e.clientX;
      if (newWidth > 320 && newWidth < 800) {
        setSidebarWidth(newWidth);
      }
    }
  }, [isResizing]);

  useEffect(() => {
    window.addEventListener('mousemove', resize);
    window.addEventListener('mouseup', stopResizing);
    return () => {
      window.removeEventListener('mousemove', resize);
      window.removeEventListener('mouseup', stopResizing);
    };
  }, [resize, stopResizing]);

  const getMergedTemplates = () => {
    const map = new Map<string, ServiceTemplate>();
    SERVICE_TEMPLATES.forEach(t => map.set(t.name, t));
    sessionTemplates.forEach(t => map.set(t.name, t));
    return Array.from(map.values());
  };

  const allTemplates = getMergedTemplates();

  const smartCap = (val: string) => {
    if (!val) return val;
    return val.charAt(0).toUpperCase() + val.slice(1);
  };

  const updateSessionTemplate = (updated: ServiceTemplate) => {
    setSessionTemplates(prev => {
      const filtered = prev.filter(t => t.name !== updated.name);
      return [...filtered, updated];
    });
  };

  const fetchAddressSuggestions = async (query: string) => {
    if (!query || query.trim().length < 5) {
      setAddressSuggestions([]);
      return;
    }

    setIsSearchingAddress(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let latLng = undefined;
      try {
        const pos = await new Promise<GeolocationPosition>((res, rej) =>
          navigator.geolocation.getCurrentPosition(res, rej, { timeout: 2000 })
        );
        latLng = { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
      } catch (e) { }

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `Find 5 real physical addresses in the USA matching "${query}". Return them as a simple list. No markdown, no numbers, just the addresses. Focus on accuracy using Google Maps grounding.`,
        config: {
          tools: [{ googleMaps: {} }],
          ...(latLng ? { toolConfig: { retrievalConfig: { latLng } } } : {})
        },
      });

      const text = response.text || "";
      const lines = text.split('\n')
        .map(line => line.replace(/^[0-9.]+\s*/, '').replace(/^[*•-]\s*/, '').trim())
        .filter(line => line.length > 10 && (/\d/).test(line));

      setAddressSuggestions(lines.slice(0, 5));
    } catch (error) {
      console.error("Address lookup error:", error);
    } finally {
      setIsSearchingAddress(false);
    }
  };

  const updateClientField = (field: keyof QuoteData['billTo'], val: string) => {
    const finalVal = (field === 'name' || field === 'propertyName') ? smartCap(val) : val;
    setData(prev => ({ ...prev, billTo: { ...prev.billTo, [field]: finalVal } }));
    if (field === 'address') {
      if (searchTimeoutRef.current) window.clearTimeout(searchTimeoutRef.current);
      if (val.length >= 5) {
        searchTimeoutRef.current = window.setTimeout(() => fetchAddressSuggestions(val), 500);
      } else {
        setAddressSuggestions([]);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, field: 'logoUrl' | 'headerBgUrl') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setData(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const updateLogoData = (updates: Partial<QuoteData>) => {
    setData(prev => ({ ...prev, ...updates }));
  };

  const updateIntroText = (val: string) => {
    setData(prev => ({ ...prev, introText: smartCap(val) }));
  };

  const addBuilding = () => {
    const newBuilding: BuildingData = {
      id: Date.now().toString(),
      number: (data.buildings.length + 1).toString(),
      name: '',
      components: []
    };
    setData(prev => ({ ...prev, buildings: [...prev.buildings, newBuilding] }));
  };

  const removeBuilding = (id: string) => {
    setData(prev => ({ ...prev, buildings: prev.buildings.filter(b => b.id !== id) }));
  };

  const updateBuilding = (id: string, field: keyof BuildingData, val: string) => {
    setData(prev => ({
      ...prev,
      buildings: prev.buildings.map(b => b.id === id ? { ...b, [field]: smartCap(val) } : b)
    }));
  };

  const addComponent = (buildingId: string) => {
    const newComp: ServiceComponent = {
      id: Date.now().toString(),
      name: '',
      subtitle: '', // Initialize subtitle
      packages: [],
      costs: { material: 0, labor: 0, overhead: 0, profit: 0, totalOverride: 0 }
    };
    setData(prev => ({
      ...prev,
      buildings: prev.buildings.map(b => b.id === buildingId ? { ...b, components: [...b.components, newComp] } : b)
    }));
  };

  const removeComponent = (buildingId: string, compId: string) => {
    setData(prev => ({
      ...prev,
      buildings: prev.buildings.map(b => b.id === buildingId ? { ...b, components: b.components.filter(c => c.id !== compId) } : b)
    }));
  };

  const updateComponent = (buildingId: string, compId: string, field: keyof ServiceComponent, val: any) => {
    setData(prev => ({
      ...prev,
      buildings: prev.buildings.map(b => b.id === buildingId ? {
        ...b,
        components: b.components.map(c => c.id === compId ? { ...c, [field]: val } : c)
      } : b)
    }));
  };

  const updateComponentCost = (buildingId: string, compId: string, field: keyof ServiceComponent['costs'], val: number) => {
    setData(prev => ({
      ...prev,
      buildings: prev.buildings.map(b => b.id === buildingId ? {
        ...b,
        components: b.components.map(c => {
          if (c.id === compId) {
            return {
              ...c,
              costs: { ...c.costs, [field]: val }
            };
          }
          return c;
        })
      } : b)
    }));
  };

  const addPackage = (buildingId: string, compId: string) => {
    const newPkg: ServicePackage = {
      id: Date.now().toString(),
      name: '',
      description: '',
      notes: '',
      manufacturerWarranty: '',
      installerWarranty: '',
      variables: []
    };
    setData(prev => ({
      ...prev,
      buildings: prev.buildings.map(b => b.id === buildingId ? {
        ...b,
        components: b.components.map(c => c.id === compId ? { ...c, packages: [...c.packages, newPkg] } : c)
      } : b)
    }));
  };

  const removePackage = (buildingId: string, compId: string, pkgId: string) => {
    setData(prev => ({
      ...prev,
      buildings: prev.buildings.map(b => b.id === buildingId ? {
        ...b,
        components: b.components.map(c => c.id === compId ? { ...c, packages: c.packages.filter(p => p.id !== pkgId) } : c)
      } : b)
    }));
  };

  const updatePackageField = (buildingId: string, compId: string, pkgId: string, field: keyof ServicePackage, val: any) => {
    const finalVal = typeof val === 'string' && field !== 'customImage' ? smartCap(val) : val;
    setData(prev => ({
      ...prev,
      buildings: prev.buildings.map(b => b.id === buildingId ? {
        ...b,
        components: b.components.map(c => c.id === compId ? {
          ...c,
          packages: c.packages.map(p => p.id === pkgId ? { ...p, [field]: finalVal } : p)
        } : c)
      } : b)
    }));
  };

  const handleUpdatePackageField = (buildingId: string, compId: string, pkgId: string, field: keyof ServicePackage, val: any) => {
    updatePackageField(buildingId, compId, pkgId, field, val);
  };

  const handleTemplateSelect = (buildingId: string, compId: string, pkgId: string, template: ServiceTemplate) => {
    const isCustomBase = template.name === "CUSTOM SERVICE" || !SERVICE_TEMPLATES.find(t => t.name === template.name);
    const finalDescription = isCustomBase ? "" : template.description;

    setData(prev => ({
      ...prev,
      buildings: prev.buildings.map(b => b.id === buildingId ? {
        ...b,
        components: b.components.map(c => c.id === compId ? {
          ...c,
          packages: c.packages.map(p => p.id === pkgId ? {
            ...p,
            name: template.name,
            description: finalDescription,
            manufacturerWarranty: template.manufacturerWarranty,
            installerWarranty: template.installerWarranty,
            notes: template.notes || '',
          } : p)
        } : c)
      } : b)
    }));
    setFocusedPkgId(null);
  };

  const createCustomTemplate = (name: string): ServiceTemplate => ({
    name: smartCap(name),
    description: "",
    manufacturerWarranty: "Material Specific",
    installerWarranty: "RHIVE 1-Year Service Warranty",
    category: 'maintenance',
    notes: ""
  });

  const handlePackageImageInput = async (buildingId: string, compId: string, pkgId: string, val: string) => {
    setPkgImageInput(prev => ({ ...prev, [pkgId]: val }));

    if (val.match(/^(http|data:)/)) {
      updatePackageField(buildingId, compId, pkgId, 'customImage', val);
      setPkgImageInput(prev => ({ ...prev, [pkgId]: '' }));
    }
  };

  const handleGeneratePackageImage = async (buildingId: string, compId: string, pkgId: string) => {
    const prompt = pkgImageInput[pkgId];
    if (!prompt) return;

    setIsGeneratingImg(prev => ({ ...prev, [pkgId]: true }));
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: { parts: [{ text: prompt }] },
        config: { imageConfig: { aspectRatio: "3:2", imageSize: "1K" } }
      });

      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64String = part.inlineData.data;
          const mimeType = part.inlineData.mimeType || 'image/png';
          const imageUrl = `data:${mimeType};base64,${base64String}`;
          updatePackageField(buildingId, compId, pkgId, 'customImage', imageUrl);
          setPkgImageInput(prev => ({ ...prev, [pkgId]: '' }));
          break;
        }
      }
    } catch (e) { console.error(e); }
    finally { setIsGeneratingImg(prev => ({ ...prev, [pkgId]: false })); }
  };

  const handlePackagePaste = (e: React.ClipboardEvent, buildingId: string, compId: string, pkgId: string) => {
    const items = e.clipboardData.items;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf("image") !== -1) {
        const blob = items[i].getAsFile();
        if (blob) {
          const reader = new FileReader();
          reader.onload = () => updatePackageField(buildingId, compId, pkgId, 'customImage', reader.result as string);
          reader.readAsDataURL(blob);
          e.preventDefault();
          return;
        }
      }
    }
  };

  const handlePackageFileUpload = (e: React.ChangeEvent<HTMLInputElement>, buildingId: string, compId: string, pkgId: string) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => updatePackageField(buildingId, compId, pkgId, 'customImage', reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handlePrint = () => {
    const originalTitle = document.title;
    const clientName = data.billTo.name.replace(/[^a-z0-9]/gi, '_').toUpperCase() || 'CLIENT';
    const quoteNum = data.quoteNumber || 'DRAFT';
    document.title = `RHIVE_Quote_${quoteNum}_${clientName}`;
    window.print();
    setTimeout(() => { document.title = originalTitle; }, 100);
  };

  return (
    <div className="flex flex-col h-screen font-ui text-gray-900 overflow-hidden bg-[#f1f3f5]">
      {/* Fixed Header */}
      <nav className="no-print w-full bg-white border-b border-gray-200 px-6 py-3 shadow-sm z-50 flex-shrink-0">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <img src={LOGOS.BLACK} alt="RHIVE" className="h-8 w-auto" />
            <div className="h-4 w-[1px] bg-gray-200" />
            <div className="text-[10px] font-black tracking-widest uppercase text-gray-400">GG V3.5 QUOTE ENGINE</div>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={handlePrint} className="bg-black text-white px-6 py-2 text-[10px] font-black uppercase tracking-widest clip-chamfer hover:bg-rhive-pink transition-all shadow-lg active:scale-95">
              GENERATE PDF
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content Area - Flex Row */}
      <div className="flex flex-1 overflow-hidden relative">
        {/* Resizable Sidebar */}
        <aside
          className="no-print bg-[#0a0a0a] border-r border-gray-800 flex flex-col shadow-2xl z-20 overflow-hidden flex-shrink-0"
          style={{ width: `${sidebarWidth}px` }}
        >
          {/* Tabs */}
          <div className="p-1 border-b border-gray-800 flex gap-1 bg-[#111111] flex-shrink-0">
            {['client', 'buildings', 'catalog'].map(t => (
              <button key={t} onClick={() => setActiveTab(t as any)} className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest border-b-2 transition-all ${activeTab === t ? 'border-rhive-pink text-rhive-pink bg-[#1a1a1a] shadow-sm' : 'border-transparent text-gray-500 hover:text-gray-300'}`}>
                {t}
              </button>
            ))}
          </div>

          <div className="flex-grow overflow-y-auto p-4 space-y-6 pb-24 scrollbar-thin scrollbar-thumb-gray-800">
            {activeTab === 'client' && (
              <div className="space-y-4 animate-fade-in">
                {/* Client Details Form - Kept as is */}
                <section className="bg-[#111111] p-5 rounded-sm border border-gray-800 shadow-sm">
                  <label className="text-[9px] font-black uppercase text-gray-500 tracking-[0.2em] block mb-4">Quote Configuration</label>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <span className="text-[8px] font-bold text-gray-500 uppercase ml-1 block mb-1">Estimate Ref</span>
                      <input type="text" value={data.quoteNumber} onChange={(e) => setData(prev => ({ ...prev, quoteNumber: e.target.value }))} className="w-full bg-[#1a1a1a] border border-gray-800 p-2.5 text-xs font-bold text-white focus:border-rhive-pink outline-none font-mono" />
                    </div>
                    <div>
                      <span className="text-[8px] font-bold text-gray-500 uppercase ml-1 block mb-1">Issue Date</span>
                      <input type="text" value={data.date} onChange={(e) => setData(prev => ({ ...prev, date: e.target.value }))} className="w-full bg-[#1a1a1a] border border-gray-800 p-2.5 text-xs font-bold text-white focus:border-rhive-pink outline-none font-mono" />
                    </div>
                  </div>
                  <div>
                    <span className="text-[8px] font-bold text-gray-500 uppercase ml-1 block mb-2">Project Design Specialist</span>
                    <div className="flex gap-1 p-1 bg-[#1a1a1a] border border-gray-800 rounded-sm">
                      {['Kara', 'Michael'].map(s => (
                        <button
                          key={s}
                          onClick={() => setData(prev => ({ ...prev, designSpecialist: s as any }))}
                          className={`flex-1 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${data.designSpecialist === s ? 'bg-rhive-pink text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </section>

                <section className="space-y-4">
                  <div className="bg-[#111111] p-5 rounded-sm border border-gray-800 shadow-sm">
                    <label className="text-[9px] font-black uppercase text-gray-500 tracking-[0.2em] block mb-2">Primary Client</label>
                    <input type="text" placeholder="CLIENT NAME" value={data.billTo.name} onChange={(e) => updateClientField('name', e.target.value)} className="w-full bg-transparent border-b-2 border-rhive-pink p-3 text-lg font-black text-white focus:border-white outline-none uppercase placeholder:text-gray-700" />
                  </div>
                  {/* ... other client fields ... */}
                  <div className="bg-[#111111] p-5 rounded-sm border border-gray-800 shadow-sm relative">
                    <label className="text-[9px] font-black uppercase text-gray-500 tracking-[0.2em] block mb-2">Service Address Lookup</label>
                    <div className="relative">
                      <input type="text" placeholder="SEARCH PHYSICAL SITE ADDRESS..." value={data.billTo.address} autoComplete="off" onFocus={() => setShowAddressDropdown(true)} onBlur={() => setTimeout(() => setShowAddressDropdown(false), 200)} onChange={(e) => updateClientField('address', e.target.value)} className="w-full bg-[#1a1a1a] border border-gray-800 p-3 text-xs font-bold text-white focus:border-rhive-pink outline-none shadow-inner pr-10" />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                        {isSearchingAddress && <div className="w-3 h-3 border-2 border-rhive-pink/30 border-t-rhive-pink rounded-full animate-spin"></div>}
                        <svg className="w-4 h-4 text-rhive-pink/40" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                      </div>
                    </div>
                    {showAddressDropdown && addressSuggestions.length > 0 && (
                      <div className="absolute left-0 right-0 top-full mt-1 bg-[#1a1a1a] border-2 border-black z-[200] shadow-2xl overflow-hidden rounded-sm max-h-60 overflow-y-auto">
                        {addressSuggestions.map((addr, i) => (
                          <button key={`${addr}-${i}`} onMouseDown={(e) => { e.preventDefault(); updateClientField('address', addr); setShowAddressDropdown(false); setAddressSuggestions([]); }} className="w-full text-left p-3 text-[10px] font-bold text-gray-300 hover:bg-rhive-pink hover:text-white border-b border-gray-800 last:border-0 uppercase transition-colors flex items-center gap-3">
                            <svg className="w-3.5 h-3.5 flex-shrink-0 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                            <span className="truncate">{addr}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="bg-[#111111] p-5 rounded-sm border border-gray-800 shadow-sm">
                    <label className="text-[9px] font-black uppercase text-gray-500 tracking-[0.2em] block mb-2">Site Background Image</label>
                    <div className="flex flex-col gap-3">
                      <div className="relative group">
                        <input type="file" accept="image/*" onChange={(e) => handleFileUpload(e, 'headerBgUrl')} className="hidden" id="header-bg-upload" />
                        <label htmlFor="header-bg-upload" className="flex items-center justify-center gap-2 w-full py-3 bg-[#1a1a1a] border border-gray-800 border-dashed text-[10px] font-black text-gray-400 uppercase tracking-widest cursor-pointer hover:border-rhive-pink hover:text-rhive-pink transition-all"><Icons.Plus className="w-3 h-3" />{data.headerBgUrl ? 'Change Site Photo' : 'Upload Site Photo'}</label>
                      </div>
                      {data.headerBgUrl && (
                        <div className="relative w-full aspect-video rounded-sm overflow-hidden border border-gray-800">
                          <img src={data.headerBgUrl} className="w-full h-full object-cover" alt="Background Preview" />
                          <button onClick={() => setData(prev => ({ ...prev, headerBgUrl: '' }))} className="absolute top-2 right-2 bg-black/50 p-1 rounded-sm text-white hover:bg-red-500 transition-colors"><Icons.X className="w-3 h-3" /></button>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="bg-[#111111] p-5 rounded-sm border border-gray-800 shadow-sm">
                    <label className="text-[9px] font-black uppercase text-gray-500 tracking-[0.2em] block mb-2">Proposal Introductory Text</label>
                    <textarea rows={6} value={data.introText} onChange={(e) => updateIntroText(e.target.value)} className="w-full bg-[#1a1a1a] border border-gray-800 p-4 text-xs font-medium leading-relaxed text-white focus:border-rhive-pink outline-none resize-none shadow-inner italic rounded-sm" placeholder="Customize the certification message..." />
                  </div>
                </section>
              </div>
            )}

            {activeTab === 'buildings' && (
              <div className="space-y-6 animate-fade-in">
                {data.buildings.map(b => (
                  <div key={b.id} className="p-5 bg-[#111111] rounded-sm space-y-5 shadow-2xl relative border-l-4 border-rhive-pink">
                    <div className="flex justify-between items-center gap-4">
                      <div className="flex-1">
                        <label className="text-[8px] font-black uppercase text-rhive-pink tracking-[0.3em] block mb-2">Section Designation</label>
                        <textarea rows={1} className="w-full bg-[#1a1a1a] border-2 border-gray-800 p-3 font-black text-sm uppercase text-white outline-none shadow-lg resize-none whitespace-pre-wrap focus:border-rhive-pink transition-all placeholder:text-gray-800" placeholder="E.G. ROOF REPLACEMENT / ROOF REPAIR" value={b.name} onChange={(e) => updateBuilding(b.id, 'name', e.target.value)} />
                      </div>
                      <button onClick={() => removeBuilding(b.id)} className="p-2 text-gray-600 hover:text-red-500 transition-colors"><Icons.Trash className="w-4 h-4" /></button>
                    </div>

                    <div className="space-y-8">
                      {b.components.map(comp => {
                        const { material, labor, overhead, profit, totalOverride } = comp.costs;
                        const hasBreakdown = material > 0 || labor > 0 || overhead > 0 || profit > 0;
                        const compTotal = hasBreakdown ? (material + labor + overhead + profit) : (totalOverride || 0);

                        return (
                          <div key={comp.id} className="bg-[#1a1a1a]/50 border border-gray-800 p-5 rounded-sm space-y-5 shadow-inner relative group">
                            <div className="space-y-3">
                              <div className="flex justify-between items-center mb-1">
                                <label className="text-[8px] font-black text-white/40 uppercase tracking-[0.2em] block">Scope Inventory</label>
                                <button onClick={() => removeComponent(b.id, comp.id)} className="opacity-0 group-hover:opacity-100 transition-opacity text-gray-700 hover:text-red-500"><Icons.Trash className="w-3 h-3" /></button>
                              </div>

                              {/* Component Name & Group Tag Inputs */}
                              <div className="grid grid-cols-2 gap-4 mb-4">
                                <div>
                                  <span className="text-[8px] font-bold text-gray-500 uppercase ml-1 block mb-1">Service Title</span>
                                  <input
                                    type="text"
                                    placeholder="e.g. ROOF REPLACEMENT"
                                    className="w-full bg-[#1a1a1a] border border-gray-800 p-2.5 text-[10px] font-black text-white focus:border-rhive-pink outline-none uppercase tracking-wide"
                                    value={comp.name || ''}
                                    onChange={(e) => updateComponent(b.id, comp.id, 'name', e.target.value)}
                                  />
                                </div>
                                <div>
                                  <span className="text-[8px] font-bold text-gray-500 uppercase ml-1 block mb-1">Service Subtitle</span>
                                  <input
                                    type="text"
                                    placeholder="e.g. PRIMARY SYSTEM"
                                    className="w-full bg-[#1a1a1a] border border-gray-800 p-2.5 text-[10px] font-black text-white focus:border-rhive-pink outline-none uppercase tracking-wide"
                                    value={comp.subtitle || ''}
                                    onChange={(e) => updateComponent(b.id, comp.id, 'subtitle', e.target.value)}
                                  />
                                </div>
                              </div>

                              {comp.packages.map(p => (
                                <div key={p.id} className="bg-[#111111] p-4 rounded-sm border border-gray-800 shadow-lg relative group overflow-visible space-y-6">
                                  <div className="flex justify-between items-start">
                                    <div className="flex-1 relative">
                                      <input placeholder="Service Definition (Search...)" className="w-full text-[11px] font-black uppercase bg-[#1a1a1a] p-2 border border-gray-800 text-white outline-none focus:border-rhive-pink shadow-inner transition-all" value={p.name} onFocus={() => setFocusedPkgId(p.id)} onBlur={() => setTimeout(() => setFocusedPkgId(null), 250)} onChange={(e) => updatePackageField(b.id, comp.id, p.id, 'name', e.target.value)} />
                                      {focusedPkgId === p.id && (
                                        <div className="absolute top-full left-0 w-full bg-[#1a1a1a] border-2 border-black z-[100] mt-2 shadow-2xl max-h-56 overflow-y-auto">
                                          {p.name.length > 2 && !allTemplates.find(t => t.name.toLowerCase() === p.name.toLowerCase()) && (
                                            <button
                                              onClick={() => {
                                                const newTmpl = createCustomTemplate(p.name);
                                                handleTemplateSelect(b.id, comp.id, p.id, newTmpl);
                                                updateSessionTemplate(newTmpl);
                                              }}
                                              className="w-full text-left p-3 text-[10px] font-black text-rhive-pink bg-black hover:bg-rhive-pink hover:text-white border-b border-gray-800 uppercase transition-colors"
                                            >
                                              + Create New Service: {smartCap(p.name)}
                                            </button>
                                          )}
                                          {allTemplates.filter(t => t.name.toLowerCase().includes(p.name.toLowerCase())).map(t => {
                                            const img = t.imageUrl || (t.photos && t.photos[0]);
                                            return (
                                              <button key={t.name} onClick={() => handleTemplateSelect(b.id, comp.id, p.id, t)} className="w-full text-left p-2 flex items-center gap-3 hover:bg-rhive-pink group border-b border-gray-800 last:border-0 transition-colors">
                                                <div className="w-8 h-8 bg-gray-800 rounded-sm overflow-hidden shrink-0 border border-gray-700">
                                                  {img ? <img src={img} className="w-full h-full object-cover" alt="" /> : <div className="w-full h-full flex items-center justify-center text-gray-500 text-[6px]">N/A</div>}
                                                </div>
                                                <div className="min-w-0">
                                                  <div className="text-[10px] font-black text-white group-hover:text-white uppercase truncate">{t.name}</div>
                                                  <div className="text-[8px] font-bold text-gray-500 group-hover:text-white/80 uppercase truncate">{t.category}</div>
                                                </div>
                                              </button>
                                            )
                                          })}
                                        </div>
                                      )}
                                    </div>
                                    <button onClick={() => removePackage(b.id, comp.id, p.id)} className="text-gray-700 hover:text-red-500 ml-3 p-1"><Icons.Trash className="w-4 h-4" /></button>
                                  </div>

                                  {/* Image Asset Control */}
                                  <div className="bg-[#1a1a1a] p-3 rounded-sm border border-gray-800">
                                    <div className="flex justify-between items-center mb-2">
                                      <label className="text-[8px] font-black uppercase text-gray-500 tracking-[0.2em]">Package Asset (Photo/Render)</label>
                                      <span className="text-[7px] font-bold text-gray-600 uppercase">Rec. Ratio 3:2</span>
                                    </div>

                                    <div className="flex gap-2 mb-2">
                                      <input
                                        type="text"
                                        placeholder="Paste URL, Image (Ctrl+V) or Describe for AI..."
                                        className="w-full bg-[#111111] p-2 text-[10px] text-white border border-gray-700 focus:border-rhive-pink outline-none placeholder:text-gray-600 rounded-sm"
                                        value={pkgImageInput[p.id] || ''}
                                        onChange={(e) => handlePackageImageInput(b.id, comp.id, p.id, e.target.value)}
                                        onPaste={(e) => handlePackagePaste(e, b.id, comp.id, p.id)}
                                      />
                                      <div className="flex gap-1 shrink-0">
                                        <input type="file" id={`file-upload-${p.id}`} className="hidden" accept="image/*" onChange={(e) => handlePackageFileUpload(e, b.id, comp.id, p.id)} />
                                        <label htmlFor={`file-upload-${p.id}`} className="bg-[#222] text-gray-400 p-2 border border-gray-700 hover:border-rhive-pink hover:text-white cursor-pointer rounded-sm flex items-center justify-center">
                                          <Icons.Plus className="w-3 h-3" />
                                        </label>
                                        <button
                                          onClick={() => handleGeneratePackageImage(b.id, comp.id, p.id)}
                                          disabled={!pkgImageInput[p.id]}
                                          className="bg-rhive-pink text-white px-3 py-1 text-[9px] font-black uppercase tracking-wider hover:bg-white hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed rounded-sm"
                                        >
                                          {isGeneratingImg[p.id] ? '...' : (pkgImageInput[p.id]?.match(/^(http|data:)/) ? 'Add' : 'Gen')}
                                        </button>
                                      </div>
                                    </div>

                                    {p.customImage && (
                                      <div className="relative w-full aspect-[3/2] bg-black rounded-sm overflow-hidden border border-gray-800 group/img">
                                        <img src={p.customImage} alt="Package Asset" className="w-full h-full object-cover opacity-80" />
                                        <button
                                          onClick={() => updatePackageField(b.id, comp.id, p.id, 'customImage', undefined)}
                                          className="absolute top-1 right-1 bg-black/70 text-white p-1 hover:bg-red-500 rounded-sm opacity-0 group-hover/img:opacity-100 transition-opacity"
                                        >
                                          <Icons.X className="w-3 h-3" />
                                        </button>
                                      </div>
                                    )}
                                  </div>

                                  <AIEditAssist
                                    label="Formal Scope Description"
                                    placeholder="Detailed technical description..."
                                    value={p.description}
                                    type="description"
                                    onChange={(val) => handleUpdatePackageField(b.id, comp.id, p.id, 'description', val)}
                                  />

                                  <AIEditAssist
                                    label="Scope Notations (Bullets)"
                                    placeholder="Add specific bulleted repair items..."
                                    value={p.notes}
                                    type="notes"
                                    onChange={(val) => handleUpdatePackageField(b.id, comp.id, p.id, 'notes', val)}
                                  />

                                  <div className="grid grid-cols-2 gap-4">
                                    <AIEditAssist
                                      label="Manufacturer Terms"
                                      placeholder="Manufacturer Warranty..."
                                      value={p.manufacturerWarranty}
                                      type="warranty"
                                      onChange={(val) => handleUpdatePackageField(b.id, comp.id, p.id, 'manufacturerWarranty', val)}
                                    />
                                    <AIEditAssist
                                      label="Installer Terms"
                                      placeholder="Installer Warranty..."
                                      value={p.installerWarranty}
                                      type="warranty"
                                      onChange={(val) => handleUpdatePackageField(b.id, comp.id, p.id, 'installerWarranty', val)}
                                    />
                                  </div>
                                </div>
                              ))}
                              <button onClick={() => addPackage(b.id, comp.id)} className="w-full py-2 border border-dashed border-gray-800 text-gray-500 text-[9px] font-black uppercase tracking-widest hover:border-rhive-pink hover:text-rhive-pink transition-all bg-transparent active:scale-95">+ Add Scope Item</button>
                            </div>

                            <div className="bg-[#111111] p-5 rounded-sm border border-gray-800 space-y-4 shadow-2xl">
                              <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                                <label className="text-[10px] font-black text-rhive-pink uppercase tracking-[0.2em]">Investment Summary</label>
                                <span className="text-white font-mono font-black text-sm">${compTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                              </div>
                              <div className="grid grid-cols-5 gap-3">
                                <div className="col-span-2">
                                  <span className="text-[8px] font-black text-white uppercase block mb-1">Total Override</span>
                                  <div className="relative">
                                    <span className="absolute left-2 top-1/2 -translate-y-1/2 text-rhive-pink font-bold text-xs">$</span>
                                    <input type="number" step="0.01" className="w-full bg-[#1a1a1a] p-2 pl-5 text-white font-mono font-black text-sm border border-gray-800 focus:border-rhive-pink outline-none shadow-inner" placeholder="0.00" value={totalOverride || ''} onChange={(e) => updateComponentCost(b.id, comp.id, 'totalOverride', parseFloat(e.target.value) || 0)} />
                                  </div>
                                </div>
                                <div className="col-span-3 grid grid-cols-2 gap-2">
                                  {['material', 'labor', 'overhead', 'profit'].map((f) => (
                                    <div key={f} className="flex flex-col">
                                      <span className="text-[8px] font-black text-white uppercase tracking-tighter mb-1 truncate">{f}</span>
                                      <div className="relative">
                                        <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-rhive-pink font-bold text-[10px]">$</span>
                                        <input type="number" step="0.01" className="w-full bg-[#1a1a1a] border border-gray-800 p-1 pl-4 text-[11px] text-white font-bold font-mono outline-none focus:border-rhive-pink shadow-inner" value={(comp.costs as any)[f] || ''} onChange={(e) => updateComponentCost(b.id, comp.id, f as any, parseFloat(e.target.value) || 0)} />
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                      <button onClick={() => addComponent(b.id)} className="w-full py-4 bg-rhive-pink text-white text-[11px] font-black uppercase tracking-[0.3em] clip-chamfer hover:bg-white hover:text-black transition-all shadow-pink-glow active:scale-95">+ Initialize Component Section</button>
                    </div>
                  </div>
                ))}
                <button onClick={addBuilding} className="w-full py-5 bg-[#111111] text-gray-400 text-[11px] font-black uppercase tracking-[0.3em] clip-chamfer hover:bg-rhive-pink hover:text-white transition-all shadow-2xl active:scale-95 border border-gray-800">+ ADD BUILDING SECTOR</button>
              </div>
            )}

            {/* Catalog tab remains unchanged */}
            {activeTab === 'catalog' && (
              <div className="space-y-4 animate-fade-in">
                <div className="bg-[#111111] p-5 rounded-sm border border-gray-800 shadow-sm mb-4">
                  <label className="text-[9px] font-black uppercase text-gray-500 tracking-[0.2em] block mb-2">Service Library Navigation</label>
                  <p className="text-[10px] text-gray-400 font-report italic leading-relaxed">
                    Review official service protocols and their pre-defined technical scope of work. Use these templates to ensure manufacturer compliance.
                  </p>
                </div>
                <div className="flex flex-col gap-2">
                  <div onClick={() => setCatalogCategory(null)} className={`flex items-center gap-3 p-3 border rounded-sm transition-all cursor-pointer group ${catalogCategory === null ? 'bg-rhive-pink border-rhive-pink shadow-pink-glow-sm' : 'bg-[#111111] border-gray-800 hover:border-rhive-pink'}`}>
                    <div className={`w-2 h-2 rotate-45 ${catalogCategory === null ? 'bg-white' : 'bg-rhive-pink'}`} />
                    <span className={`text-[10px] font-black uppercase tracking-widest ${catalogCategory === null ? 'text-white' : 'text-white group-hover:text-rhive-pink'}`}>ALL SERVICES</span>
                  </div>
                  {['roofing', 'membrane', 'gutter', 'maintenance', 'addon'].map(cat => (
                    <div key={cat} onClick={() => setCatalogCategory(cat)} className={`flex items-center gap-3 p-3 border rounded-sm transition-all cursor-pointer group ${catalogCategory === cat ? 'bg-rhive-pink border-rhive-pink shadow-pink-glow-sm' : 'bg-[#111111] border-gray-800 hover:border-rhive-pink'}`}>
                      <div className={`w-2 h-2 rotate-45 ${catalogCategory === cat ? 'bg-white' : 'bg-rhive-pink'}`} />
                      <span className={`text-[10px] font-black uppercase tracking-widest ${catalogCategory === cat ? 'text-white' : 'text-white group-hover:text-rhive-pink'}`}>{cat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          <div className="p-3 bg-[#000000] text-[8px] text-gray-600 font-black tracking-[0.5em] text-center border-t border-gray-900 uppercase mt-auto flex-shrink-0">RHIVE CORE ENGINE v3.5</div>
        </aside>

        {/* Resize Handle */}
        <div
          className="no-print w-[4px] bg-rhive-pink/20 hover:bg-rhive-pink cursor-col-resize z-30 transition-colors flex-shrink-0"
          onMouseDown={startResizing}
        />

        {/* Main Stage (Scrollable) */}
        <main className="flex-grow bg-[#e9ecef] overflow-y-auto p-12 print:p-0 print:overflow-visible">
          <div className={`${activeTab === 'catalog' ? 'w-full px-0' : 'max-w-[8.5in] mx-auto'} shadow-2xl print:shadow-none bg-white origin-top border border-gray-200 transition-all duration-300`}>
            {activeTab === 'catalog' ? (
              <ServiceLibrary category={catalogCategory} onCategoryChange={setCatalogCategory} search={catalogSearch} onSearchChange={setCatalogSearch} templates={allTemplates} onUpdateTemplate={updateSessionTemplate} />
            ) : (
              <EstimateReport data={data} onUpdateLogo={updateLogoData} />
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
