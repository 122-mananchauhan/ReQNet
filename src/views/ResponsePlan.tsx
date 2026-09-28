import React from 'react';
import { 
  Sparkles, 
  Check, 
  Send, 
  Clock, 
  Navigation, 
  Building2, 
  Truck, 
  ShieldAlert, 
  AlertCircle,
  CheckCircle2,
  Users
} from 'lucide-react';
import { useResQStore } from '../store/useResQStore';

export const ResponsePlan: React.FC = () => {
  const { 
    responsePlan, 
    setResponsePlanSelection, 
    setIsDispatchModalOpen,
    hospitals 
  } = useResQStore();

  const ambulanceCandidates = [
    { id: 'A12', name: 'Ambulance A12', status: 'Available', distance: '3.8 km', eta: '5 min', isAiRecommended: true },
    { id: 'A08', name: 'Ambulance A08', status: 'Available', distance: '5.2 km', eta: '8 min', isAiRecommended: false },
    { id: 'A15', name: 'Ambulance A15', status: 'Busy', distance: '2.9 km', eta: '—', isAiRecommended: false },
  ];

  const policeCandidates = [
    { id: 'P04', name: 'Patrol P04', status: 'Available', eta: '7 min', role: 'Highway Interceptor', isAiRecommended: true },
  ];

  const rescueCandidates = [
    { id: 'R02', name: 'Squad R02', status: 'Available', eta: '9 min', role: 'Heavy Extrication', isAiRecommended: true },
  ];

  const hospitalCandidates = [
    { id: 'H01', name: 'City General', status: 'Available', trauma: 'Available', eta: '9 min', isAiRecommended: false },
    { id: 'H02', name: 'Metro Care', status: 'Available', trauma: 'Available', eta: '6 min', isAiRecommended: true },
    { id: 'H03', name: 'Central Trauma Center', status: 'Available', trauma: 'Available', eta: '8 min', isAiRecommended: false },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#202738] pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-blue-400" />
            <h1 className="text-xl sm:text-2xl font-mono font-black text-white uppercase tracking-wider">
              AI RESPONSE PLAN
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Dynamic optimization for incident <strong>INC-2048 (NH-48)</strong>. Selecting fastest converging fleet units and trauma facilities.
          </p>
        </div>

        <button
          onClick={() => setIsDispatchModalOpen(true)}
          className="flex items-center space-x-2 px-6 py-2.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 border border-red-500/50 shadow-lg shadow-red-950/50 transition uppercase tracking-wider"
        >
          <Send className="w-4 h-4" />
          <span>DISPATCH RESPONSE</span>
        </button>
      </div>

      {/* Grid: Fleet Sections */}
      <div className="space-y-6">
        {/* 1. AMBULANCE SECTION */}
        <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-[#202738] pb-2">
            <div className="flex items-center space-x-2">
              <span className="text-base">🚑</span>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                AMBULANCE SELECTION
              </h2>
            </div>
            <span className="text-[11px] font-mono text-blue-400">
              Assigned: <strong>{responsePlan.selectedAmbulance}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {ambulanceCandidates.map((amb) => {
              const isSelected = responsePlan.selectedAmbulance === amb.id;
              const isBusy = amb.status === 'Busy';
              return (
                <div
                  key={amb.id}
                  onClick={() => !isBusy && setResponsePlanSelection('selectedAmbulance', amb.id)}
                  className={`p-3.5 rounded-lg border transition cursor-pointer relative ${
                    isSelected
                      ? 'bg-[#182238] border-blue-500/80 shadow-md ring-1 ring-blue-500/50'
                      : isBusy
                        ? 'bg-[#0E121B] border-[#1C2433] opacity-60 cursor-not-allowed'
                        : 'bg-[#141A28] border-[#242E44] hover:bg-[#1A2234]'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <span className="font-mono font-bold text-sm text-gray-100">{amb.name}</span>
                    <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded font-bold ${
                      isBusy ? 'bg-amber-950 text-amber-300' : 'bg-emerald-950 text-emerald-300'
                    }`}>
                      {amb.status}
                    </span>
                  </div>

                  <div className="text-xs text-gray-400 font-mono space-y-0.5 mt-2">
                    <div className="flex justify-between">
                      <span>Distance:</span>
                      <span className="text-gray-200 font-semibold">{amb.distance}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>ETA:</span>
                      <span className="text-emerald-400 font-bold">{amb.eta}</span>
                    </div>
                  </div>

                  {amb.isAiRecommended && (
                    <div className="mt-3 pt-2 border-t border-blue-500/30">
                      <div className="flex items-center space-x-1 text-[11px] font-mono font-bold text-blue-300">
                        <Sparkles className="w-3 h-3 text-blue-400" />
                        <span>AI RECOMMENDATION</span>
                      </div>
                      <div className="text-[10px] text-gray-400 mt-0.5">
                        Factors: Availability &bull; Distance &bull; Estimated arrival time
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. POLICE & RESCUE ROW */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* POLICE */}
          <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#202738] pb-2">
              <div className="flex items-center space-x-2">
                <span className="text-base">👮</span>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                  POLICE ESCORT
                </h2>
              </div>
              <span className="text-[11px] font-mono text-indigo-400 font-bold">
                Selected: {responsePlan.selectedPolice}
              </span>
            </div>

            {policeCandidates.map((pol) => (
              <div
                key={pol.id}
                className="p-3.5 rounded-lg bg-[#182238] border border-indigo-500/60 shadow-md ring-1 ring-indigo-500/40"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono font-bold text-sm text-gray-100">{pol.name}</span>
                  <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 px-1.5 py-0.2 rounded font-bold">
                    {pol.status}
                  </span>
                </div>
                <div className="text-xs text-gray-300 mt-1">
                  Role: <span className="font-medium text-white">{pol.role}</span>
                </div>
                <div className="mt-2 text-xs font-mono text-gray-400 flex justify-between">
                  <span>Corridor ETA:</span>
                  <span className="text-emerald-400 font-bold">{pol.eta}</span>
                </div>
                <div className="mt-2 pt-2 border-t border-[#232F46] text-[10px] text-gray-400 font-mono">
                  AI: Clears green wave emergency corridor on NH-48.
                </div>
              </div>
            ))}
          </div>

          {/* RESCUE */}
          <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-[#202738] pb-2">
              <div className="flex items-center space-x-2">
                <span className="text-base">🚒</span>
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                  RESCUE / EXTRICATION
                </h2>
              </div>
              <span className="text-[11px] font-mono text-orange-400 font-bold">
                Selected: {responsePlan.selectedRescue}
              </span>
            </div>

            {rescueCandidates.map((res) => (
              <div
                key={res.id}
                className="p-3.5 rounded-lg bg-[#182238] border border-orange-500/60 shadow-md ring-1 ring-orange-500/40"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono font-bold text-sm text-gray-100">{res.name}</span>
                  <span className="text-[10px] font-mono bg-emerald-950 text-emerald-300 px-1.5 py-0.2 rounded font-bold">
                    {res.status}
                  </span>
                </div>
                <div className="text-xs text-gray-300 mt-1">
                  Role: <span className="font-medium text-white">{res.role}</span>
                </div>
                <div className="mt-2 text-xs font-mono text-gray-400 flex justify-between">
                  <span>Extrication ETA:</span>
                  <span className="text-orange-400 font-bold">{res.eta}</span>
                </div>
                <div className="mt-2 pt-2 border-t border-[#232F46] text-[10px] text-gray-400 font-mono">
                  AI: Required for hydraulic cutters due to trapped passengers.
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. HOSPITAL SELECTION */}
        <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-5 shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-[#202738] pb-2">
            <div className="flex items-center space-x-2">
              <span className="text-base">🏥</span>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                DESTINATION HOSPITAL CAPACITY & ROUTING
              </h2>
            </div>
            <span className="text-[11px] font-mono text-emerald-400">
              Assigned: <strong>{responsePlan.selectedHospital}</strong>
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {hospitalCandidates.map((hosp) => {
              const isSelected = responsePlan.selectedHospital === hosp.id;
              return (
                <div
                  key={hosp.id}
                  onClick={() => setResponsePlanSelection('selectedHospital', hosp.id)}
                  className={`p-3.5 rounded-lg border transition cursor-pointer relative ${
                    isSelected
                      ? 'bg-[#182238] border-emerald-500/80 shadow-md ring-1 ring-emerald-500/50'
                      : 'bg-[#141A28] border-[#242E44] hover:bg-[#1A2234]'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <span className="font-mono text-xs text-emerald-400 font-bold mr-1">{hosp.id}</span>
                      <span className="font-semibold text-sm text-gray-100">{hosp.name}</span>
                    </div>
                  </div>

                  <div className="text-xs text-gray-300 font-mono space-y-1 mt-2">
                    <div className="flex justify-between">
                      <span className="text-gray-400">Emergency:</span>
                      <span className="text-emerald-400 font-semibold">{hosp.status}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-400">Trauma Center:</span>
                      <span className="text-emerald-400 font-semibold">{hosp.trauma}</span>
                    </div>
                    <div className="flex justify-between border-t border-[#232F46] pt-1">
                      <span className="text-gray-400">ETA from Scene:</span>
                      <span className="text-white font-bold">{hosp.eta}</span>
                    </div>
                  </div>

                  {hosp.isAiRecommended && (
                    <div className="mt-3 pt-2 border-t border-emerald-500/40">
                      <div className="flex items-center space-x-1 text-[11px] font-mono font-bold text-emerald-300">
                        <Sparkles className="w-3 h-3 text-emerald-400" />
                        <span>AI RECOMMENDATION: {hosp.id}</span>
                      </div>
                      <div className="text-[10px] text-gray-400 mt-0.5">
                        Reason: Suitable emergency capacity &bull; Required facilities &bull; Estimated travel time
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Dispatch Action Bar */}
      <div className="bg-[#121622] border border-[#2B3952] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl">
        <div className="text-xs text-gray-400 font-mono">
          Ready to dispatch coordinated response: <strong className="text-white">A12, P04, R02</strong> to <strong className="text-white">H02 (Metro Care)</strong>.
        </div>

        <button
          onClick={() => setIsDispatchModalOpen(true)}
          className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-3 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 shadow-xl shadow-red-950/60 border border-red-500/50 transition uppercase tracking-wider"
        >
          <Send className="w-4 h-4" />
          <span>DISPATCH RESPONSE</span>
        </button>
      </div>
    </div>
  );
};
