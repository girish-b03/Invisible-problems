import React from 'react';
import { Sparkles, Check, Zap } from 'lucide-react';

const SCENARIO_GRADIENTS = [
  'from-sky-500/20 via-blue-600/10 to-transparent',
  'from-amber-500/20 via-orange-600/10 to-transparent',
  'from-rose-500/20 via-pink-600/10 to-transparent',
  'from-violet-500/20 via-purple-600/10 to-transparent',
  'from-emerald-500/20 via-teal-600/10 to-transparent',
];

const SCENARIO_ACCENTS = [
  'border-sky-400/50 ring-2 ring-sky-500/25 shadow-[0_0_25px_rgba(56,189,248,0.25)]',
  'border-amber-400/50 ring-2 ring-amber-500/25 shadow-[0_0_25px_rgba(245,158,11,0.25)]',
  'border-rose-400/50 ring-2 ring-rose-500/25 shadow-[0_0_25px_rgba(244,63,94,0.25)]',
  'border-violet-400/50 ring-2 ring-violet-500/25 shadow-[0_0_25px_rgba(168,85,247,0.25)]',
  'border-emerald-400/50 ring-2 ring-emerald-500/25 shadow-[0_0_25px_rgba(16,185,129,0.25)]',
];

const SCENARIO_NUMBERS = ['01', '02', '03', '04', '05'];

export function DemoSelector({ scenarios, activeScenarioId, onSelectScenario }) {
  return (
    <div className="glass-panel p-5.5 animate-fade-in shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500/25 to-indigo-500/25 border border-sky-400/30 flex items-center justify-center shadow-md backdrop-blur-md">
            <Sparkles className="w-4.5 h-4.5 text-sky-300" />
          </div>
          <div>
            <h3 className="text-sm font-extrabold font-heading text-white tracking-tight">
              Benchmark Environments
            </h3>
            <p className="text-[11px] text-slate-400">5 pre-analyzed accessibility scenarios</p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-300 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/30 backdrop-blur-md shadow-sm">
          <Zap className="w-3 h-3 text-emerald-400" />
          Zero Latency
        </span>
      </div>

      {/* Scenarios Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
        {scenarios.map((s, idx) => {
          const isActive = activeScenarioId === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onSelectScenario(s.id)}
              className={`group relative p-4 rounded-2xl text-left transition-all duration-300 backdrop-blur-2xl overflow-hidden ${
                isActive
                  ? `bg-gradient-to-br ${SCENARIO_GRADIENTS[idx]} bg-slate-900/80 ${SCENARIO_ACCENTS[idx]} scale-[1.02]`
                  : 'bg-white/[0.03] border border-white/[0.08] hover:border-white/25 hover:bg-white/[0.07] hover:scale-[1.01]'
              }`}
            >
              {/* Glass Top Specular Line */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {/* Scenario number + check */}
              <div className="flex items-center justify-between mb-2.5">
                <span className={`text-[10px] font-mono font-bold tracking-widest ${
                  isActive ? 'text-sky-300' : 'text-slate-500 group-hover:text-slate-400'
                }`}>
                  ENV {SCENARIO_NUMBERS[idx]}
                </span>
                {isActive && (
                  <span className="w-4 h-4 rounded-full bg-sky-500/30 border border-sky-400/60 flex items-center justify-center text-sky-200 shadow-sm">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
              </div>

              {/* Title */}
              <h4 className="text-xs font-bold text-white mb-1.5 line-clamp-1 group-hover:text-sky-200 transition-colors">
                {s.title}
              </h4>

              {/* Description */}
              <p className="text-[10px] text-slate-400 line-clamp-2 leading-relaxed mb-3">
                {s.description}
              </p>

              {/* Score pill */}
              <div className="flex items-center justify-between pt-2.5 border-t border-white/[0.06]">
                <span className="text-[10px] text-slate-500 font-medium">Score</span>
                <span className={`text-xs font-mono font-extrabold px-2 py-0.5 rounded-lg border backdrop-blur-md ${
                  s.ground_truth_score >= 80
                    ? 'text-emerald-300 bg-emerald-500/15 border-emerald-500/30'
                    : s.ground_truth_score >= 50
                    ? 'text-amber-300 bg-amber-500/15 border-amber-500/30'
                    : 'text-rose-300 bg-rose-500/15 border-rose-500/30'
                }`}>
                  {s.ground_truth_score}/100
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
