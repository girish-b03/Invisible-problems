import React from 'react';
import { Eye, ShieldCheck, Sun, Trash2, Map, LayoutDashboard, Sparkles, FileText } from 'lucide-react';
import { RandomLetterSwap } from './ui/random-letter-swap';

export function Navbar({
  activeTab,
  setActiveTab,
  highContrast,
  setHighContrast,
  privacyShield,
  setPrivacyShield,
  onOpenPrivacy,
  onOpenReport,
  onPurgeData
}) {
  const tabs = [
    { id: 'audit', label: 'Live Auditor', icon: Sparkles },
    { id: 'map', label: 'Barrier Map', icon: Map },
    { id: 'dashboard', label: 'Community', icon: LayoutDashboard },
  ];

  return (
    <header className="sticky top-0 z-50 mb-6 px-4 sm:px-6 lg:px-8 py-3.5">
      {/* Floating Glass Container */}
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 p-2 rounded-2xl bg-dark-900/70 border border-white/[0.08] backdrop-blur-2xl shadow-[0_12px_36px_-10px_rgba(0,0,0,0.85)]">
        {/* ─── Left: Brand & Navigation Pill ─── */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Logo Brand */}
          <div
            onClick={() => setActiveTab('audit')}
            className="flex items-center gap-3 cursor-pointer group pl-2"
          >
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-xl blur-md opacity-40 group-hover:opacity-75 transition-opacity" />
              <div className="relative w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 border border-white/30 flex items-center justify-center shadow-lg backdrop-blur-xl">
                <Eye className="w-4.5 h-4.5 text-white" />
              </div>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-extrabold font-heading text-gradient-brand tracking-tight">
                  Invisible Problems
                </h1>
                <span className="text-[9px] font-bold text-sky-300 bg-sky-500/15 px-2 py-0.5 rounded-full border border-sky-400/30">
                  AI
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Pill (Matches Screenshot with Neon Glow) */}
          <nav className="flex items-center gap-1.5 bg-slate-950/80 p-1.5 rounded-2xl border border-cyan-500/20 backdrop-blur-2xl shadow-inner">
            {tabs.map(({ id, label, icon: Icon }) => {
              const isActive = activeTab === id || (activeTab === 'audit-detail' && id === 'audit');
              return (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className={`flex items-center gap-2 text-xs font-bold py-2.5 px-4.5 rounded-xl transition-all duration-300 select-none cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-slate-950 shadow-[0_0_25px_rgba(0,243,255,0.6)] border border-cyan-200 scale-[1.03] font-extrabold'
                      : 'text-slate-400 hover:text-cyan-200 hover:bg-white/[0.06]'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-slate-950' : 'text-slate-400'}`} />
                  <RandomLetterSwap
                    label={label}
                    className="hidden md:inline tracking-wide"
                    staggerDuration={0.02}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* ─── Right: Utility Buttons (Matches Screenshot) ─── */}
        <div className="flex items-center gap-2 pr-1">
          {/* Contrast Button */}
          <button
            onClick={() => setHighContrast(!highContrast)}
            title="Toggle High Contrast"
            className={`flex items-center gap-2 text-xs font-semibold py-2 px-3.5 rounded-xl transition-all border backdrop-blur-md ${
              highContrast
                ? 'bg-amber-400/20 text-amber-300 border-amber-400/50 shadow-md shadow-amber-400/20'
                : 'text-slate-300 hover:text-white bg-white/[0.04] border-white/[0.08] hover:bg-white/[0.08] hover:border-white/20'
            }`}
          >
            <Sun className="w-3.5 h-3.5 text-slate-300" />
            <RandomLetterSwap
              label={highContrast ? 'Contrast ON' : 'Contrast'}
              className="hidden lg:inline"
              staggerDuration={0.02}
            />
          </button>

          {/* Privacy Button */}
          <button
            onClick={onOpenPrivacy}
            title="Privacy Shield & Anonymization Details"
            className="flex items-center gap-2 text-xs font-semibold py-2 px-3.5 rounded-xl text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 hover:bg-emerald-500/20 hover:border-emerald-400/50 backdrop-blur-md transition-all shadow-sm"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <RandomLetterSwap
              label="Privacy"
              className="hidden lg:inline font-semibold"
              staggerDuration={0.02}
            />
          </button>

          {/* Export Report Button */}
          <button
            onClick={onOpenReport}
            title="Export Accessibility Audit Report"
            className="flex items-center gap-2 text-xs font-semibold py-2 px-3.5 rounded-xl text-slate-300 hover:text-white bg-white/[0.04] border border-white/[0.08] hover:bg-white/[0.08] hover:border-white/20 backdrop-blur-md transition-all"
          >
            <FileText className="w-3.5 h-3.5 text-slate-300" />
            <RandomLetterSwap
              label="Export"
              className="hidden lg:inline"
              staggerDuration={0.02}
            />
          </button>

          {/* Purge / Trash Button */}
          <button
            onClick={onPurgeData}
            title="Purge Temporary Session Data"
            className="flex items-center justify-center w-9 h-9 rounded-xl text-rose-400 hover:text-rose-200 bg-rose-500/10 border border-rose-500/25 hover:bg-rose-500/20 hover:border-rose-400/50 transition-all backdrop-blur-md"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
