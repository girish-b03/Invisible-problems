import React from 'react';
import { Sparkles, Check, Zap } from 'lucide-react';

const SCENARIO_GRADIENTS = [
  'from-sky-500/20 to-blue-600/10',
  'from-amber-500/20 to-orange-600/10',
  'from-rose-500/20 to-pink-600/10',
  'from-violet-500/20 to-purple-600/10',
  'from-emerald-500/20 to-teal-600/10',
];

const SCENARIO_ACCENTS = [
  'border-sky-500/40 ring-sky-500/20 shadow-sky-500/15',
  'border-amber-500/40 ring-amber-500/20 shadow-amber-500/15',
  'border-rose-500/40 ring-rose-500/20 shadow-rose-500/15',
  'border-violet-500/40 ring-violet-500/20 shadow-violet-500/15',
  'border-emerald-500/40 ring-emerald-500/20 shadow-emerald-500/15',
];

const SCENARIO_NUMBERS = ['01', '02', '03', '04', '05'];

export function DemoSelector({ scenarios, activeScenarioId, onSelectScenario }) {
  return (
    <div className="glass-panel p-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500/20 to-indigo-500/20 border border-sky-500/20 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold font-heading text-white">
              Benchmark Environments
            </h3>
            <p className="text-[11px] text-slate-500">5 pre-analyzed accessibility scenarios</p>
          </div>
        </div>
        <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-lg border border-emerald-500/20">
          <Zap className="w-3 h-3" />
          Offline Mode
        </span>
      </div>

      {/* Scenarios Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {scenarios.map((s, idx) => {
          const isActive = activeScenarioId === s.id;
          return (
            <button
              key={s.id}
              onClick={() => onSelectScenario(s.id)}
              className={`group relative p-3.5 rounded-xl text-left transition-all duration-300 border overflow-hidden ${
                isActive
                  ? `bg-gradient-to-br ${SCENARIO_GRADIENTS[idx]} ${SCENARIO_ACCENTS[idx]} ring-1 shadow-lg`
                  : 'bg-white/[0.02] border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.04]'
              }`}
            >
              {/* Scenario number + check */}
              <div className="flex items-center justify-between mb-2">
                <span className={`text-[10px] font-mono font-bold tracking-widest ${
                  isActive ? 'text-white/70' : 'text-slate-500'
                }`}>
                  {SCENARIO_NUMBERS[idx]}
                </span>
                {isActive && (
                  <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>

              {/* Title */}
              <div className={`text-xs font-bold mb-1.5 line-clamp-1 ${
                isActive ? 'text-white' : 'text-slate-300 group-hover:text-white'
              }`}>
                {s.title}
              </div>

              {/* Subtitle */}
              <p className={`text-[10px] line-clamp-2 leading-relaxed ${
                isActive ? 'text-white/60' : 'text-slate-500'
              }`}>
                {s.subtitle}
              </p>

              {/* Feature pills */}
              <div className="flex flex-wrap gap-1 mt-2.5">
                {s.key_features?.slice(0, 2).map((f, i) => (
                  <span key={i} className={`text-[8px] font-medium px-1.5 py-0.5 rounded ${
                    isActive ? 'bg-white/10 text-white/80' : 'bg-white/[0.04] text-slate-400'
                  }`}>
                    {f}
                  </span>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
