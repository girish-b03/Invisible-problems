import React from 'react';
import { Sparkles, Check, Zap } from 'lucide-react';

const SCENARIO_NEON_THEMES = [
  {
    border: 'border-cyan-400/50 shadow-[0_0_25px_rgba(0,243,255,0.35)]',
    activeGlow: 'bg-cyan-500/15 border-cyan-400 shadow-[0_0_35px_rgba(0,243,255,0.6)] ring-2 ring-cyan-400/40',
    accentText: 'text-cyan-300',
    badge: 'text-cyan-300 bg-cyan-500/15 border-cyan-400/40'
  },
  {
    border: 'border-amber-400/50 shadow-[0_0_25px_rgba(255,170,0,0.35)]',
    activeGlow: 'bg-amber-500/15 border-amber-400 shadow-[0_0_35px_rgba(255,170,0,0.6)] ring-2 ring-amber-400/40',
    accentText: 'text-amber-300',
    badge: 'text-amber-300 bg-amber-500/15 border-amber-400/40'
  },
  {
    border: 'border-rose-400/50 shadow-[0_0_25px_rgba(255,42,95,0.35)]',
    activeGlow: 'bg-rose-500/15 border-rose-400 shadow-[0_0_35px_rgba(255,42,95,0.6)] ring-2 ring-rose-400/40',
    accentText: 'text-rose-300',
    badge: 'text-rose-300 bg-rose-500/15 border-rose-400/40'
  },
  {
    border: 'border-purple-400/50 shadow-[0_0_25px_rgba(168,85,247,0.35)]',
    activeGlow: 'bg-purple-500/15 border-purple-400 shadow-[0_0_35px_rgba(168,85,247,0.6)] ring-2 ring-purple-400/40',
    accentText: 'text-purple-300',
    badge: 'text-purple-300 bg-purple-500/15 border-purple-400/40'
  },
  {
    border: 'border-emerald-400/50 shadow-[0_0_25px_rgba(0,255,136,0.35)]',
    activeGlow: 'bg-emerald-500/15 border-emerald-400 shadow-[0_0_35px_rgba(0,255,136,0.6)] ring-2 ring-emerald-400/40',
    accentText: 'text-emerald-300',
    badge: 'text-emerald-300 bg-emerald-500/15 border-emerald-400/40'
  },
];

const SCENARIO_NUMBERS = ['01', '02', '03', '04', '05'];

export function DemoSelector({ scenarios = [], activeScenarioId, onSelectScenario }) {
  return (
    <div className="glass-panel p-6 sm:p-7.5 animate-fade-in shadow-2xl border-cyan-500/30">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-500/25 to-blue-500/25 border border-cyan-400/40 flex items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.3)] backdrop-blur-md">
            <Sparkles className="w-5 h-5 text-cyan-300" />
          </div>
          <div>
            <h3 className="text-base sm:text-lg font-extrabold font-heading text-white tracking-tight">
              Benchmark Environments
            </h3>
            <p className="text-xs text-slate-400 font-medium mt-0.5">
              5 pre-analyzed accessibility scenarios
            </p>
          </div>
        </div>
        <span className="flex items-center gap-2 text-xs font-bold text-emerald-300 bg-emerald-500/15 px-4 py-2 rounded-full border border-emerald-400/40 backdrop-blur-md shadow-[0_0_15px_rgba(0,255,136,0.25)]">
          <Zap className="w-3.5 h-3.5 text-emerald-400" />
          Zero Latency Presets
        </span>
      </div>

      {/* Scenarios Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4 sm:gap-4.5">
        {scenarios.map((s, idx) => {
          const isActive = activeScenarioId === s.id;
          const theme = SCENARIO_NEON_THEMES[idx % SCENARIO_NEON_THEMES.length];
          const score = s.ground_truth_score ?? s.response?.observation_score?.overall_score ?? 75;

          return (
            <button
              key={s.id}
              onClick={() => onSelectScenario(s.id)}
              className={`group relative p-5 sm:p-5.5 rounded-2xl text-left transition-all duration-300 backdrop-blur-2xl overflow-hidden cursor-pointer flex flex-col justify-between min-h-[205px] ${
                isActive
                  ? `${theme.activeGlow} scale-[1.03]`
                  : 'bg-slate-950/60 border border-white/[0.08] hover:border-cyan-400/50 hover:bg-slate-900/80 hover:shadow-[0_0_25px_rgba(0,243,255,0.2)] hover:scale-[1.01]'
              }`}
            >
              {/* Top Specular Line */}
              <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/30 to-transparent" />

              {/* Card Top Content */}
              <div>
                {/* Scenario number + check */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[11px] font-mono font-extrabold tracking-widest ${
                    isActive ? theme.accentText : 'text-slate-500 group-hover:text-slate-300'
                  }`}>
                    ENV {SCENARIO_NUMBERS[idx]}
                  </span>
                  {isActive && (
                    <span className="w-5 h-5 rounded-full bg-cyan-500/30 border border-cyan-300 flex items-center justify-center text-cyan-200 shadow-[0_0_10px_rgba(0,243,255,0.5)]">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </div>

                {/* Title */}
                <h4 className="text-xs sm:text-sm font-bold text-white mb-2 line-clamp-1 leading-snug group-hover:text-cyan-200 transition-colors">
                  {s.title}
                </h4>

                {/* Description */}
                <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed font-medium">
                  {s.description}
                </p>
              </div>

              {/* Score pill bottom footer */}
              <div className="flex items-center justify-between pt-3.5 mt-4 border-t border-white/[0.08]">
                <span className="text-[11px] text-slate-400 font-semibold">Observed Score</span>
                <span className={`text-xs font-mono font-extrabold px-3 py-1 rounded-xl border backdrop-blur-md shadow-sm ${
                  score >= 80
                    ? 'text-emerald-300 bg-emerald-500/20 border-emerald-400/50 shadow-[0_0_12px_rgba(0,255,136,0.3)]'
                    : score >= 50
                    ? 'text-amber-300 bg-amber-500/20 border-amber-400/50 shadow-[0_0_12px_rgba(255,170,0,0.3)]'
                    : 'text-rose-300 bg-rose-500/20 border-rose-400/50 shadow-[0_0_12px_rgba(255,42,95,0.3)]'
                }`}>
                  {score}/100
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
