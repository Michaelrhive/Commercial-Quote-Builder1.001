
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Icons } from '../constants';

interface AIEditAssistProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  type: 'description' | 'notes';
  placeholder?: string;
}

const AIEditAssist: React.FC<AIEditAssistProps> = ({ label, value, onChange, type, placeholder }) => {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [tone, setTone] = useState('Professional');
  const [refinement, setRefinement] = useState('');
  const [isRefining, setIsRefining] = useState(false);

  const handleOptimize = async () => {
    if (!value.trim()) return;
    setIsOptimizing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const brandVoiceRules = `
      BRAND VOICE & STYLE RULES:
      - TONE: High-Energy, Direct, Assertive, Positive.
      - PROHIBITED WORDS: Do NOT use "just", "only", "simply", "merely", "maybe", "possibly".
      - NO HEDGING: Avoid "I guess", "sort of", "kind of", "almost".
      - ASSERTIVENESS: Start sentences with strong affirmative statements. Use active voice.
      - VALUES: Express inherent value without fillers or uncertainty markers.
      - CONTEXT: High-end commercial roofing for RHIVE Construction.
      `;

      const typeSpecificInstructions = type === 'notes' 
        ? `TASK: Act as a technical quote parser. The input may contain raw spreadsheet data or list items.
           
           PARSING RULES:
           1. FILTER: Ignore any lines where the value is 0, FALSE, "N/A", or empty.
           2. INCLUSION: Keep items where the value is TRUE, a number > 0, or descriptive text.
           3. FORMATTING: Return a clean bulleted list using the asterisk (*) symbol.
           4. STRUCTURE: Use "Item Name: Value" format. If the value is "TRUE", just list the "Item Name".
           
           CLEANUP RULES:
           1. Remove technical suffixes like (SQ), (LF), (EA), (IN).
           2. Format all Item Names into Title Case and readable English.
           3. MAP TECHNICAL IDs: If you see IDs like "INSUL-0.25-1", convert them to human-readable names like "1/4\" Fanfold Insulation".
           4. Ensure the list is highly readable for a commercial client.
           
           Return ONLY the bulleted list. No preamble.`
        : `TASK: Optimize a formal scope description.
           - Provide a single, short, professional paragraph.
           - Be authoritative and clear. 
           - Start with a strong "Why" or core value proposition.`;

      const prompt = `You are the lead technical writer for RHIVE Construction. 
      Optimize the following "${label}" content.
      
      CURRENT TEXT: "${value}"
      
      ${brandVoiceRules}
      ${typeSpecificInstructions}
      
      Return ONLY the optimized text. No preamble.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      setSuggestion(response.text?.trim() || "");
    } catch (error) {
      console.error("AI Optimization failed:", error);
    } finally {
      setIsOptimizing(false);
    }
  };

  const handleRefine = async () => {
    if (!suggestion || !refinement.trim()) return;
    setIsRefining(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Current suggestion: "${suggestion}"
      User refinement request: "${refinement}"
      
      Rules:
      - Maintain RHIVE's High-Energy, Assertive tone.
      - Strictly avoid diminishing words (just, only, simply).
      - If "Scope Notations", keep as a bulleted technical list (* Item Name: Value).
      - Ensure Item names are Title Case and professional.
      - Return ONLY the refined text. No preamble.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      setSuggestion(response.text?.trim() || "");
      setRefinement('');
    } catch (error) {
      console.error("AI Refinement failed:", error);
    } finally {
      setIsRefining(false);
    }
  };

  const useSuggestion = () => {
    if (suggestion) {
      onChange(suggestion);
      setSuggestion(null);
    }
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="flex flex-col gap-2">
        <div className="flex justify-between items-center">
          <h5 className="text-[10px] font-black uppercase text-rhive-pink tracking-widest leading-none">Description & Action</h5>
        </div>
        
        <div className="space-y-1">
          <label className="text-[9px] font-black text-gray-500 uppercase tracking-widest block ml-1">{label}</label>
          <div className="relative group">
            <textarea
              rows={suggestion ? 2 : 4}
              placeholder={placeholder || "Paste raw list data or technical notes here..."}
              className="w-full text-[11px] bg-[#1a1a1a] p-3 border border-gray-800 text-white outline-none focus:border-rhive-pink resize-y shadow-inner transition-all placeholder:text-gray-700 leading-relaxed rounded-sm font-report italic"
              value={value}
              onChange={(e) => onChange(e.target.value)}
            />
            {value && (
              <button 
                onClick={() => onChange('')} 
                className="absolute right-2 top-2 text-gray-600 hover:text-white transition-colors"
              >
                <Icons.X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 mt-1">
          <div className="relative">
            <select 
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="bg-[#1a1a1a] border border-gray-800 text-[10px] font-black text-white px-3 py-1.5 rounded-sm outline-none focus:border-rhive-pink appearance-none pr-8 cursor-pointer uppercase tracking-tighter"
            >
              <option>Professional</option>
              <option>Concise</option>
              <option>Technical</option>
              <option>Persuasive</option>
            </select>
            <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-3 h-3 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          
          <button 
            onClick={handleOptimize}
            disabled={isOptimizing || !value.trim()}
            className="flex items-center gap-2 bg-[#1a1a1a] border border-gray-800 hover:border-rhive-pink text-white px-4 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all rounded-sm disabled:opacity-50 group shadow-lg"
          >
            <Icons.Sparkles className={`w-3 h-3 group-hover:text-rhive-pink ${isOptimizing ? 'animate-pulse' : ''}`} />
            {isOptimizing ? 'Parsing...' : 'Optimize'}
          </button>
        </div>
      </div>

      {suggestion && (
        <div className="bg-[#0f0f0f] border-2 border-rhive-pink/50 p-6 rounded-sm space-y-5 shadow-pink-glow-sm relative animate-slide-up ring-8 ring-rhive-pink/5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Icons.Sparkles className="w-3.5 h-3.5 text-rhive-pink" />
                <span className="text-[11px] font-black text-rhive-pink uppercase tracking-[0.3em]">Parsed Result</span>
              </div>
              <button 
                onClick={() => setSuggestion(null)} 
                className="text-[10px] font-black text-gray-500 hover:text-white uppercase tracking-widest transition-colors"
              >
                Discard
              </button>
            </div>
            
            <button 
              onClick={useSuggestion} 
              className="bg-rhive-pink text-white px-5 py-2 text-[10px] font-black uppercase tracking-widest rounded-sm flex items-center gap-2.5 hover:bg-white hover:text-rhive-pink transition-all shadow-lg group active:scale-95"
            >
              <Icons.Check className="w-3.5 h-3.5 text-current group-hover:scale-110 transition-transform" />
              Use Result
            </button>
          </div>

          <div className="bg-[#050505] p-5 border border-gray-800 rounded-sm text-[12px] text-gray-200 leading-relaxed font-report italic whitespace-pre-wrap shadow-inner border-l-4 border-l-rhive-pink/30">
            {suggestion}
          </div>

          <div className="space-y-3 pt-3 border-t border-gray-800/40">
            <span className="text-[9px] font-black text-gray-600 uppercase tracking-widest block ml-1">Further Refinement</span>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="e.g., 'Only show items with weights' or 'Format as bold'"
                className="flex-grow bg-[#050505] border border-gray-800 p-3 text-[11px] text-white outline-none focus:border-rhive-pink italic rounded-sm transition-all placeholder:text-gray-700"
                value={refinement}
                onChange={(e) => setRefinement(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleRefine()}
              />
              <button 
                onClick={handleRefine}
                disabled={isRefining || !refinement.trim()}
                className="bg-[#1a1a1a] border border-gray-800 hover:border-rhive-pink text-white px-5 py-1.5 flex items-center gap-2.5 text-[10px] font-black uppercase tracking-widest rounded-sm disabled:opacity-50 transition-all group shadow-md"
              >
                <Icons.MagicWand className={`w-3.5 h-3.5 group-hover:text-rhive-pink ${isRefining ? 'animate-spin' : ''}`} />
                Refine
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AIEditAssist;
