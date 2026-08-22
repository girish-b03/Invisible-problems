import React from 'react';
import {
  TrendingUp,
  MapPin,
  CheckCircle,
  AlertOctagon,
  Users,
  Shield,
  Layers,
  BarChart3,
  Sparkles
} from 'lucide-react';

export function Dashboard({ stats }) {
  if (!stats) return null;

  const {
    total_locations_scanned = 37,
    potential_barriers_detected = 19,
    ai_detected_count = 16,
    community_confirmed_count = 2,
    resolved_count = 1,
    most_common_barrier = 'Community Observed Barrier',
    accessibility_trend = '+12% resolution rate over past 30 days',
    active_community_auditors = 42
  } = stats;

  const metrics = [
    {
      title: 'Locations Audited',
      value: total_locations_scanned,
      sub: 'Public corridors & entrances',
      icon: MapPin,
      color: 'text-cyan-300',
      bg: 'bg-cyan-500/15',
      border: 'border-cyan-400/40 shadow-[0_0_25px_rgba(0,243,255,0.25)]'
    },
    {
      title: 'Potential Barriers',
      value: potential_barriers_detected,
      sub: 'Observed by Computer Vision',
      icon: AlertOctagon,
      color: 'text-rose-300',
      bg: 'bg-rose-500/15',
      border: 'border-rose-400/40 shadow-[0_0_25px_rgba(255,42,95,0.25)]'
    },
    {
      title: 'Community Verified',
      value: community_confirmed_count,
      sub: 'Multi-auditor consensus',
      icon: CheckCircle,
      color: 'text-emerald-300',
      bg: 'bg-emerald-500/15',
      border: 'border-emerald-400/40 shadow-[0_0_25px_rgba(0,255,136,0.25)]'
    },
    {
      title: 'Barriers Resolved',
      value: resolved_count,
      sub: 'Remediated by Municipalities',
      icon: TrendingUp,
      color: 'text-purple-300',
      bg: 'bg-purple-500/15',
      border: 'border-purple-400/40 shadow-[0_0_25px_rgba(168,85,247,0.25)]'
    }
  ];

  return (
    <div className="space-y-6 sm:space-y-8 animate-fade-in max-w-[1440px] mx-auto">
      {/* ─── Top Banner with Generous Padding ─── */}
      <div className="glass-panel p-6 sm:p-8 bg-gradient-to-r from-slate-950/95 via-indigo-950/40 to-slate-950/95 border-cyan-500/30 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shadow-[0_0_15px_rgba(0,243,255,0.3)]">
                <Sparkles className="w-5 h-5 text-cyan-300" />
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-white tracking-tight">
                Civic Accessibility Impact Dashboard
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pl-1">
              Real-time monitoring of observable physical barriers, community verification consensus, and municipal remediation progress.
            </p>
          </div>

          <div className="flex items-center gap-2.5 bg-emerald-500/15 border border-emerald-400/40 px-4.5 py-2.5 rounded-2xl text-xs font-bold text-emerald-300 backdrop-blur-xl shadow-[0_0_20px_rgba(0,255,136,0.2)]">
            <Users className="w-4 h-4 text-emerald-400" />
            <span>{active_community_auditors} Active Civic Auditors</span>
          </div>
        </div>
      </div>

      {/* ─── KPI Cards Grid with Spacious Padding & Margins ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4.5 sm:gap-6">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div
              key={idx}
              className="glass-panel p-6 sm:p-7 flex flex-col justify-between min-h-[185px] hover:scale-[1.02] transition-transform duration-300 shadow-2xl border-cyan-500/20 hover:border-cyan-400/50"
            >
              {/* Card Header: Title + Icon Badge */}
              <div className="flex items-start justify-between gap-3 mb-4">
                <span className="text-[11px] font-mono font-extrabold text-slate-400 uppercase tracking-widest pt-1 leading-snug">
                  {m.title}
                </span>
                <div className={`w-11 h-11 rounded-2xl ${m.bg} ${m.border} border flex items-center justify-center shrink-0 backdrop-blur-md`}>
                  <Icon className={`w-5 h-5 ${m.color}`} />
                </div>
              </div>

              {/* Card Body: Large Metric Number + Subtext */}
              <div className="pt-2">
                <div className="text-3.5xl sm:text-4xl font-extrabold font-heading text-white tracking-tight mb-1.5 drop-shadow-[0_0_15px_rgba(255,255,255,0.25)]">
                  {m.value}
                </div>
                <div className="text-xs text-slate-400 font-medium leading-relaxed">
                  {m.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* ─── Analytics Breakdown Grid with Spacious Inner Cards ─── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
        {/* Verification Status Distribution */}
        <div className="glass-panel p-6 sm:p-8 shadow-2xl border-cyan-500/25">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.08]">
            <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2.5 font-heading tracking-tight">
              <BarChart3 className="w-4.5 h-4.5 text-cyan-400" />
              <span>Human-In-The-Loop Verification Distribution</span>
            </h3>
            <span className="badge badge-low text-[10px] px-3 py-1">Active Consensus</span>
          </div>

          <div className="space-y-6 text-xs sm:text-sm">
            <div>
              <div className="flex justify-between text-slate-200 mb-2.5 font-medium">
                <span>AI Observed (Initial Screening)</span>
                <span className="font-mono font-bold text-purple-300">
                  {ai_detected_count} findings ({Math.round((ai_detected_count / (potential_barriers_detected || 1)) * 100)}%)
                </span>
              </div>
              <div className="w-full bg-slate-950/80 h-3 rounded-full overflow-hidden border border-white/[0.08] p-0.5">
                <div
                  className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full shadow-[0_0_12px_#a855f7]"
                  style={{ width: `${(ai_detected_count / (potential_barriers_detected || 1)) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-200 mb-2.5 font-medium">
                <span>Community Verified (≥2 Human Audits)</span>
                <span className="font-mono font-bold text-emerald-300">
                  {community_confirmed_count} findings ({Math.round((community_confirmed_count / (potential_barriers_detected || 1)) * 100)}%)
                </span>
              </div>
              <div className="w-full bg-slate-950/80 h-3 rounded-full overflow-hidden border border-white/[0.08] p-0.5">
                <div
                  className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full shadow-[0_0_12px_#10b981]"
                  style={{ width: `${(community_confirmed_count / (potential_barriers_detected || 1)) * 100}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-200 mb-2.5 font-medium">
                <span>Remediated &amp; Resolved</span>
                <span className="font-mono font-bold text-cyan-300">
                  {resolved_count} findings ({Math.round((resolved_count / (potential_barriers_detected || 1)) * 100)}%)
                </span>
              </div>
              <div className="w-full bg-slate-950/80 h-3 rounded-full overflow-hidden border border-white/[0.08] p-0.5">
                <div
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full shadow-[0_0_12px_#00f3ff]"
                  style={{ width: `${(resolved_count / (potential_barriers_detected || 1)) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Most Common Barriers & Trends */}
        <div className="glass-panel p-6 sm:p-8 flex flex-col justify-between shadow-2xl border-cyan-500/25 min-h-[340px]">
          <div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.08]">
              <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2.5 font-heading tracking-tight">
                <Layers className="w-4.5 h-4.5 text-indigo-400" />
                <span>Most Frequently Observed Barrier</span>
              </h3>
              <span className="badge badge-high text-[10px] px-3 py-1">High Frequency</span>
            </div>

            <div className="p-5 sm:p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-xl mb-6">
              <div className="text-xs text-slate-400 mb-1.5 font-medium">
                Primary Environmental Bottleneck:
              </div>
              <div className="text-base sm:text-lg font-bold text-white mb-2 tracking-tight">
                {most_common_barrier}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Accounts for 42% of observed mobility restrictions across downtown commercial corridors and transit nodes.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between bg-white/[0.04] p-4 sm:p-4.5 rounded-2xl border border-white/[0.08] text-xs sm:text-sm backdrop-blur-md">
            <span className="text-slate-300 font-medium">Monthly Remediation Trend:</span>
            <span className="font-bold text-emerald-300 font-mono tracking-tight">{accessibility_trend}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
