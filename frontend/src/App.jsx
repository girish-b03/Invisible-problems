import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Scanner } from './components/Scanner';
import { ScoreGauge } from './components/ScoreGauge';
import { InspectionView } from './components/InspectionView';
import { MapView } from './components/MapView';
import { Dashboard } from './components/Dashboard';
import { DemoSelector } from './components/DemoSelector';
import { PrivacyModal } from './components/PrivacyModal';
import { ExportReport } from './components/ExportReport';
import { MagicBento } from './components/ui/MagicBento';
import { Beams } from './components/ui/Beams';
import { RandomLetterSwap } from './components/ui/random-letter-swap';
import { api } from './services/api';
import { FALLBACK_DEMO_SCENARIOS, FALLBACK_MAP_ISSUES, FALLBACK_DASHBOARD_STATS } from './services/fallbackData';
import { Sparkles, Layers, ArrowRight, ShieldCheck, Cpu, CheckCircle2 } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState('audit'); // 'audit', 'audit-detail', 'map', 'dashboard'
  const [highContrast, setHighContrast] = useState(false);
  const [privacyShield, setPrivacyShield] = useState(true);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);

  // Core state
  const [demoScenarios, setDemoScenarios] = useState(FALLBACK_DEMO_SCENARIOS);
  const [activeScenarioId, setActiveScenarioId] = useState('demo_blocked_sidewalk');
  const [analysisData, setAnalysisData] = useState(FALLBACK_DEMO_SCENARIOS[1].response);
  const [currentImageDataUri, setCurrentImageDataUri] = useState(null);
  const [currentSvgMarkup, setCurrentSvgMarkup] = useState(null);
  const [selectedDetectionId, setSelectedDetectionId] = useState('det_s2_01');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Map & Community
  const [mapIssues, setMapIssues] = useState(FALLBACK_MAP_ISSUES);
  const [dashboardStats, setDashboardStats] = useState(FALLBACK_DASHBOARD_STATS);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (highContrast) document.body.classList.add('high-contrast');
    else document.body.classList.remove('high-contrast');
  }, [highContrast]);

  useEffect(() => {
    const initData = async () => {
      try {
        const scenarios = await api.getDemoScenarios();
        if (scenarios?.length > 0) {
          setDemoScenarios(scenarios);
          loadScenario(scenarios[1]);
        }
        const issues = await api.getMapIssues();
        if (issues) setMapIssues(issues);
        const stats = await api.getDashboardStats();
        if (stats) setDashboardStats(stats);
      } catch (err) {
        console.warn('Initial data load error:', err);
      }
    };
    initData();
  }, []);

  const showNotification = (msg, type = 'info') => {
    setNotification({ msg, type });
    setTimeout(() => setNotification(null), 3500);
  };

  const loadScenario = (scenario) => {
    setActiveScenarioId(scenario.id);
    setAnalysisData(scenario.response);
    setSelectedDetectionId(scenario.response.detections[0]?.id || null);
    setCurrentImageDataUri(scenario.response.anonymized_image_data_uri || null);
    fetch(`/api/demo/image/${scenario.image_filename}`)
      .then(res => res.text())
      .then(svg => setCurrentSvgMarkup(svg))
      .catch(() => setCurrentSvgMarkup(null));
  };

  const handleSelectScenario = (scenarioId) => {
    const target = demoScenarios.find(s => s.id === scenarioId) || FALLBACK_DEMO_SCENARIOS[0];
    loadScenario(target);
    showNotification(`Loaded: ${target.title}`, 'success');
  };

  const handleAnalyzeFile = async (file, notes) => {
    try {
      setIsAnalyzing(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        setCurrentImageDataUri(e.target.result);
        setCurrentSvgMarkup(null);
      };
      reader.readAsDataURL(file);
      const result = await api.analyzeImage(file, notes);
      setAnalysisData(result);
      if (result.anonymized_image_data_uri) setCurrentImageDataUri(result.anonymized_image_data_uri);
      setSelectedDetectionId(result.detections[0]?.id || null);
      showNotification(`Score: ${result.observation_score.overall_score}/100`, 'success');
    } catch (err) {
      showNotification(`Error: ${err.message}`, 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleVerifyDetection = async (detectionId, action, notes, editedFields) => {
    try {
      const res = await api.submitVerification(detectionId, action, notes, editedFields);
      showNotification(res.message, 'success');
      const updatedStats = await api.getDashboardStats();
      setDashboardStats(updatedStats);
      const updatedIssues = await api.getMapIssues();
      setMapIssues(updatedIssues);
    } catch (err) {
      showNotification(`Error: ${err.message}`, 'error');
    }
  };

  const handleAddToMap = async (detection) => {
    try {
      const newIssue = await api.addToMap(
        detection,
        37.7749 + (Math.random() - 0.5) * 0.01,
        -122.4194 + (Math.random() - 0.5) * 0.01,
        'Audited Public Space'
      );
      setMapIssues(prev => [newIssue, ...prev]);
      showNotification(`Added to map: ${newIssue.title}`, 'success');
    } catch (err) {
      showNotification(`Map error: ${err.message}`, 'error');
    }
  };

  const handlePurgeData = async () => {
    await api.purgeUserData();
    showNotification('Session data purged.', 'info');
  };

  const handleRefreshMap = async () => {
    const issues = await api.getMapIssues();
    setMapIssues(issues);
    showNotification('Map refreshed.', 'info');
  };

  const currentScenario = demoScenarios.find(s => s.id === activeScenarioId);
  const barrierCount = analysisData?.detections?.length || 0;

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-cyan-500 selection:text-slate-950">
      {/* ─── 3D Beams Background Layer (React Bits) ─── */}
      <div className="fixed inset-0 w-full h-full pointer-events-none z-0 overflow-hidden opacity-80">
        <Beams
          beamWidth={2.2}
          beamHeight={16}
          beamNumber={14}
          lightColor="#00f3ff"
          speed={1.8}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={0}
        />
      </div>

      {/* Ambient Neon Glow Plasma Fields */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[10%] left-[15%] w-96 h-96 rounded-full bg-cyan-500/10 blur-[110px] animate-float" />
        <div className="absolute bottom-[20%] right-[10%] w-[450px] h-[450px] rounded-full bg-purple-500/10 blur-[130px] animate-float" style={{ animationDelay: '-3s' }} />
        <div className="absolute top-[50%] right-[35%] w-80 h-80 rounded-full bg-pink-500/[0.07] blur-[95px] animate-float" style={{ animationDelay: '-6s' }} />
      </div>

      {/* Navigation Header (Matches Screenshot Pill Design with RandomLetterSwap) */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        highContrast={highContrast}
        setHighContrast={setHighContrast}
        privacyShield={privacyShield}
        setPrivacyShield={setPrivacyShield}
        onOpenPrivacy={() => setIsPrivacyOpen(true)}
        onOpenReport={() => setIsReportOpen(true)}
        onPurgeData={handlePurgeData}
      />

      {/* Glass Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 toast-enter">
          <div className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl border text-xs font-bold shadow-2xl backdrop-blur-2xl ${
            notification.type === 'error'
              ? 'bg-rose-950/80 border-rose-400/40 text-rose-200 shadow-rose-950/50'
              : notification.type === 'success'
              ? 'bg-emerald-950/80 border-emerald-400/40 text-emerald-200 shadow-emerald-950/50'
              : 'bg-slate-900/85 border-sky-400/40 text-sky-200 shadow-sky-950/50'
          }`}>
            <span className={`w-2.5 h-2.5 rounded-full animate-ping ${
              notification.type === 'error' ? 'bg-rose-400' : notification.type === 'success' ? 'bg-emerald-400' : 'bg-sky-400'
            }`} />
            {notification.msg}
          </div>
        </div>
      )}

      {/* Main Content Viewport */}
      <div className="flex-1 px-4 sm:px-6 lg:px-8 pb-10 relative z-10">
        {/* ─── TAB: LIVE AUDITOR (FRONT OVERVIEW PAGE) ─── */}
        {activeTab === 'audit' && (
          <main className="space-y-6 max-w-[1440px] mx-auto animate-fade-in">
            {/* 1. Benchmark Environments */}
            <DemoSelector
              scenarios={demoScenarios}
              activeScenarioId={activeScenarioId}
              onSelectScenario={handleSelectScenario}
            />

            {/* 2. Scanner / Upload Component */}
            <Scanner
              onAnalyzeFile={handleAnalyzeFile}
              onSelectDemoScenario={handleSelectScenario}
              isAnalyzing={isAnalyzing}
              currentScenario={currentScenario}
            />

            {/* 3. Score Gauge (AI Accessibility Observation Score) */}
            {analysisData && <ScoreGauge observationScore={analysisData.observation_score} />}

            {/* 4. Action Banner / Button to Navigate to Detailed Inspection */}
            <div className="glass-panel p-6 sm:p-7 shadow-2xl relative overflow-hidden group border-cyan-400/40 bg-gradient-to-r from-slate-950/95 via-cyan-950/25 to-indigo-950/40 hover:border-cyan-400/70 hover:shadow-[0_0_35px_rgba(0,243,255,0.3)] transition-all duration-300">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500/25 to-indigo-500/25 border border-cyan-400/50 flex items-center justify-center shrink-0 backdrop-blur-xl group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(0,243,255,0.5)] transition-all">
                    <Layers className="w-6 h-6 text-cyan-300" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <h3 className="text-base sm:text-lg font-extrabold font-heading text-white tracking-tight">
                        Spatial Scene Analysis &amp; Barrier Inspection
                      </h3>
                      <span className="text-xs font-bold font-mono text-cyan-300 bg-cyan-500/15 px-2.5 py-0.5 rounded-full border border-cyan-400/40 shadow-[0_0_12px_rgba(0,243,255,0.25)]">
                        {barrierCount} Barrier{barrierCount !== 1 ? 's' : ''} Detected
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                      Explore the interactive 2D spatial canvas with computer vision bounding boxes, multi-persona impact matrix (Wheelchair, Low-Vision, Elderly), and on-site human verification tools.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setActiveTab('audit-detail')}
                  className="btn btn-primary text-sm py-3.5 px-6 rounded-2xl flex items-center gap-3 shrink-0 shadow-xl shadow-cyan-500/30 hover:scale-105 transition-transform cursor-pointer"
                >
                  <RandomLetterSwap
                    label={`Inspect Spatial Scene & Findings (${barrierCount})`}
                    className="font-bold tracking-wide"
                    staggerDuration={0.02}
                  />
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* 5. Magic Bento Interactive Component */}
            <div className="pt-3">
              <div className="flex items-center justify-between mb-4 px-1">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                  <h3 className="text-xs font-extrabold uppercase tracking-widest text-cyan-300 font-heading">
                    AI Architectural Pillars &amp; Core Guardrails
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-slate-400 hidden sm:inline">
                  Interactive 3D Bento Grid with GSAP Spotlight &amp; Star Particles
                </span>
              </div>
              
              <MagicBento
                enableStars={true}
                enableSpotlight={true}
                enableBorderGlow={true}
                enableTilt={true}
                enableMagnetism={true}
                clickEffect={true}
                spotlightRadius={300}
                particleCount={14}
                glowColor="0, 243, 255"
              />
            </div>
          </main>
        )}

        {/* ─── TAB: DETAILED INSPECTION VIEW (SEPARATE PAGE) ─── */}
        {activeTab === 'audit-detail' && (
          <InspectionView
            analysisData={analysisData}
            currentImageDataUri={currentImageDataUri}
            currentSvgMarkup={currentSvgMarkup}
            selectedDetectionId={selectedDetectionId}
            setSelectedDetectionId={setSelectedDetectionId}
            onVerifyDetection={handleVerifyDetection}
            onAddToMap={handleAddToMap}
            onBack={() => setActiveTab('audit')}
            activeScenarioTitle={currentScenario?.title}
          />
        )}

        {/* ─── TAB: MAP ─── */}
        {activeTab === 'map' && (
          <main className="max-w-[1440px] mx-auto animate-fade-in">
            <MapView
              issues={mapIssues}
              onVerifyIssue={(id, action) => handleVerifyDetection(id, action)}
              onRefreshMap={handleRefreshMap}
            />
          </main>
        )}

        {/* ─── TAB: DASHBOARD ─── */}
        {activeTab === 'dashboard' && (
          <main className="max-w-[1440px] mx-auto animate-fade-in">
            <Dashboard stats={dashboardStats} />
          </main>
        )}
      </div>

      {/* Frosted Glass Footer */}
      <footer className="relative z-10 px-4 sm:px-6 lg:px-8 py-8 border-t border-white/[0.06] text-center text-xs text-slate-400 space-y-2 bg-slate-950/40 backdrop-blur-xl">
        <p className="font-bold text-slate-300 font-heading">
          Invisible Problems &bull; AI-Powered Observable Accessibility Barrier Auditor
        </p>
        <p className="max-w-2xl mx-auto text-[11px] text-slate-400 leading-relaxed">
          <strong>Ethical Notice:</strong> This application identifies observable potential barriers in public imagery. It does not certify ADA, ISO, or municipal building code compliance.
        </p>
      </footer>

      {/* Modals */}
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} onPurgeData={handlePurgeData} />
      <ExportReport isOpen={isReportOpen} onClose={() => setIsReportOpen(false)} analysisData={analysisData} />
    </div>
  );
}
