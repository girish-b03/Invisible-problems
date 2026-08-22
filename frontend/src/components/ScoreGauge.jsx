import React, { useState, useEffect } from 'react';
import { HelpCircle, Calculator, TrendingDown, Award, Brain, Sparkles } from 'lucide-react';

export function ScoreGauge({ observationScore }) {
  const [showFormula, setShowFormula] = useState(false);
  const [animatedScore, setAnimatedScore] = useState(0);

  const {
    overall_score = 75,
    score_label = 'AI Accessibility Observation Score',
    rating_tier = 'Moderate Observable Barriers',
    disclaimer,
    category_scores = [],
    penalties_applied = [],
    formula_explanation
  } = observationScore || {};

  // Animate score on mount / change
  useEffect(() => {
    setAnimatedScore(0);
    const timer = setTimeout(() => setAnimatedScore(overall_score), 80);
    return () => clearTimeout(timer);
  }, [overall_score]);

  if (!observationScore) return null;

  // SVG Gauge Calculations
  const radius = 76;
  const stroke = 11;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const getScoreColor = (score) => {
    if (score >= 85) return '#10b981';
    if (score >= 65) return '#f59e0b';
    if (score >= 40) return '#f97316';
    return '#f43f5e';
  };

  const scoreColor = getScoreColor(overall_score);

  return (
    <div className="glass-panel p-6 sm:p-7 animate-fade-in shadow-2xl relative">
      {/* Dynamic Ambient Color Bloom in Corner */}
      <div
        className="absolute -top-16 -right-16 w-56 h-56 rounded-full blur-3xl opacity-20 pointer-events-none transition-all duration-700"
        style={{ background: scoreColor }}
      />

      <div className="flex flex-col lg:flex-row items-center gap-7">
        {/* ─── Radial Score Dial with Glass Layering ─── */}
        <div className="relative flex items-center justify-center shrink-0">
          {/* Pulsing Backglow */}
          <div
            className="absolute w-36 h-36 rounded-full blur-2xl opacity-35 transition-all duration-500"
            style={{ background: scoreColor }}
          />

          <svg height={radius * 2} width={radius * 2} className="score-circle-svg relative z-10">
            {/* Background track */}
            <circle
              className="score-circle-bg"
              strokeWidth={stroke}
              fill="transparent"
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
            {/* Gradient progress arc */}
            <circle
              className="score-circle-progress"
              stroke={scoreColor}
              strokeWidth={stroke}
              strokeDasharray={`${circumference} ${circumference}`}
              style={{ strokeDashoffset }}
              fill="transparent"
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
          </svg>

          {/* Score number overlay */}
          <div className="absolute flex flex-col items-center justify-center z-20">
            <span className="text-4xl sm:text-5xl font-extrabold font-heading text-white tabular-nums tracking-tight drop-shadow-md">
              {overall_score}
            </span>
            <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-0.5">
              / 100
            </span>
          </div>
        </div>

        {/* ─── Score Details ─── */}
        <div className="flex-1 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-2.5 mb-2">
            <div className="w-7 h-7 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center backdrop-blur-md">
              <Award className="w-4 h-4 text-sky-300" />
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-white font-heading tracking-tight">
              {score_label}
            </h2>
            <button
              onClick={() => setShowFormula(!showFormula)}
              title="Explain Calculation"
              className="text-slate-400 hover:text-sky-300 transition-colors p-1 rounded-lg hover:bg-white/[0.06]"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>

          <div className="mb-3.5">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-extrabold px-3.5 py-1.5 rounded-xl backdrop-blur-md shadow-sm"
              style={{
                backgroundColor: `${scoreColor}18`,
                color: scoreColor,
                border: `1px solid ${scoreColor}45`
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {rating_tier}
            </span>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed max-w-lg">
            {disclaimer || 'Observational estimate based on visible conditions. Not an accessibility certification.'}
          </p>
        </div>
      </div>

      {/* ─── Category Sub-Scores (Glass Chips) ─── */}
      <div className="mt-6 pt-5 border-t border-white/[0.08]">
        <h4 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-3.5">
          Domain Breakdown
        </h4>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5">
          {category_scores.map((cat) => {
            const catColor = getScoreColor(cat.score);
            return (
              <div
                key={cat.category_id}
                className="flex items-center justify-between p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.07] hover:border-white/20 hover:bg-white/[0.06] backdrop-blur-xl transition-all duration-200 shadow-sm"
              >
                <div>
                  <div className="text-xs font-semibold text-slate-200">{cat.category_name}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 font-medium">
                    {cat.issues_found === 0 ? 'Clear' : `${cat.issues_found} barrier(s)`}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-extrabold font-mono" style={{ color: catColor }}>
                    {cat.score}
                  </span>
                  <span className="text-[10px] text-slate-500 ml-0.5">/100</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── Model Provenance ─── */}
      <div className="mt-5 pt-3.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2">
          <Brain className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-indigo-300 font-semibold">Project Sidewalk Ensemble</span>
          <span className="text-slate-500 hidden sm:inline">• DINOv2 ViT, RampNet, Obstacle & Surface ViTs</span>
        </div>
        <span className="text-slate-400 font-mono text-[10px] bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.06]">
          Deterministic Rule Engine
        </span>
      </div>

      {/* ─── Formula Details Dropdown ─── */}
      {showFormula && (
        <div className="mt-5 p-5 rounded-2xl bg-slate-950/70 border border-sky-500/30 text-xs animate-slide-up backdrop-blur-2xl shadow-xl">
          <div className="flex items-center gap-2 text-sky-300 font-bold mb-3">
            <Calculator className="w-4 h-4 text-sky-400" />
            Deterministic Penalty Formula
          </div>
          <p className="text-slate-300 mb-3.5 font-mono text-xs bg-white/[0.04] p-2.5 rounded-xl border border-white/[0.08]">
            {formula_explanation || 'Score = max(0, 100 − Σ(BaseSeverity × ConfidenceMultiplier))'}
          </p>
          <div className="space-y-2">
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <TrendingDown className="w-3.5 h-3.5 text-rose-400" />
              Applied Penalty Deductions
            </div>
            {penalties_applied.length === 0 ? (
              <div className="text-emerald-400 text-xs font-medium">No deductions applied — pristine score.</div>
            ) : (
              penalties_applied.map((p, idx) => (
                <div key={idx} className="flex justify-between items-center bg-white/[0.04] px-3.5 py-2 rounded-xl text-xs border border-white/[0.05]">
                  <span className="text-slate-200 font-medium">
                    {p.issue_title}
                    <span className="text-slate-400 text-[10px] ml-2 font-mono">
                      [{p.severity.toUpperCase()} • {Math.round(p.confidence * 100)}% conf]
                    </span>
                  </span>
                  <span className="text-rose-400 font-mono font-bold">−{p.effective_penalty} pts</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
