import React from 'react';
import { Eye, ShieldCheck, Sun, Trash2, Map, LayoutDashboard, Sparkles, FileText } from 'lucide-react';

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
    <header className="sticky top-0 z-50 mb-6">
      {/* Frosted glass backdrop */}
      <div className="absolute inset-0 bg-dark-900/80 backdrop-blur-xl border-b border-white/[0.06]" />

      <div className="relative flex items-center justify-between gap-4 px-5 lg:px-8 py-3">
        {/* ─── Brand ─── */}
        <div className="flex items-center gap-3.5">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-tr from-sky-500 to-indigo-500 rounded-xl blur-md opacity-50 group-hover:opacity-75 transition-opacity" />
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center shadow-lg">
              <Eye className="w-5 h-5 text-white" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-lg font-bold font-heading text-gradient-brand">
                Invisible Problems
              </h1>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-bold text-sky-400/80 bg-sky-500/10 px-2 py-0.5 rounded-md border border-sky-500/20">
                v1.0 MVP
              </span>
            </div>
            <p className="text-[11px] text-slate-500 hidden sm:block">
              AI-Powered Accessibility Auditor
            </p>
          </div>
        </div>

        {/* ─── Navigation Tabs ─── */}
        <nav className="flex items-center gap-0.5 bg-white/[0.03] p-1 rounded-xl border border-white/[0.06]">
          {tabs.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 text-xs font-semibold py-2 px-4 rounded-lg transition-all duration-200 ${
                activeTab === id
                  ? 'bg-gradient-to-r from-sky-600 to-sky-500 text-white shadow-lg shadow-sky-500/25'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/[0.04]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="hidden md:inline">{label}</span>
            </button>
          ))}
        </nav>

        {/* ─── Utility Actions ─── */}
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setHighContrast(!highContrast)}
            title="Toggle High Contrast"
            className={`flex items-center gap-1.5 text-xs font-medium py-2 px-3 rounded-lg transition-all border ${
              highContrast
                ? 'bg-amber-400/15 text-amber-300 border-amber-500/30'
                : 'text-slate-400 hover:text-slate-200 bg-white/[0.03] border-white/[0.06] hover:border-white/[0.1]'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">{highContrast ? 'ON' : 'Contrast'}</span>
          </button>

          <button
            onClick={onOpenPrivacy}
            title="Privacy Shield"
            className="flex items-center gap-1.5 text-xs font-medium py-2 px-3 rounded-lg text-emerald-400 bg-emerald-500/[0.07] border border-emerald-500/20 hover:bg-emerald-500/[0.12] transition-all"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Privacy</span>
          </button>

          <button
            onClick={onOpenReport}
            title="Export Report"
            className="flex items-center gap-1.5 text-xs font-medium py-2 px-3 rounded-lg text-slate-400 hover:text-slate-200 bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.1] transition-all"
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">Export</span>
          </button>

          <button
            onClick={onPurgeData}
            title="Purge Data"
            className="flex items-center gap-1.5 text-xs font-medium py-2 px-3 rounded-lg text-rose-400/80 bg-rose-500/[0.06] border border-rose-500/15 hover:bg-rose-500/[0.12] hover:border-rose-500/30 transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
