import React, { useState, useEffect } from 'react';
import { HelpCircle, Calculator, TrendingDown, Award, Brain } from 'lucide-react';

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

  // SVG Gauge
  const radius = 72;
  const stroke = 10;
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
    <div className="glass-panel p-6 animate-fade-in">
      <div className="flex flex-col lg:flex-row items-center gap-6">
        {/* ─── Radial Score Dial ─── */}
        <div className="relative flex items-center justify-center shrink-0">
          {/* Ambient glow behind dial */}
          <div
            className="absolute w-28 h-28 rounded-full blur-2xl opacity-25"
            style={{ background: scoreColor }}
          />

          <svg height={radius * 2} width={radius * 2} className="score-circle-svg">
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
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold font-heading text-white tabular-nums">
              {overall_score}
            </span>
            <span className="text-[10px] text-slate-500 font-semibold tracking-wider uppercase mt-0.5">
              / 100
            </span>
          </div>
        </div>

        {/* ─── Score Details ─── */}
        <div className="flex-1 text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start gap-2 mb-1.5">
            <Award className="w-4 h-4 text-sky-400" />
            <h2 className="text-base font-bold text-white font-heading">
              {score_label}
            </h2>
            <button
              onClick={() => setShowFormula(!showFormula)}
              className="text-slate-500 hover:text-sky-400 transition-colors"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>

          <div className="mb-3">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-lg"
              style={{
                backgroundColor: `${scoreColor}15`,
                color: scoreColor,
                border: `1px solid ${scoreColor}30`
              }}
            >
              {rating_tier}
            </span>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed max-w-lg">
            {disclaimer || 'Observational estimate based on visible conditions. Not an accessibility certification.'}
          </p>
        </div>
      </div>

      {/* ─── Category Sub-Scores ─── */}
      <div className="mt-5 pt-5 border-t border-white/[0.06]">
        <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-3">
          Domain Breakdown
        </h4>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2">
          {category_scores.map((cat) => {
            const catColor = getScoreColor(cat.score);
            return (
              <div
                key={cat.category_id}
                className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] hover:border-white/[0.1] transition-all"
              >
                <div>
                  <div className="text-xs font-medium text-slate-300">{cat.category_name}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">
                    {cat.issues_found === 0 ? 'Clear' : `${cat.issues_found} barrier(s)`}
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-sm font-bold font-mono" style={{ color: catColor }}>
                    {cat.score}
                  </span>
                  <span className="text-[9px] text-slate-600 ml-0.5">/100</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── Model Provenance ─── */}
      <div className="mt-4 pt-3 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-2">
          <Brain className="w-3.5 h-3.5 text-indigo-400" />
          <span className="text-indigo-300 font-medium">Project Sidewalk Ensemble</span>
          <span className="text-slate-600">DINOv2 ViT • RampNet • Obstacle • Surface</span>
        </div>
        <span className="text-slate-600">Deterministic Rule Fusion</span>
      </div>

      {/* ─── Formula Details Dropdown ─── */}
      {showFormula && (
        <div className="mt-4 p-4 rounded-xl bg-dark-900/80 border border-sky-500/20 text-xs animate-slide-up">
          <div className="flex items-center gap-2 text-sky-400 font-bold mb-3">
            <Calculator className="w-4 h-4" />
            Scoring Formula
          </div>
          <p className="text-slate-400 mb-3 font-mono text-[11px]">
            {formula_explanation || 'Score = 100 − Σ(BaseSeverity × ConfidenceMultiplier)'}
          </p>
          <div className="space-y-1.5">
            <div className="text-[11px] font-semibold text-slate-500 mb-1.5 flex items-center gap-1.5">
              <TrendingDown className="w-3.5 h-3.5" />
              Applied Deductions
            </div>
            {penalties_applied.length === 0 ? (
              <div className="text-emerald-400 text-[11px]">No deductions — 100% baseline.</div>
            ) : (
              penalties_applied.map((p, idx) => (
                <div key={idx} className="flex justify-between items-center bg-white/[0.03] px-3 py-1.5 rounded-lg text-[11px]">
                  <span className="text-slate-300">
                    {p.issue_title}
                    <span className="text-slate-500 ml-1.5">{p.severity.toUpperCase()} • {Math.round(p.confidence * 100)}%</span>
                  </span>
                  <span className="text-rose-400 font-mono font-bold">−{p.effective_penalty}</span>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
