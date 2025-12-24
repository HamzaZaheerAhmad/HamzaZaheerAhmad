
import React, { useState } from 'react';
import BannerPreview from './components/BannerPreview';
import { BannerConfig } from './types';

const App: React.FC = () => {
  const [config, setConfig] = useState<BannerConfig>({
    title: 'Senior Software Architect',
    subtitle: 'Plan • Code • Build • Cloud • Ecosystem',
    primaryColor: '#FBBF24', // Amber 400
    secondaryColor: '#0f172a', // Slate 900
    accentColor: '#ffffff',
    showGrid: true,
    showIsometric: true,
    showAngleCut: true,
    iconOpacity: 1 
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setConfig(prev => ({
      ...prev,
      [name]: val
    }));
  };

  const handleSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setConfig(prev => ({
      ...prev,
      [name]: parseFloat(value)
    }));
  };

  const handleDownload = () => {
    window.print();
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#f3f4f6] p-4 md:p-10">
      {/* Header */}
      <div className="w-full max-w-7xl mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-5">
            <div className="p-4 bg-slate-900 rounded-[1.5rem] shadow-2xl">
                <svg className="w-8 h-8 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86 1.43l-1.273.955a11 11 0 01-4.568-4.568l.955-1.273a6 6 0 001.43-3.86l-.477-2.387a2 2 0 00-.547-1.022L7.033 2.5a2 2 0 00-2.828 0L2.5 4.207a2 2 0 00-.586 1.414 10 10 0 0010 10 2 2 0 001.414-.586l1.707-1.707a2 2 0 000-2.828l-1.707-1.707z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            </div>
            <div>
                <h1 className="text-3xl font-outfit font-black text-slate-800 tracking-tighter leading-none">MICROSOFT ECOSYSTEM STUDIO</h1>
                <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.3em] mt-2">Azure • .NET • Professional Banners</p>
            </div>
        </div>
        <button 
          onClick={handleDownload}
          className="bg-slate-900 hover:bg-slate-800 text-white px-10 py-4 rounded-2xl font-black transition-all shadow-2xl active:scale-95 flex items-center gap-3 border-b-4 border-slate-700"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          SAVE DESIGN
        </button>
      </div>

      {/* Preview Section */}
      <div className="w-full max-w-7xl mb-12">
        <div className="bg-white rounded-[3rem] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] overflow-hidden border-4 border-white">
            <div className="p-6 bg-slate-50/90 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-5">
                    <div className="flex gap-2.5">
                        <div className="w-4 h-4 rounded-full bg-slate-200" />
                        <div className="w-4 h-4 rounded-full bg-slate-200" />
                        <div className="w-4 h-4 rounded-full bg-slate-200" />
                    </div>
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest">1584 x 396 Pro Canvas</span>
                </div>
            </div>
            <div className="p-4 md:p-14 overflow-x-auto flex justify-center bg-slate-100/30">
                <div className="min-w-[1100px] w-full max-w-[1584px] shadow-2xl rounded-3xl overflow-hidden ring-12 ring-white">
                    <BannerPreview config={config} />
                </div>
            </div>
        </div>
      </div>

      {/* Controls Grid */}
      <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-10">
        
        {/* Step 1: Identity */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-50">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-lg shadow-slate-200">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Profile Identity</h3>
          </div>
          <div className="space-y-8">
            <div>
              <label className="block text-[10px] font-black text-slate-500 mb-3 uppercase tracking-widest">Main Role / Title</label>
              <input 
                type="text" 
                name="title" 
                value={config.title} 
                onChange={handleChange}
                className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-amber-400 focus:outline-none transition-all font-outfit font-black text-slate-800 text-lg"
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-500 mb-3 uppercase tracking-widest">Technology Stack</label>
              <input 
                type="text" 
                name="subtitle" 
                value={config.subtitle} 
                onChange={handleChange}
                className="w-full px-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-amber-400 focus:outline-none transition-all font-outfit font-bold text-slate-600"
              />
            </div>
          </div>
        </div>

        {/* Step 2: System Dynamics */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-50">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 flex items-center justify-center text-slate-900 shadow-lg shadow-amber-100">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
            </div>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">System Dynamics</h3>
          </div>
          <div className="space-y-4">
            <label className="flex items-center p-5 rounded-3xl bg-slate-50/80 hover:bg-white hover:shadow-lg transition-all cursor-pointer group border-2 border-transparent hover:border-amber-200">
              <input type="checkbox" name="showAngleCut" checked={config.showAngleCut} onChange={handleChange} className="w-6 h-6 accent-amber-500 rounded-lg" />
              <span className="ml-5 text-slate-700 font-black text-xs uppercase tracking-widest">Diagonal Split</span>
            </label>
            <label className="flex items-center p-5 rounded-3xl bg-slate-50/80 hover:bg-white hover:shadow-lg transition-all cursor-pointer group border-2 border-transparent hover:border-amber-200">
              <input type="checkbox" name="showIsometric" checked={config.showIsometric} onChange={handleChange} className="w-6 h-6 accent-amber-500 rounded-lg" />
              <span className="ml-5 text-slate-700 font-black text-xs uppercase tracking-widest">Active Gears</span>
            </label>
            <label className="flex items-center p-5 rounded-3xl bg-slate-50/80 hover:bg-white hover:shadow-lg transition-all cursor-pointer group border-2 border-transparent hover:border-amber-200">
              <input type="checkbox" name="showGrid" checked={config.showGrid} onChange={handleChange} className="w-6 h-6 accent-amber-500 rounded-lg" />
              <span className="ml-5 text-slate-700 font-black text-xs uppercase tracking-widest">System Grid</span>
            </label>
          </div>
        </div>

        {/* Step 3: Color Palette */}
        <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-50">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-10 h-10 rounded-2xl bg-rose-500 flex items-center justify-center text-white shadow-lg shadow-rose-100">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343" /></svg>
            </div>
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Brand Themes</h3>
          </div>
          <div className="space-y-6">
            <div className="flex flex-wrap gap-5 justify-center">
                {[
                    { p: '#FBBF24', s: '#0f172a', n: 'Industrial Gold' },
                    { p: '#F8FAFC', s: '#0078D4', n: 'Pure Cloud' },
                    { p: '#FF9900', s: '#232F3E', n: 'Amber Ecosystem' }
                ].map((preset) => (
                    <button 
                        key={preset.n}
                        onClick={() => setConfig(prev => ({...prev, primaryColor: preset.p, secondaryColor: preset.s}))}
                        className="w-16 h-16 rounded-[1.25rem] border-4 border-white shadow-2xl transition-transform hover:scale-110 active:rotate-6"
                        style={{ background: `linear-gradient(135deg, ${preset.p} 50%, ${preset.s} 50%)` }}
                    />
                ))}
            </div>
            <div className="pt-6 border-t-2 border-slate-50 flex flex-col gap-4">
                <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Primary</span>
                    <input type="color" name="primaryColor" value={config.primaryColor} onChange={handleChange} className="w-10 h-10 cursor-pointer rounded-lg overflow-hidden border-none" />
                </div>
                <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Accent</span>
                    <input type="color" name="secondaryColor" value={config.secondaryColor} onChange={handleChange} className="w-10 h-10 cursor-pointer rounded-lg overflow-hidden border-none" />
                </div>
            </div>
          </div>
        </div>

      </div>

      <footer className="mt-24 text-slate-400 text-[11px] font-black tracking-[0.5em] uppercase pb-20 opacity-40 text-center">
        Powered by Microsoft Tech Community • Pro Quality 1584x396 Standard
      </footer>
    </div>
  );
};

export default App;
