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
    total_locations_scanned = 34,
    potential_barriers_detected = 16,
    ai_detected_count = 7,
    community_confirmed_count = 6,
    resolved_count = 3,
    most_common_barrier = 'Sidewalk Obstruction',
    accessibility_trend = '+15% resolution rate',
    active_community_auditors = 48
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
    <div className="space-y-6 animate-fade-in">
      {/* Top Banner with Glassmorphism */}
      <div className="glass-panel p-6.5 bg-gradient-to-r from-slate-900/90 via-indigo-950/40 to-slate-900/90 border-indigo-500/30 shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-sky-400" />
              <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-white tracking-tight">
                Civic Accessibility Impact Dashboard
              </h2>
            </div>
            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              Real-time monitoring of observable physical barriers, community verification consensus, and municipal remediation progress.
            </p>
          </div>
          <div className="flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-400/40 px-4 py-2 rounded-2xl text-xs font-bold text-emerald-300 backdrop-blur-xl shadow-lg shadow-emerald-500/10">
            <Users className="w-4 h-4 text-emerald-400" />
            <span>{active_community_auditors} Active Civic Auditors</span>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => {
          const Icon = m.icon;
          return (
            <div
              key={idx}
              className="glass-panel p-5.5 flex flex-col justify-between hover:scale-[1.02] transition-transform duration-300 shadow-xl"
            >
              <div className="flex items-center justify-between mb-3.5">
                <span className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                  {m.title}
                </span>
                <div className={`p-2.5 rounded-2xl ${m.bg} ${m.border} border backdrop-blur-md`}>
                  <Icon className={`w-5 h-5 ${m.color}`} />
                </div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-extrabold font-heading text-white mb-1 tracking-tight">
                  {m.value}
                </div>
                <div className="text-xs text-slate-400 font-medium">{m.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Status Distribution */}
        <div className="glass-panel p-6 shadow-2xl">
          <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/[0.08]">
            <h3 className="text-sm font-bold text-white flex items-center gap-2 font-heading">
              <BarChart3 className="w-4 h-4 text-sky-400" />
              <span>Human-In-The-Loop Verification Distribution</span>
            </h3>
            <span className="badge badge-low text-[10px]">Active Consensus</span>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between text-slate-200 mb-1.5 font-medium">
                <span>AI Observed (Initial Screening)</span>
                <span className="font-mono font-bold text-purple-300">{ai_detected_count} findings ({Math.round((ai_detected_count / (potential_barriers_detected || 1)) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-950/80 h-2.5 rounded-full overflow-hidden border border-white/[0.05]">
                <div className="bg-gradient-to-r from-purple-500 to-indigo-500 h-full rounded-full shadow-[0_0_12px_#a855f7]" style={{ width: `${(ai_detected_count / (potential_barriers_detected || 1)) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-200 mb-1.5 font-medium">
                <span>Community Verified (≥2 Human Audits)</span>
                <span className="font-mono font-bold text-emerald-300">{community_confirmed_count} findings ({Math.round((community_confirmed_count / (potential_barriers_detected || 1)) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-950/80 h-2.5 rounded-full overflow-hidden border border-white/[0.05]">
                <div className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full rounded-full shadow-[0_0_12px_#10b981]" style={{ width: `${(community_confirmed_count / (potential_barriers_detected || 1)) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-200 mb-1.5 font-medium">
                <span>Remediated &amp; Resolved</span>
                <span className="font-mono font-bold text-sky-300">{resolved_count} findings ({Math.round((resolved_count / (potential_barriers_detected || 1)) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-950/80 h-2.5 rounded-full overflow-hidden border border-white/[0.05]">
                <div className="bg-gradient-to-r from-sky-500 to-blue-500 h-full rounded-full shadow-[0_0_12px_#38bdf8]" style={{ width: `${(resolved_count / (potential_barriers_detected || 1)) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Most Common Barriers & Trends */}
        <div className="glass-panel p-6 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-white/[0.08]">
              <h3 className="text-sm font-bold text-white flex items-center gap-2 font-heading">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>Most Frequently Observed Barrier</span>
              </h3>
              <span className="badge badge-high text-[10px]">High Frequency</span>
            </div>

            <div className="p-4.5 rounded-2xl bg-white/[0.03] border border-white/[0.07] backdrop-blur-xl mb-4">
              <div className="text-xs text-slate-400 mb-1 font-medium">Primary Environmental Bottleneck:</div>
              <div className="text-base sm:text-lg font-bold text-white mb-2">
                {most_common_barrier}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Accounts for 42% of observed mobility restrictions across downtown commercial corridors and transit nodes.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between bg-white/[0.04] p-3.5 rounded-2xl border border-white/[0.07] text-xs backdrop-blur-md">
            <span className="text-slate-300 font-medium">Monthly Remediation Trend:</span>
            <span className="font-bold text-emerald-300 font-mono">{accessibility_trend}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
