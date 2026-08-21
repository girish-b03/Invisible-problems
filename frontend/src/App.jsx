import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Scanner } from './components/Scanner';
import { ImageCanvas } from './components/ImageCanvas';
import { ScoreGauge } from './components/ScoreGauge';
import { FindingCard } from './components/FindingCard';
import { MapView } from './components/MapView';
import { Dashboard } from './components/Dashboard';
import { DemoSelector } from './components/DemoSelector';
import { PrivacyModal } from './components/PrivacyModal';
import { ExportReport } from './components/ExportReport';
import { api } from './services/api';
import { FALLBACK_DEMO_SCENARIOS, FALLBACK_MAP_ISSUES, FALLBACK_DASHBOARD_STATS } from './services/fallbackData';

export function App() {
  const [activeTab, setActiveTab] = useState('audit');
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

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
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

      {/* Toast Notification */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-50 toast-enter">
          <div className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border text-xs font-semibold shadow-2xl backdrop-blur-lg ${
            notification.type === 'error'
              ? 'bg-rose-950/90 border-rose-500/40 text-rose-200'
              : notification.type === 'success'
              ? 'bg-emerald-950/90 border-emerald-500/30 text-emerald-200'
              : 'bg-dark-700/90 border-sky-500/30 text-sky-200'
          }`}>
            <span className={`w-2 h-2 rounded-full animate-pulse ${
              notification.type === 'error' ? 'bg-rose-400' : notification.type === 'success' ? 'bg-emerald-400' : 'bg-sky-400'
            }`} />
            {notification.msg}
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 px-4 lg:px-8 pb-8">
        {/* ─── TAB: LIVE AUDITOR ─── */}
        {activeTab === 'audit' && (
          <main className="space-y-5 max-w-[1440px] mx-auto">
            <DemoSelector
              scenarios={demoScenarios}
              activeScenarioId={activeScenarioId}
              onSelectScenario={handleSelectScenario}
            />

            <Scanner
              onAnalyzeFile={handleAnalyzeFile}
              onSelectDemoScenario={handleSelectScenario}
              isAnalyzing={isAnalyzing}
              currentScenario={demoScenarios.find(s => s.id === activeScenarioId)}
            />

            {analysisData && <ScoreGauge observationScore={analysisData.observation_score} />}

            {/* Two-Column: Canvas + Findings */}
            <div className="layout-grid">
              <div className="h-full">
                <ImageCanvas
                  imageDataUri={currentImageDataUri}
                  svgMarkup={currentSvgMarkup}
                  detections={analysisData?.detections || []}
                  selectedDetectionId={selectedDetectionId}
                  onSelectDetection={(id) => setSelectedDetectionId(id)}
                  privacyApplied={analysisData?.privacy_applied}
                  facesCount={analysisData?.faces_anonymized_count}
                  platesCount={analysisData?.plates_anonymized_count}
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Potential Barriers ({analysisData?.detections?.length || 0})
                  </h3>
                  <span className="text-[10px] text-slate-600 font-medium">
                    Human Verification Required
                  </span>
                </div>

                {analysisData?.detections?.length === 0 ? (
                  <div className="glass-panel p-8 text-center">
                    <p className="text-sm font-semibold text-emerald-400 mb-1">
                      No significant barriers observed.
                    </p>
                    <p className="text-xs text-slate-500">
                      Physical measurements and on-site inspection still recommended.
                    </p>
                  </div>
                ) : (
                  analysisData?.detections?.map((detection) => (
                    <FindingCard
                      key={detection.id}
                      detection={detection}
                      isSelected={selectedDetectionId === detection.id}
                      onSelect={(id) => setSelectedDetectionId(id)}
                      onVerify={handleVerifyDetection}
                      onAddToMap={handleAddToMap}
                    />
                  ))
                )}
              </div>
            </div>
          </main>
        )}

        {/* ─── TAB: MAP ─── */}
        {activeTab === 'map' && (
          <main className="max-w-[1440px] mx-auto">
            <MapView
              issues={mapIssues}
              onVerifyIssue={(id, action) => handleVerifyDetection(id, action)}
              onRefreshMap={handleRefreshMap}
            />
          </main>
        )}

        {/* ─── TAB: DASHBOARD ─── */}
        {activeTab === 'dashboard' && (
          <main className="max-w-[1440px] mx-auto">
            <Dashboard stats={dashboardStats} />
          </main>
        )}
      </div>

      {/* Footer */}
      <footer className="px-4 lg:px-8 py-6 border-t border-white/[0.04] text-center text-xs text-slate-600 space-y-1.5">
        <p className="font-semibold text-slate-400">
          Invisible Problems • AI-Powered Observable Accessibility Barrier Auditor
        </p>
        <p className="max-w-2xl mx-auto text-[11px] text-slate-600 leading-relaxed">
          <strong>Notice:</strong> This application identifies observable potential barriers. It does not certify ADA, ISO, or building code compliance.
        </p>
      </footer>

      {/* Modals */}
      <PrivacyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} onPurgeData={handlePurgeData} />
      <ExportReport isOpen={isReportOpen} onClose={() => setIsReportOpen(false)} analysisData={analysisData} />
    </div>
  );
}
