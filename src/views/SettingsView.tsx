import React, { useState } from 'react';
import { 
  Settings, 
  RotateCcw, 
  ShieldCheck, 
  Cpu, 
  Volume2, 
  VolumeX, 
  Sliders, 
  Database,
  CheckCircle2,
  AlertTriangle,
  Info
} from 'lucide-react';
import { useResQStore } from '../store/useResQStore';

export const SettingsView: React.FC = () => {
  const { resetEntirePlatform, addNotification } = useResQStore();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [confidenceThreshold, setConfidenceThreshold] = useState(85);
  const [autoRerouteEnabled, setAutoRerouteEnabled] = useState(true);
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleReset = () => {
    resetEntirePlatform();
    setResetSuccess(true);
    addNotification('Platform Reset', 'All simulated incidents, fleets, and facilities restored to default baseline', 'INFO');
    setTimeout(() => setResetSuccess(false), 2500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="border-b border-[#202738] pb-4">
        <div className="flex items-center space-x-2">
          <Settings className="w-5 h-5 text-gray-400" />
          <h1 className="text-xl sm:text-2xl font-mono font-black text-white uppercase tracking-wider">
            SYSTEM SETTINGS & DISPATCH PROTOCOLS
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">
          Configure AI neural triage parameters, simulation rates, and platform defaults.
        </p>
      </div>

      {resetSuccess && (
        <div className="p-3.5 rounded-lg bg-emerald-950/80 border border-emerald-600 text-emerald-300 text-xs font-mono flex items-center space-x-2 shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>Platform state restored to clean initial benchmark.</span>
        </div>
      )}

      {/* Settings Sections */}
      <div className="space-y-4">
        {/* Section 1: AI Engine Parameters */}
        <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-5 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-gray-200 border-b border-[#202738] pb-2">
            <Cpu className="w-4 h-4 text-blue-400" />
            <span>AI Neural Orchestration Engine</span>
          </div>

          <div className="space-y-4 text-xs font-sans">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <span className="font-semibold text-gray-200 block">Automatic Traffic Rerouting</span>
                <span className="text-gray-400 text-[11px]">
                  Dynamically swap routes when congestion delays exceed 3 minutes.
                </span>
              </div>
              <button
                onClick={() => setAutoRerouteEnabled(!autoRerouteEnabled)}
                className={`w-12 h-6 rounded-full transition-colors p-0.5 ${
                  autoRerouteEnabled ? 'bg-blue-600' : 'bg-gray-700'
                }`}
              >
                <div className={`w-5 h-5 rounded-full bg-white transition-transform ${
                  autoRerouteEnabled ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>

            <div className="pt-2 border-t border-[#1F283B]">
              <div className="flex justify-between mb-1.5 font-mono">
                <span className="text-gray-300">Minimum AI Severity Confidence Threshold:</span>
                <span className="text-blue-400 font-bold">{confidenceThreshold}%</span>
              </div>
              <input
                type="range"
                min="70"
                max="98"
                value={confidenceThreshold}
                onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
                className="w-full accent-blue-500 cursor-pointer"
              />
              <span className="text-[11px] text-gray-500 font-mono block mt-1">
                Threshold below which human dispatcher verification is flagged.
              </span>
            </div>
          </div>
        </div>

        {/* Section 2: Audio & Notification Alerts */}
        <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-5 shadow-xl space-y-4">
          <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-gray-200 border-b border-[#202738] pb-2">
            <Volume2 className="w-4 h-4 text-emerald-400" />
            <span>Telemetry & Audible Alerts</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <div>
              <span className="font-semibold text-gray-200 block">Dispatch Alert Chimes</span>
              <span className="text-gray-400 text-[11px]">
                Audible sirens when critical incidents or reroutes are triggered.
              </span>
            </div>
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2 rounded-lg border transition ${
                soundEnabled 
                  ? 'bg-blue-600/20 text-blue-400 border-blue-500/40' 
                  : 'bg-gray-800 text-gray-500 border-gray-700'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Section 3: Reset Platform */}
        <div className="bg-[#121622] border border-red-900/40 rounded-xl p-5 shadow-xl space-y-3">
          <div className="flex items-center space-x-2 text-xs font-mono font-bold uppercase tracking-wider text-red-400 border-b border-[#202738] pb-2">
            <RotateCcw className="w-4 h-4" />
            <span>Platform Reset Baseline</span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-semibold text-gray-200 block">Reset Simulated Emergency State</span>
              <span className="text-gray-400 text-[11px]">
                Restores INC-2048 to active status, returns fleet to initial coords, and clears reroutes.
              </span>
            </div>

            <button
              onClick={handleReset}
              className="px-4 py-2 rounded-lg bg-red-600/20 hover:bg-red-600 text-red-300 hover:text-white border border-red-500/40 text-xs font-bold font-mono transition"
            >
              RESET TO DEFAULTS
            </button>
          </div>
        </div>

        {/* Safety & Compliance info */}
        <div className="bg-[#111624] border border-[#222C3E] rounded-xl p-4 text-xs text-gray-400 space-y-2">
          <div className="flex items-center space-x-2 text-gray-200 font-semibold">
            <Info className="w-4 h-4 text-blue-400" />
            <span>Prototype Compliance & Disclaimer</span>
          </div>
          <p className="text-[11px] leading-relaxed text-gray-400">
            ResQNet is an AI emergency orchestration prototype built with simulated emergency data. It is not connected to live 911/112 public safety answering points and does not provide certified medical diagnoses.
          </p>
        </div>
      </div>
    </div>
  );
};
