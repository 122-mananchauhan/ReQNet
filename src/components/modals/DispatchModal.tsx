import React from 'react';
import { 
  X, 
  Send, 
  ShieldAlert, 
  Truck, 
  Building2, 
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { useResQStore } from '../../store/useResQStore';

export const DispatchModal: React.FC = () => {
  const { 
    isDispatchModalOpen, 
    setIsDispatchModalOpen, 
    responsePlan, 
    dispatchEmergencyResponse 
  } = useResQStore();

  if (!isDispatchModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={() => setIsDispatchModalOpen(false)}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      <div className="relative w-full max-w-lg bg-[#0F1420] border border-[#2B3A54] rounded-xl shadow-2xl overflow-hidden z-10 text-white">
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#222C3E] bg-[#141A28] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-red-950/80 border border-red-700/80 text-red-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold tracking-wide">DISPATCH EMERGENCY RESPONSE?</h2>
              <p className="text-xs text-gray-400">Confirm resource assignment and begin live route escort</p>
            </div>
          </div>

          <button
            onClick={() => setIsDispatchModalOpen(false)}
            className="text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="p-3 bg-red-950/30 border border-red-800/40 rounded-lg text-xs text-red-200 flex items-start space-x-2">
            <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
            <span>
              Authorizing priority emergency dispatch to <strong>NH-48</strong>. Green corridor sirens and hospital trauma bay will be locked.
            </span>
          </div>

          {/* Resource Confirmation Cards */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between p-3 rounded-lg bg-[#151C2C] border border-[#232F46]">
              <div className="flex items-center space-x-3">
                <span className="text-base">🚑</span>
                <div>
                  <span className="text-xs text-gray-400 block font-mono">Ambulance Unit</span>
                  <span className="text-sm font-bold text-blue-400 font-mono">{responsePlan.selectedAmbulance}</span>
                </div>
              </div>
              <span className="text-[11px] font-mono text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                ALS Mobile ICU
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#151C2C] border border-[#232F46]">
              <div className="flex items-center space-x-3">
                <span className="text-base">👮</span>
                <div>
                  <span className="text-xs text-gray-400 block font-mono">Police Escort</span>
                  <span className="text-sm font-bold text-indigo-400 font-mono">{responsePlan.selectedPolice}</span>
                </div>
              </div>
              <span className="text-[11px] font-mono text-indigo-300 bg-indigo-950/80 px-2 py-0.5 rounded border border-indigo-800">
                Highway Interceptor
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#151C2C] border border-[#232F46]">
              <div className="flex items-center space-x-3">
                <span className="text-base">🚒</span>
                <div>
                  <span className="text-xs text-gray-400 block font-mono">Rescue Extrication</span>
                  <span className="text-sm font-bold text-orange-400 font-mono">{responsePlan.selectedRescue}</span>
                </div>
              </div>
              <span className="text-[11px] font-mono text-orange-300 bg-orange-950/80 px-2 py-0.5 rounded border border-orange-800">
                Heavy Hydraulic Cutters
              </span>
            </div>

            <div className="flex items-center justify-between p-3 rounded-lg bg-[#151C2C] border border-[#232F46]">
              <div className="flex items-center space-x-3">
                <span className="text-base">🏥</span>
                <div>
                  <span className="text-xs text-gray-400 block font-mono">Destination Hospital</span>
                  <span className="text-sm font-bold text-emerald-400 font-mono">
                    {responsePlan.selectedHospital} - Metro Care
                  </span>
                </div>
              </div>
              <span className="text-[11px] font-mono text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                Trauma Bay 1 (Preparing)
              </span>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="px-6 py-4 bg-[#121826] border-t border-[#222C3E] flex items-center justify-end space-x-3">
          <button
            onClick={() => setIsDispatchModalOpen(false)}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-gray-300 hover:text-white bg-[#1A2234] hover:bg-[#222D44] border border-[#28364F] transition"
          >
            CANCEL
          </button>

          <button
            onClick={dispatchEmergencyResponse}
            className="flex items-center space-x-2 px-5 py-2 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 shadow-lg shadow-red-900/40 border border-red-500/50 transition"
          >
            <Send className="w-3.5 h-3.5" />
            <span>DISPATCH RESPONSE</span>
          </button>
        </div>
      </div>
    </div>
  );
};
