import React from 'react';
import { 
  X, 
  Truck, 
  BatteryCharging, 
  MapPin, 
  Clock, 
  Users, 
  Wrench, 
  ShieldCheck, 
  Radio,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useResQStore } from '../../store/useResQStore';
import { UnitStatus } from '../../types';

export const UnitDetailDrawer: React.FC = () => {
  const { 
    units, 
    selectedUnitId, 
    isUnitDrawerOpen, 
    setIsUnitDrawerOpen, 
    updateUnitStatus,
    setActiveScreen
  } = useResQStore();

  if (!isUnitDrawerOpen || !selectedUnitId) return null;

  const unit = units.find((u) => u.id === selectedUnitId);
  if (!unit) return null;

  const statusOptions: UnitStatus[] = ['AVAILABLE', 'EN_ROUTE', 'BUSY', 'OFFLINE'];

  const getStatusColor = (status: UnitStatus) => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-emerald-950 text-emerald-300 border-emerald-600';
      case 'EN_ROUTE':
        return 'bg-blue-950 text-blue-300 border-blue-600';
      case 'BUSY':
        return 'bg-amber-950 text-amber-300 border-amber-600';
      case 'OFFLINE':
        return 'bg-gray-800 text-gray-400 border-gray-600';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setIsUnitDrawerOpen(false)}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0F1420] border-l border-[#222C3E] text-white flex flex-col shadow-2xl">
          {/* Header */}
          <div className="px-5 py-4 border-b border-[#222C3E] flex items-center justify-between bg-[#121826]">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-lg bg-blue-950 border border-blue-800/80 flex items-center justify-center text-blue-400">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-bold text-base text-blue-400">{unit.id}</span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getStatusColor(unit.status)}`}>
                    {unit.status.replace('_', ' ')}
                  </span>
                </div>
                <div className="text-xs text-gray-300 font-medium truncate max-w-[200px]">
                  {unit.callsign}
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsUnitDrawerOpen(false)}
              className="text-gray-400 hover:text-white p-1 rounded-md hover:bg-[#1A2234] transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {/* Status Change Controls */}
            <div className="bg-[#141A28] p-3.5 rounded-lg border border-[#242E44]">
              <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider block mb-2 font-mono">
                Manual Status Override
              </label>
              <div className="grid grid-cols-2 gap-2">
                {statusOptions.map((st) => (
                  <button
                    key={st}
                    onClick={() => updateUnitStatus(unit.id, st)}
                    className={`py-1.5 px-3 rounded-md text-xs font-medium transition border ${
                      unit.status === st
                        ? 'bg-blue-600 text-white border-blue-400 shadow-md font-semibold'
                        : 'bg-[#1C2436] text-gray-300 hover:bg-[#253046] border-[#2A3750]'
                    }`}
                  >
                    {st.replace('_', ' ')}
                  </button>
                ))}
              </div>
            </div>

            {/* Telemetry Stats */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#141A28] p-3 rounded-lg border border-[#242E44]">
                <div className="text-[11px] text-gray-400 flex items-center space-x-1.5 mb-1">
                  <BatteryCharging className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Battery / Fuel</span>
                </div>
                <div className="text-lg font-mono font-bold text-white flex items-center space-x-2">
                  <span>{unit.batteryFuel}%</span>
                  <div className="flex-1 bg-gray-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full rounded-full" 
                      style={{ width: `${unit.batteryFuel}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[#141A28] p-3 rounded-lg border border-[#242E44]">
                <div className="text-[11px] text-gray-400 flex items-center space-x-1.5 mb-1">
                  <Clock className="w-3.5 h-3.5 text-blue-400" />
                  <span>Response ETA</span>
                </div>
                <div className="text-lg font-mono font-bold text-blue-300">
                  {unit.etaMinutes ? `${unit.etaMinutes} min` : 'Standby'}
                </div>
              </div>
            </div>

            {/* Location & Active Assignment */}
            <div className="bg-[#141A28] p-3.5 rounded-lg border border-[#242E44] space-y-2.5">
              <div className="flex items-start space-x-2 text-xs">
                <MapPin className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
                <div>
                  <span className="text-gray-400 block text-[11px]">Current Sector:</span>
                  <span className="text-gray-200 font-medium">{unit.locationName}</span>
                  <span className="block font-mono text-[10px] text-gray-500 mt-0.5">
                    LAT: {unit.coordinates[0].toFixed(4)} | LNG: {unit.coordinates[1].toFixed(4)}
                  </span>
                </div>
              </div>

              {unit.currentIncidentId && (
                <div className="pt-2 border-t border-[#242E44] flex items-center justify-between">
                  <div>
                    <span className="text-gray-400 text-[11px] block">Assigned Incident:</span>
                    <span className="font-mono text-sm text-red-400 font-bold">{unit.currentIncidentId}</span>
                  </div>
                  <button
                    onClick={() => {
                      setIsUnitDrawerOpen(false);
                      setActiveScreen('live-response');
                    }}
                    className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-2.5 py-1 rounded transition"
                  >
                    Track On Map &rarr;
                  </button>
                </div>
              )}
            </div>

            {/* Crew Roster */}
            <div className="bg-[#141A28] p-3.5 rounded-lg border border-[#242E44]">
              <div className="flex items-center space-x-2 text-xs font-semibold text-gray-300 mb-2">
                <Users className="w-3.5 h-3.5 text-blue-400" />
                <span>On-Duty Crew Roster</span>
              </div>
              <ul className="space-y-1.5">
                {unit.crew.map((member, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-center space-x-2 bg-[#1B2334] px-2.5 py-1.5 rounded">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
                    <span>{member}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Equipment Checklist */}
            <div className="bg-[#141A28] p-3.5 rounded-lg border border-[#242E44]">
              <div className="flex items-center space-x-2 text-xs font-semibold text-gray-300 mb-2">
                <Wrench className="w-3.5 h-3.5 text-amber-400" />
                <span>Equipped Payload & Tools</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {unit.equipment.map((eq, i) => (
                  <span key={i} className="text-[11px] bg-[#1E273A] text-gray-300 px-2 py-1 rounded border border-[#2B3852]">
                    &bull; {eq}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-[#222C3E] bg-[#121826] flex items-center justify-between">
            <span className="text-xs text-gray-400 font-mono">ENCRYPTION: AES-256</span>
            <button
              onClick={() => {
                setIsUnitDrawerOpen(false);
                setActiveScreen('command-center');
              }}
              className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-200 px-3 py-1.5 rounded transition"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
