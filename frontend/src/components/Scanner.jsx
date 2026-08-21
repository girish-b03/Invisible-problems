import React, { useState, useRef } from 'react';
import { Camera, Upload, Video, Sparkles, RefreshCw, ImagePlus } from 'lucide-react';

export function Scanner({
  onAnalyzeFile,
  onSelectDemoScenario,
  isAnalyzing,
  currentScenario
}) {
  const [mode, setMode] = useState('upload');
  const [dragOver, setDragOver] = useState(false);
  const [notes, setNotes] = useState('');
  const [cameraActive, setCameraActive] = useState(false);
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const startCamera = async () => {
    try {
      setMode('camera');
      setCameraActive(true);
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment', width: { ideal: 1280 } }
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play();
        }
      }
    } catch (err) {
      console.warn('Camera access not available:', err);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(t => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  const captureCameraFrame = () => {
    if (!videoRef.current) return;
    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth || 640;
    canvas.height = videoRef.current.videoHeight || 480;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(videoRef.current, 0, 0, canvas.width, canvas.height);
    canvas.toBlob((blob) => {
      if (blob) {
        const file = new File([blob], 'camera_snapshot.jpg', { type: 'image/jpeg' });
        stopCamera();
        setMode('upload');
        onAnalyzeFile(file, notes);
      }
    }, 'image/jpeg', 0.9);
  };

  const handleFileDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onAnalyzeFile(e.dataTransfer.files[0], notes);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      onAnalyzeFile(e.target.files[0], notes);
    }
  };

  const modes = [
    { id: 'upload', label: 'Upload', icon: Upload },
    { id: 'camera', label: 'Camera', icon: Camera, action: startCamera },
    { id: 'video', label: 'Video', icon: Video },
  ];

  return (
    <div className="glass-panel p-5 animate-fade-in">
      {/* Mode Tabs */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-1 bg-white/[0.03] p-0.5 rounded-lg border border-white/[0.06]">
          {modes.map(({ id, label, icon: Icon, action }) => (
            <button
              key={id}
              onClick={() => { stopCamera(); setMode(id); action?.(); }}
              className={`flex items-center gap-1.5 text-xs font-semibold py-1.5 px-3 rounded-md transition-all ${
                mode === id
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <button
          onClick={() => onSelectDemoScenario('demo_blocked_sidewalk')}
          className="flex items-center gap-1.5 text-xs font-medium py-1.5 px-3 rounded-lg text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 hover:bg-indigo-500/15 transition-all"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Presets</span>
        </button>
      </div>

      {/* Camera Viewfinder */}
      {mode === 'camera' && (
        <div className="relative rounded-xl overflow-hidden bg-black border border-sky-500/30 aspect-video">
          <video ref={videoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
          <div className="scan-line" />

          <div className="absolute top-3 left-3 flex items-center gap-2 bg-dark-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-[11px] text-slate-200">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live Feed • Privacy Active
          </div>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
            <button
              onClick={captureCameraFrame}
              disabled={isAnalyzing}
              className="btn btn-emerald text-sm py-2.5 px-6 rounded-full shadow-xl shadow-emerald-500/25"
            >
              <Camera className="w-4 h-4" />
              Capture & Analyze
            </button>
            <button onClick={stopCamera} className="btn btn-secondary text-sm py-2 px-4 rounded-full">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Upload Drop Zone */}
      {mode === 'upload' && (
        <div
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleFileDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`relative rounded-2xl p-10 text-center cursor-pointer transition-all duration-300 border-2 border-dashed group ${
            dragOver
              ? 'border-sky-400 bg-sky-500/[0.08] scale-[0.995]'
              : 'border-white/[0.08] hover:border-white/[0.15] bg-white/[0.015] hover:bg-white/[0.025]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic"
            className="hidden"
            onChange={handleFileInputChange}
          />

          {/* Icon */}
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500/15 to-indigo-500/15 border border-sky-500/15 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform duration-300">
            <ImagePlus className="w-7 h-7 text-sky-400" />
          </div>

          <h3 className="text-base font-semibold text-slate-100 mb-1.5">
            Drop photo of sidewalk, entrance, ramp, or signage
          </h3>
          <p className="text-xs text-slate-500 mb-4 max-w-sm mx-auto leading-relaxed">
            JPEG, PNG, WebP supported (max 15MB). Faces and license plates are automatically blurred.
          </p>

          <div className="inline-flex items-center gap-2 text-xs font-semibold text-sky-400 bg-sky-500/10 px-4 py-2 rounded-full border border-sky-500/20 group-hover:bg-sky-500/15 transition-all">
            <Upload className="w-3.5 h-3.5" />
            Browse Files
          </div>
        </div>
      )}

      {/* Video Upload */}
      {mode === 'video' && (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="rounded-2xl p-10 text-center cursor-pointer border-2 border-dashed border-white/[0.08] hover:border-purple-500/30 bg-white/[0.015] hover:bg-purple-500/[0.03] transition-all group"
        >
          <input ref={fileInputRef} type="file" accept="video/mp4,video/quicktime,video/webm" className="hidden" onChange={handleFileInputChange} />
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/15 to-pink-500/15 border border-purple-500/15 flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform">
            <Video className="w-7 h-7 text-purple-400" />
          </div>
          <h3 className="text-base font-semibold text-slate-100 mb-1.5">
            Upload short video of pedestrian path
          </h3>
          <p className="text-xs text-slate-500 mb-4 max-w-sm mx-auto">
            Keyframes sampled along the walking corridor to detect barrier transitions.
          </p>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-purple-400 bg-purple-500/10 px-4 py-2 rounded-full border border-purple-500/20">
            Select MP4 / WebM
          </div>
        </div>
      )}

      {/* Analyzing state */}
      {isAnalyzing && (
        <div className="mt-4 p-4 rounded-xl bg-sky-950/30 border border-sky-500/20 flex items-center gap-3">
          <RefreshCw className="w-5 h-5 text-sky-400 animate-spin" />
          <div>
            <p className="text-sm font-semibold text-sky-200">Running CV Pipeline...</p>
            <p className="text-[11px] text-sky-400/70">EXIF Strip → PII Blur → Model Inference → Score</p>
          </div>
        </div>
      )}
    </div>
  );
}
