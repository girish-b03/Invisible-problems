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

  useEffect(() => {
    setAnimatedScore(0);
    const timer = setTimeout(() => setAnimatedScore(overall_score), 80);
    return () => clearTimeout(timer);
  }, [overall_score]);

  if (!observationScore) return null;

  const radius = 78;
  const stroke = 12;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  const getScoreColor = (score) => {
    if (score >= 85) return '#00ff88'; // Neon Emerald
    if (score >= 65) return '#ffaa00'; // Neon Amber
    if (score >= 40) return '#ff7700'; // Neon Orange
    return '#ff2a5f';                  // Neon Rose
  };

  const scoreColor = getScoreColor(overall_score);

  return (
    <div className="glass-panel p-6 sm:p-8 animate-fade-in shadow-2xl relative border-cyan-500/30">
      {/* Dynamic Ambient Neon Aura */}
      <div
        className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-3xl opacity-30 pointer-events-none transition-all duration-700"
        style={{ background: scoreColor }}
      />

      <div className="flex flex-col lg:flex-row items-center gap-8">
        {/* ─── Radial Score Dial with Neon Aura ─── */}
        <div className="relative flex items-center justify-center shrink-0">
          {/* Pulsing Neon Backglow */}
          <div
            className="absolute w-40 h-40 rounded-full blur-2xl opacity-40 transition-all duration-500"
            style={{ background: scoreColor }}
          />

          <svg height={radius * 2} width={radius * 2} className="score-circle-svg relative z-10">
            <circle
              className="score-circle-bg"
              strokeWidth={stroke}
              fill="transparent"
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
            <circle
              className="score-circle-progress"
              stroke={scoreColor}
              strokeWidth={stroke}
              strokeDasharray={`${circumference} ${circumference}`}
              style={{
                strokeDashoffset,
                filter: `drop-shadow(0 0 12px ${scoreColor})`
              }}
              fill="transparent"
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
          </svg>

          {/* Score number overlay */}
          <div className="absolute flex flex-col items-center justify-center z-20">
            <span className="text-4xl sm:text-5xl font-extrabold font-heading text-white tabular-nums tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">
              {overall_score}
            </span>
            <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-0.5">
              / 100
            </span>
          </div>
        </div>

        {/* ─── Score Details ─── */}
        <div className="flex-1 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-2.5 mb-2.5">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/15 border border-cyan-400/40 flex items-center justify-center backdrop-blur-md shadow-[0_0_15px_rgba(0,243,255,0.25)]">
              <Award className="w-4.5 h-4.5 text-cyan-300" />
            </div>
            <h2 className="text-base sm:text-lg font-extrabold text-white font-heading tracking-tight">
              {score_label}
            </h2>
            <button
              onClick={() => setShowFormula(!showFormula)}
              title="Explain Calculation"
              className="text-slate-400 hover:text-cyan-300 transition-colors p-1 rounded-lg hover:bg-white/[0.06]"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>

          <div className="mb-4">
            <span
              className="inline-flex items-center gap-2 text-xs font-extrabold px-4 py-1.5 rounded-full backdrop-blur-md shadow-lg"
              style={{
                backgroundColor: `${scoreColor}20`,
                color: scoreColor,
                border: `1.5px solid ${scoreColor}60`,
                boxShadow: `0 0 20px ${scoreColor}35`
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {rating_tier}
            </span>
          </div>

          <p className="text-xs text-slate-300 leading-relaxed max-w-lg">
            {disclaimer || 'Observational estimate based on visible conditions. Not an accessibility certification.'}
          </p>
        </div>
      </div>

      {/* ─── Category Sub-Scores (Neon Glass Chips) ─── */}
      <div className="mt-8 pt-7 border-t border-white/[0.08]">
        <h4 className="text-[11px] font-extrabold text-cyan-300 uppercase tracking-widest mb-4.5 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#00f3ff]" />
          Domain Breakdown
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
          {category_scores.map((cat) => {
            const catColor = getScoreColor(cat.score);
            return (
              <div
                key={cat.category_id}
                className="flex items-center justify-between p-4.5 sm:p-5 rounded-2xl bg-slate-950/60 border border-white/[0.08] hover:border-cyan-400/40 hover:bg-slate-900/80 hover:shadow-[0_0_20px_rgba(0,243,255,0.2)] backdrop-blur-xl transition-all duration-300"
              >
                <div>
                  <div className="text-xs sm:text-sm font-bold text-slate-200">{cat.category_name}</div>
                  <div className="text-[11px] text-slate-400 mt-1 font-medium">
                    {cat.issues_found === 0 ? 'Clear' : `${cat.issues_found} barrier(s)`}
                  </div>
                </div>
                <div className="text-right pl-3">
                  <span className="text-base sm:text-lg font-extrabold font-mono" style={{ color: catColor, textShadow: `0 0 10px ${catColor}60` }}>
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
      <div className="mt-6 pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2">
          <Brain className="w-4 h-4 text-purple-400" />
          <span className="text-purple-300 font-bold">Project Sidewalk Ensemble</span>
          <span className="text-slate-400 hidden sm:inline">&bull; DINOv2 ViT, RampNet, Obstacle &amp; Surface Models</span>
        </div>
        <span className="text-cyan-300 font-mono text-[10px] bg-cyan-950/60 px-2.5 py-1 rounded-lg border border-cyan-400/30 shadow-[0_0_10px_rgba(0,243,255,0.15)]">
          Deterministic Rule Engine
        </span>
      </div>

      {/* ─── Formula Details Dropdown ─── */}
      {showFormula && (
        <div className="mt-5 p-5 rounded-2xl bg-slate-950/90 border-2 border-cyan-400/40 text-xs animate-slide-up backdrop-blur-2xl shadow-[0_0_30px_rgba(0,243,255,0.25)]">
          <div className="flex items-center gap-2 text-cyan-300 font-bold mb-3">
            <Calculator className="w-4 h-4 text-cyan-400" />
            Deterministic Penalty Formula
          </div>
          <p className="text-cyan-100 mb-3.5 font-mono text-xs bg-cyan-950/50 p-3 rounded-xl border border-cyan-500/30">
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
                      [{p.severity.toUpperCase()} &bull; {Math.round(p.confidence * 100)}% conf]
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
