
import React from 'react';
import { BannerConfig } from '../types';
import { 
  AzureIcon, DotNetIcon, ReactIcon, CSharpIcon, AngularIcon, 
  GitHubIcon, GearIcon, CloudIcon, FunctionsIcon, MicrosoftIcon 
} from './Icons';

interface BannerPreviewProps {
  config: BannerConfig;
}

const BannerPreview: React.FC<BannerPreviewProps> = ({ config }) => {
  const {
    title,
    subtitle,
    primaryColor,
    secondaryColor,
    accentColor,
    showGrid,
    showIsometric,
    showAngleCut,
    iconOpacity
  } = config;

  return (
    <div 
      id="banner-canvas"
      className="relative overflow-hidden w-full h-full shadow-2xl border border-slate-200 bg-white"
      style={{
        width: '1584px',
        height: '396px',
        maxWidth: '100%',
        aspectRatio: '4 / 1'
      }}
    >
      {/* Primary Background (Left) */}
      <div 
        className="absolute inset-0 transition-colors duration-500"
        style={{ backgroundColor: primaryColor }}
      />

      {/* Angle Cut Secondary Background (Right) */}
      {showAngleCut && (
        <div 
          className="absolute inset-0 transition-all duration-500 shadow-[-20px_0_40px_rgba(0,0,0,0.15)]"
          style={{ 
            backgroundColor: secondaryColor,
            clipPath: 'polygon(55% 0%, 100% 0%, 100% 100%, 30% 100%)'
          }}
        />
      )}

      {/* Grid Overlay on Right Side */}
      {showGrid && (
        <div 
          className="absolute inset-0 opacity-[0.05] pointer-events-none" 
          style={{ 
            backgroundImage: `linear-gradient(${accentColor} 1px, transparent 1px), linear-gradient(90deg, ${accentColor} 1px, transparent 1px)`, 
            backgroundSize: '32px 32px',
            clipPath: showAngleCut ? 'polygon(55% 0%, 100% 0%, 100% 100%, 30% 100%)' : 'none'
          }} 
        />
      )}

      {/* Background Gears */}
      {showIsometric && (
        <div className="absolute top-0 right-0 w-1/3 h-full pointer-events-none overflow-hidden opacity-10">
            <GearIcon className="absolute -top-12 -right-12 w-64 h-64 text-white animate-[spin_30s_linear_infinite]" />
            <GearIcon className="absolute top-1/4 -right-16 w-32 h-32 text-white animate-[spin_20s_linear_infinite_reverse]" />
            <GearIcon className="absolute bottom-[-20px] right-32 w-48 h-48 text-white animate-[spin_15s_linear_infinite]" />
        </div>
      )}

      {/* Non-Linear Flow Chart with SVG Arrows */}
      <div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-end pr-16 pl-[35%]">
        <div className="relative w-full h-[320px]">
            {/* SVG Connector Lines and Arrows */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 1000 320" preserveAspectRatio="none">
                <defs>
                    <marker id="arrowhead-white" markerWidth="8" markerHeight="6" refX="8" refY="3" orient="auto">
                        <path d="M0 0 L8 3 L0 6 Z" fill="white" opacity="0.6" />
                    </marker>
                </defs>
                {/* Dynamic non-linear path */}
                <path d="M80 80 C 150 200, 200 220, 300 130" stroke="white" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.3" fill="none" markerEnd="url(#arrowhead-white)" />
                <path d="M300 130 C 400 60, 450 60, 520 100" stroke="white" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.3" fill="none" markerEnd="url(#arrowhead-white)" />
                <path d="M520 100 C 600 200, 650 220, 750 140" stroke="white" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.3" fill="none" markerEnd="url(#arrowhead-white)" />
                <path d="M750 140 C 850 80, 880 100, 930 110" stroke="white" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.3" fill="none" markerEnd="url(#arrowhead-white)" />
                
                {/* Secondary decorative lines */}
                <circle cx="80" cy="80" r="4" fill="white" opacity="0.2" />
                <circle cx="300" cy="130" r="4" fill="white" opacity="0.2" />
                <circle cx="520" cy="100" r="4" fill="white" opacity="0.2" />
                <circle cx="750" cy="140" r="4" fill="white" opacity="0.2" />
            </svg>

            {/* Step 1: PLAN (GitHub) */}
            <div className="absolute top-[50px] left-[40px] flex flex-col items-center">
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl">
                    <GitHubIcon className="w-10 h-10 text-white" />
                </div>
                <span className="mt-2 text-[9px] font-black text-white/50 uppercase tracking-widest">Plan</span>
            </div>

            {/* Step 2: CODE (.NET CORE / C#) */}
            <div className="absolute top-[120px] left-[260px] flex flex-col items-center">
                <div className="flex -space-x-4">
                    <div className="bg-white/20 p-4 rounded-2xl backdrop-blur-md border border-white/30 shadow-2xl z-10">
                        <CSharpIcon className="w-10 h-10" />
                    </div>
                    <div className="bg-white/15 p-4 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl z-0 mt-3">
                        <DotNetIcon className="w-10 h-10" />
                    </div>
                </div>
                <span className="mt-2 text-[9px] font-black text-white/50 uppercase tracking-widest">Code</span>
            </div>

            {/* Step 3: BUILD (React / Angular) */}
            <div className="absolute top-[40px] left-[480px] flex flex-col items-center">
                <div className="bg-white/10 p-4 rounded-2xl backdrop-blur-md border border-white/20 shadow-2xl flex gap-3">
                    <ReactIcon className="w-8 h-8" />
                    <AngularIcon className="w-8 h-8" />
                </div>
                <span className="mt-2 text-[9px] font-black text-white/50 uppercase tracking-widest">Build</span>
            </div>

            {/* Step 4: CLOUD (Replacing Deploy) */}
            <div className="absolute top-[130px] left-[710px] flex flex-col items-center">
                <div className="relative group">
                    <div className="bg-blue-600/30 p-5 rounded-3xl backdrop-blur-md border border-white/30 shadow-[0_0_40px_rgba(37,99,235,0.3)]">
                        <CloudIcon className="w-12 h-12 text-white" />
                    </div>
                    <AzureIcon className="absolute -top-2 -right-2 w-8 h-8 drop-shadow-lg" />
                </div>
                <span className="mt-2 text-[9px] font-black text-white/50 uppercase tracking-widest">Cloud</span>
            </div>

            {/* Step 5: MICROSOFT ECOSYSTEM */}
            <div className="absolute top-[80px] left-[900px] flex flex-col items-center">
                <div className="bg-white p-5 rounded-[2rem] shadow-[0_0_50px_rgba(255,255,255,0.4)] relative">
                    <MicrosoftIcon className="w-14 h-14" />
                    <FunctionsIcon className="absolute -bottom-2 -left-2 w-8 h-8 drop-shadow-md" />
                </div>
                <span className="mt-3 text-[10px] font-black text-white uppercase tracking-[0.2em] drop-shadow-sm">Microsoft Ecosystem</span>
            </div>
        </div>
      </div>

      {/* Main Branding Section (Left) */}
      <div className="absolute inset-0 flex flex-col justify-center px-24 z-30 pointer-events-none">
        <div className="max-w-xl">
            <h1 className="text-5xl md:text-7xl font-outfit font-black tracking-tighter text-slate-900 mb-2 leading-[0.9]">
                {title.split(' ').map((word, i) => (
                    <span key={i} className={i === 0 ? "text-slate-900" : "text-slate-800/80"}>
                        {word}{' '}
                    </span>
                ))}
            </h1>
            <div className="h-2 w-32 bg-slate-900 mt-4 mb-6 rounded-full" />
            <p className="text-lg md:text-xl font-bold text-slate-700 tracking-[0.3em] uppercase font-outfit opacity-80">
                {subtitle}
            </p>
        </div>
      </div>

      {/* Decorative Accents */}
      <div className="absolute top-10 left-10 opacity-[0.05] pointer-events-none">
          <MicrosoftIcon className="w-32 h-32 grayscale" />
      </div>
      <div className="absolute bottom-[-100px] right-1/2 w-64 h-64 bg-amber-400/20 blur-[120px] rounded-full" />
      <div className="absolute top-[-50px] right-[-50px] w-96 h-96 bg-white/20 blur-[150px] rounded-full" />
    </div>
  );
};

export default BannerPreview;
