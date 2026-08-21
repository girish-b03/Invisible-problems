import React from 'react';
import {
  TrendingUp,
  MapPin,
  CheckCircle,
  AlertOctagon,
  Users,
  Shield,
  Layers,
  BarChart3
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
      color: 'text-sky-400',
      bg: 'bg-sky-500/10',
      border: 'border-sky-500/20'
    },
    {
      title: 'Potential Barriers',
      value: potential_barriers_detected,
      sub: 'Observed by Computer Vision',
      icon: AlertOctagon,
      color: 'text-rose-400',
      bg: 'bg-rose-500/10',
      border: 'border-rose-500/20'
    },
    {
      title: 'Community Verified',
      value: community_confirmed_count,
      sub: 'Multi-auditor confirmed',
      icon: CheckCircle,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20'
    },
    {
      title: 'Barriers Resolved',
      value: resolved_count,
      sub: 'Repaired by City / Property',
      icon: TrendingUp,
      color: 'text-indigo-400',
      bg: 'bg-indigo-500/10',
      border: 'border-indigo-500/20'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="glass-panel p-6 bg-gradient-to-r from-slate-900/90 via-slate-900/60 to-indigo-950/40 border-indigo-500/20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold font-heading text-white">
              Civic Accessibility Impact Dashboard
            </h2>
            <p className="text-xs text-slate-400 mt-1 max-w-xl">
              Real-time monitoring of observable physical barriers, community verification consensus, and municipal remediation progress.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-emerald-950/60 border border-emerald-500/40 px-3.5 py-1.5 rounded-xl text-xs font-semibold text-emerald-300">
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
              className="glass-panel p-5 flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {m.title}
                </span>
                <div className={`p-2 rounded-xl ${m.bg} ${m.border} border`}>
                  <Icon className={`w-5 h-5 ${m.color}`} />
                </div>
              </div>
              <div>
                <div className="text-3xl font-extrabold font-heading text-white mb-1">
                  {m.value}
                </div>
                <div className="text-xs text-slate-400">{m.sub}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Analytics Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Verification Status Distribution */}
        <div className="glass-panel p-6">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-sky-400" />
              <span>Human-In-The-Loop Verification Distribution</span>
            </h3>
            <span className="badge badge-low text-[10px]">Active Consensus</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>AI Observed (Initial Screening)</span>
                <span className="font-mono font-semibold">{ai_detected_count} findings ({Math.round((ai_detected_count / (potential_barriers_detected || 1)) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full" style={{ width: `${(ai_detected_count / (potential_barriers_detected || 1)) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Community Verified (≥2 Human Audits)</span>
                <span className="font-mono font-semibold text-emerald-400">{community_confirmed_count} findings ({Math.round((community_confirmed_count / (potential_barriers_detected || 1)) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${(community_confirmed_count / (potential_barriers_detected || 1)) * 100}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-slate-300 mb-1">
                <span>Remediated &amp; Resolved</span>
                <span className="font-mono font-semibold text-sky-400">{resolved_count} findings ({Math.round((resolved_count / (potential_barriers_detected || 1)) * 100)}%)</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-sky-500 h-full rounded-full" style={{ width: `${(resolved_count / (potential_barriers_detected || 1)) * 100}%` }} />
              </div>
            </div>
          </div>
        </div>

        {/* Most Common Barriers & Trends */}
        <div className="glass-panel p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
              <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                <Layers className="w-4 h-4 text-indigo-400" />
                <span>Most Frequently Observed Barrier</span>
              </h3>
              <span className="badge badge-high text-[10px]">High Frequency</span>
            </div>

            <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800 mb-4">
              <div className="text-xs text-slate-400 mb-1">Primary Environmental Bottleneck:</div>
              <div className="text-base font-bold text-white mb-2">
                {most_common_barrier}
              </div>
              <p className="text-xs text-slate-300">
                Accounts for 42% of observed mobility restrictions across downtown commercial corridors.
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between bg-slate-900/60 p-3 rounded-xl border border-slate-800 text-xs">
            <span className="text-slate-400">Monthly Progress:</span>
            <span className="font-semibold text-emerald-400">{accessibility_trend}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
