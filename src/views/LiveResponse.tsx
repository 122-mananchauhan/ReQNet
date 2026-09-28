import React, { useEffect, useState } from 'react';
import { 
  Radio, 
  AlertTriangle, 
  CheckCircle2, 
  Clock, 
  Navigation, 
  RotateCw, 
  ShieldAlert, 
  Building2, 
  ArrowRight,
  Flame,
  Check,
  CheckCircle,
  Sparkles,
  Zap,
  CheckCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { useResQStore } from '../store/useResQStore';
import { LiveMap } from '../components/map/LiveMap';

export const LiveResponse: React.FC = () => {
  const { 
    incidents, 
    units, 
    hospitals, 
    trafficState, 
    hospitalFailureState, 
    liveEtaSeconds, 
    decrementEta,
    simulateTrafficChange, 
    simulateHospitalUnavailable, 
    confirmAlternativeHospital,
    resolveActiveIncident,
    currentActiveRoute,
    setActiveScreen
  } = useResQStore();

  // Active incident INC-2048
  const incident = incidents.find((i) => i.id === 'INC-2048') || incidents[0];

  // Live countdown timer for ETA
  useEffect(() => {
    const timer = setInterval(() => {
      decrementEta();
    }, 1000);
    return () => clearInterval(timer);
  }, [decrementEta]);

  const formatEta = (totalSec: number) => {
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleResolve = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
    });
    resolveActiveIncident();
  };

  // Timeline events
  const timelineSteps = [
    { label: 'Emergency reported', status: 'done', time: '10:42 AM' },
    { label: 'AI analyzed', status: 'done', time: '10:43 AM' },
    { label: 'Resources assigned', status: 'done', time: '10:43 AM' },
    { label: 'Response dispatched', status: 'done', time: '10:44 AM' },
    { 
      label: trafficState.isRerouted 
        ? 'Units en route (Rerouted via bypass)' 
        : 'Units en route', 
      status: 'active', 
      time: '10:45 AM' 
    },
    { 
      label: hospitalFailureState.alternativeSelected 
        ? 'Hospital H03 notified & preparing' 
        : 'Hospital H02 notified & preparing', 
      status: hospitalFailureState.alternativeSelected ? 'done' : 'active', 
      time: '10:45 AM' 
    },
    { label: 'Arrival on scene', status: 'pending', time: 'ETA 04:32' },
    { label: 'Resolution & Hospital Transfer', status: 'pending', time: 'Pending' },
  ];

  return (
    <div className="space-y-5 pb-12">
      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-[#121622] border border-[#242E44] p-4 sm:p-5 rounded-xl shadow-xl">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span className="font-mono text-lg font-black text-red-400">
              {incident?.id || 'INC-2048'}
            </span>
            <span className="text-gray-500 font-mono">|</span>
            <span className="text-sm font-bold text-white uppercase tracking-wider">
              {incident?.type || 'ROAD ACCIDENT'}
            </span>
            <span className="text-gray-500 font-mono">|</span>
            <span className="text-[11px] font-mono font-bold bg-red-950 text-red-300 border border-red-700 px-2 py-0.5 rounded">
              CRITICAL
            </span>
          </div>
          <div className="flex items-center space-x-2 text-xs text-gray-400">
            <Navigation className="w-3.5 h-3.5 text-gray-400" />
            <span>Location: <strong>{incident?.location || 'NH-48 near Expressway Jn'}</strong></span>
            <span>&bull;</span>
            <span className="text-amber-400 font-semibold">{incident?.affectedCount || 2} confirmed casualties</span>
          </div>
        </div>

        {/* Live Status indicator & Simulation triggers */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center space-x-2 bg-[#172030] px-3.5 py-1.5 rounded-lg border border-[#2B3952] text-xs font-mono">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-ping"></span>
            <span className="text-gray-300">STATUS:</span>
            <span className="text-blue-400 font-bold">RESPONSE IN PROGRESS</span>
          </div>

          {/* Traffic Simulation Trigger Button */}
          <button
            onClick={simulateTrafficChange}
            disabled={trafficState.isCongested || trafficState.isRecalculating}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition border ${
              trafficState.isRerouted 
                ? 'bg-emerald-950/80 text-emerald-300 border-emerald-600/80' 
                : 'bg-amber-950/80 hover:bg-amber-900/80 text-amber-300 border-amber-600/80'
            }`}
            title="Simulate congestion on primary route and trigger automatic AI rerouting"
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>{trafficState.isRerouted ? 'TRAFFIC RE-SIMULATE' : 'SIMULATE TRAFFIC CHANGE'}</span>
          </button>

          {/* Hospital Failure Simulation Trigger Button */}
          <button
            onClick={simulateHospitalUnavailable}
            disabled={hospitalFailureState.isTriggered && hospitalFailureState.alternativeSelected}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition border ${
              hospitalFailureState.alternativeSelected
                ? 'bg-cyan-950/80 text-cyan-300 border-cyan-600/80'
                : 'bg-red-950/80 hover:bg-red-900/80 text-red-300 border-red-700/80'
            }`}
            title="Simulate emergency hospital divert and trigger dynamic hospital reallocation"
          >
            <Building2 className="w-3.5 h-3.5" />
            <span>{hospitalFailureState.alternativeSelected ? 'HOSPITAL REALLOCATED' : 'SIMULATE HOSPITAL UNAVAILABLE'}</span>
          </button>

          {/* Resolve Incident Button */}
          <button
            onClick={handleResolve}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 transition shadow-md shadow-emerald-950/50"
            title="Mark emergency resolved and archive in history"
          >
            <CheckCheck className="w-3.5 h-3.5" />
            <span>RESOLVE INCIDENT</span>
          </button>
        </div>
      </div>

      {/* DYNAMIC ALERT BANNER 1: TRAFFIC CONGESTION & REROUTE */}
      {trafficState.isCongested && (
        <div className="bg-gradient-to-r from-amber-950/90 via-red-950/90 to-amber-950/90 border border-amber-600/80 rounded-xl p-4 text-white shadow-xl animate-pulse">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start space-x-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
              <div>
                <div className="font-mono font-bold text-sm text-amber-300">
                  ⚠ TRAFFIC DETECTED ON PRIMARY ROUTE
                </div>
                <div className="text-xs text-gray-200 mt-0.5">
                  "Heavy congestion detected on current emergency route near NH-48 Expressway bottleneck."
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-2 text-xs font-mono bg-black/40 px-3 py-1.5 rounded-lg border border-amber-500/40 shrink-0">
              <RotateCw className="w-4 h-4 text-amber-400 animate-spin" />
              <span className="font-bold text-amber-300">AI OPTIMIZING ROUTE...</span>
            </div>
          </div>
        </div>
      )}

      {trafficState.isRerouted && !trafficState.isCongested && (
        <div className="bg-[#10241B] border border-emerald-500/70 rounded-xl p-4 text-white shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start space-x-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <div className="font-mono font-bold text-sm text-emerald-300 flex items-center space-x-2">
                  <span>ALTERNATIVE EMERGENCY ROUTE SELECTED</span>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.2 rounded">
                    ACTIVE
                  </span>
                </div>
                <div className="text-xs text-gray-300 mt-0.5">
                  AI automatically recalculated route via Green Expressway corridor, avoiding the NH-48 bottleneck.
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4 text-xs font-mono bg-black/40 px-3.5 py-2 rounded-lg border border-emerald-500/30">
              <div>
                <span className="text-gray-400 text-[10px] block">OLD ROUTE:</span>
                <span className="text-red-400 font-bold line-through">ETA 7 min</span>
              </div>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
              <div>
                <span className="text-gray-400 text-[10px] block">NEW ROUTE:</span>
                <span className="text-emerald-400 font-bold text-sm">ETA 4 min</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DYNAMIC ALERT BANNER 2: HOSPITAL UNAVAILABILITY & ALTERNATIVE SEARCH */}
      {hospitalFailureState.isTriggered && (
        <div className="bg-[#241318] border border-red-600/80 rounded-xl p-4 text-white shadow-xl space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start space-x-3">
              <Building2 className="w-5 h-5 text-red-400 mt-0.5 shrink-0" />
              <div>
                <div className="font-mono font-bold text-sm text-red-300">
                  H02 (METRO CARE): AVAILABLE &rarr; UNAVAILABLE
                </div>
                <div className="text-xs text-gray-300 mt-0.5">
                  "Emergency capacity at H02 is unavailable. Trauma suites experiencing full surge saturation."
                </div>
              </div>
            </div>

            {hospitalFailureState.isSearchingAlternative && (
              <div className="flex items-center space-x-2 text-xs font-mono bg-black/40 px-3 py-1.5 rounded-lg border border-red-500/40 shrink-0">
                <RotateCw className="w-4 h-4 text-red-400 animate-spin" />
                <span className="font-bold text-red-300">AI SEARCHING ALTERNATIVES...</span>
              </div>
            )}
          </div>

          {/* Alternative Hospital Recommendations */}
          {!hospitalFailureState.isSearchingAlternative && !hospitalFailureState.alternativeSelected && (
            <div className="pt-2 border-t border-red-900/60 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Option H01 */}
              <div className="p-3 rounded-lg bg-[#181C26] border border-[#2B374E] text-xs font-mono flex items-center justify-between">
                <div>
                  <div className="font-bold text-gray-200">H01 - City General</div>
                  <div className="text-gray-400 text-[11px]">ETA 9 min &bull; Emergency Available</div>
                </div>
                <span className="text-gray-400 text-[11px]">Sub-optimal ETA</span>
              </div>

              {/* Option H03 (AI Recommended) */}
              <div className="p-3 rounded-lg bg-[#122424] border border-cyan-500/80 text-xs font-mono flex items-center justify-between shadow-lg">
                <div>
                  <div className="font-bold text-cyan-300 flex items-center space-x-1.5">
                    <span>H03 - Central Trauma Center</span>
                    <span className="text-[9px] bg-cyan-900/80 text-cyan-300 px-1.5 py-0.2 rounded border border-cyan-600">
                      AI RECOMMENDATION
                    </span>
                  </div>
                  <div className="text-gray-300 text-[11px] mt-0.5">
                    ETA 7 min &bull; 6 ICU Beds Free &bull; Trauma Ready
                  </div>
                </div>

                <button
                  onClick={() => confirmAlternativeHospital('H03')}
                  className="px-3 py-1.5 rounded bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs transition uppercase tracking-wider"
                >
                  CONFIRM H03
                </button>
              </div>
            </div>
          )}

          {hospitalFailureState.alternativeSelected && (
            <div className="pt-2 border-t border-cyan-800/60 flex items-center justify-between text-xs font-mono text-cyan-300">
              <span>Alternative confirmed: Ambulances redirected to Central Trauma Center (H03).</span>
              <span className="text-emerald-400 font-bold flex items-center space-x-1">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>ROUTING UPDATED</span>
              </span>
            </div>
          )}
        </div>
      )}

      {/* Main Grid: Interactive Map + Live Response Telemetry Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Live Map Area (70%) */}
        <div className="lg:col-span-8 flex flex-col space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
            <span className="font-bold text-gray-200">
              TACTICAL GPS CORRIDOR &bull; LIVE VEHICLE VECTOR TRACKING
            </span>
            <span className="text-emerald-400 font-bold">
              SPEED: 72 KM/H &bull; GREEN WAVE ACTIVE
            </span>
          </div>

          <div className="h-[480px] sm:h-[520px] w-full rounded-xl overflow-hidden shadow-2xl border border-[#242E44]">
            <LiveMap height="100%" interactive={true} />
          </div>
        </div>

        {/* Live Response Panel & Timeline (30%) */}
        <div className="lg:col-span-4 flex flex-col space-y-4">
          {/* Response Units Telemetry Panel */}
          <div className="bg-[#121622] border border-[#242E44] rounded-xl p-4 space-y-3 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#202738] pb-2 font-mono text-xs">
              <span className="font-bold uppercase tracking-wider text-gray-200">
                ACTIVE CONVERGENCE PANEL
              </span>
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></span>
            </div>

            {/* Ambulance A12 Card */}
            <div className="p-3 rounded-lg bg-[#151C2C] border border-blue-500/40 text-xs font-mono space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-base">🚑</span>
                  <span className="font-bold text-sm text-blue-400">AMBULANCE A12</span>
                </div>
                <span className="bg-blue-950 text-blue-300 border border-blue-600 px-1.5 py-0.2 rounded font-bold text-[10px]">
                  EN ROUTE
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-gray-300 pt-1">
                <div>
                  <span className="text-gray-400 text-[10px] block">LIVE COUNTDOWN ETA:</span>
                  <span className="text-emerald-400 font-black text-sm">
                    {formatEta(liveEtaSeconds)}
                  </span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] block">REMAINING DISTANCE:</span>
                  <span className="text-gray-100 font-bold text-sm">
                    {trafficState.isRerouted ? '2.7 km' : '3.2 km'}
                  </span>
                </div>
              </div>
            </div>

            {/* Police P04 Card */}
            <div className="p-3 rounded-lg bg-[#151C2C] border border-indigo-500/40 text-xs font-mono space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-base">👮</span>
                  <span className="font-bold text-sm text-indigo-400">POLICE P04</span>
                </div>
                <span className="bg-indigo-950 text-indigo-300 border border-indigo-600 px-1.5 py-0.2 rounded font-bold text-[10px]">
                  EN ROUTE
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-gray-300 pt-1">
                <div>
                  <span className="text-gray-400 text-[10px] block">CORRIDOR ETA:</span>
                  <span className="text-indigo-300 font-bold text-sm">06:40</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] block">STATUS:</span>
                  <span className="text-gray-200 font-medium text-xs">Cordon Setup</span>
                </div>
              </div>
            </div>

            {/* Rescue R02 Card */}
            <div className="p-3 rounded-lg bg-[#151C2C] border border-orange-500/40 text-xs font-mono space-y-1.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-base">🚒</span>
                  <span className="font-bold text-sm text-orange-400">RESCUE R02</span>
                </div>
                <span className="bg-orange-950 text-orange-300 border border-orange-600 px-1.5 py-0.2 rounded font-bold text-[10px]">
                  EN ROUTE
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-gray-300 pt-1">
                <div>
                  <span className="text-gray-400 text-[10px] block">EXTRICATION ETA:</span>
                  <span className="text-orange-300 font-bold text-sm">08:15</span>
                </div>
                <div>
                  <span className="text-gray-400 text-[10px] block">EQUIPMENT:</span>
                  <span className="text-gray-200 font-medium text-xs">Hydraulic Cutters</span>
                </div>
              </div>
            </div>

            {/* Destination Hospital Card */}
            <div className={`p-3 rounded-lg border text-xs font-mono space-y-1.5 ${
              hospitalFailureState.alternativeSelected
                ? 'bg-[#102424] border-cyan-500/60'
                : 'bg-[#151C2C] border-emerald-500/40'
            }`}>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-base">🏥</span>
                  <span className={`font-bold text-sm ${hospitalFailureState.alternativeSelected ? 'text-cyan-300' : 'text-emerald-400'}`}>
                    {hospitalFailureState.alternativeSelected ? 'HOSPITAL H03' : 'HOSPITAL H02'}
                  </span>
                </div>
                <span className="bg-emerald-950 text-emerald-300 border border-emerald-600 px-1.5 py-0.2 rounded font-bold text-[10px]">
                  PREPARING
                </span>
              </div>
              <div className="text-gray-300 text-xs">
                {hospitalFailureState.alternativeSelected 
                  ? 'Central Trauma Center &bull; Trauma Bay 2 Active' 
                  : 'Metro Care Super Speciality &bull; Trauma Bay 1 Active'}
              </div>
            </div>
          </div>

          {/* Dynamic Incident Timeline */}
          <div className="bg-[#121622] border border-[#242E44] rounded-xl p-4 space-y-3 shadow-xl flex-1">
            <div className="flex items-center justify-between border-b border-[#202738] pb-2 font-mono text-xs">
              <span className="font-bold uppercase tracking-wider text-gray-200">
                COORDINATION TIMELINE
              </span>
              <Clock className="w-3.5 h-3.5 text-blue-400" />
            </div>

            <div className="space-y-3 pl-2 max-h-56 overflow-y-auto">
              {timelineSteps.map((step, idx) => (
                <div key={idx} className="flex items-start space-x-3 text-xs">
                  <div className="mt-0.5 shrink-0">
                    {step.status === 'done' ? (
                      <Check className="w-4 h-4 text-emerald-400 font-bold" />
                    ) : step.status === 'active' ? (
                      <div className="w-3.5 h-3.5 rounded-full border-2 border-blue-400 border-t-transparent animate-spin" />
                    ) : (
                      <div className="w-3.5 h-3.5 rounded-full border border-gray-600" />
                    )}
                  </div>
                  <div className="flex-1 flex items-center justify-between">
                    <span className={step.status === 'active' ? 'text-blue-300 font-bold' : step.status === 'done' ? 'text-gray-200' : 'text-gray-500'}>
                      {step.label}
                    </span>
                    <span className="text-[10px] font-mono text-gray-500">
                      {step.time}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
