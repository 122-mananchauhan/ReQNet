import React, { useState } from 'react';
import { 
  Flame, 
  MapPin, 
  Clock, 
  Users, 
  ShieldAlert, 
  ArrowRight, 
  Radio, 
  AlertTriangle,
  Plus
} from 'lucide-react';
import { useResQStore } from '../store/useResQStore';
import { IncidentSeverity } from '../types';

export const ActiveIncidents: React.FC = () => {
  const { incidents, setSelectedIncidentId, setActiveScreen } = useResQStore();
  const [severityFilter, setSeverityFilter] = useState<'ALL' | IncidentSeverity>('ALL');

  const filtered = incidents.filter((inc) => {
    if (severityFilter !== 'ALL' && inc.severity !== severityFilter) return false;
    return true;
  });

  return (
    <div className="space-y-5 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#202738] pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Flame className="w-5 h-5 text-red-500" />
            <h1 className="text-xl sm:text-2xl font-mono font-black text-white uppercase tracking-wider">
              ACTIVE INCIDENTS
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Real-time emergency operations triage. Select an active incident to track converging response units.
          </p>
        </div>

        <button
          onClick={() => setActiveScreen('report-emergency')}
          className="flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-950/40 transition"
        >
          <Plus className="w-4 h-4" />
          <span>REPORT NEW INCIDENT</span>
        </button>
      </div>

      {/* Severity Filter Tabs */}
      <div className="flex items-center space-x-1 bg-[#121622] p-1.5 rounded-xl border border-[#222B3D] w-fit">
        {(['ALL', 'CRITICAL', 'HIGH', 'MEDIUM'] as const).map((sev) => (
          <button
            key={sev}
            onClick={() => setSeverityFilter(sev)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition ${
              severityFilter === sev
                ? 'bg-blue-600 text-white shadow-sm'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {sev}
          </button>
        ))}
      </div>

      {/* Incidents Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((incident) => (
          <div
            key={incident.id}
            className="bg-[#121622] border border-[#242E44] rounded-xl p-5 shadow-xl flex flex-col justify-between space-y-4 hover:border-[#2E3C57] transition"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-2">
                <span className="font-mono font-bold text-sm text-red-400 bg-red-950/80 px-2 py-0.5 rounded border border-red-800">
                  {incident.id}
                </span>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                  incident.severity === 'CRITICAL'
                    ? 'bg-red-950 text-red-300 border-red-700'
                    : incident.severity === 'HIGH'
                      ? 'bg-orange-950 text-orange-300 border-orange-700'
                      : 'bg-amber-950 text-amber-300 border-amber-700'
                }`}>
                  {incident.severity}
                </span>
              </div>

              <h3 className="font-bold text-base text-gray-100 mb-1">{incident.type}</h3>

              <div className="text-xs text-gray-300 flex items-center space-x-1.5 mb-2">
                <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                <span>{incident.location}</span>
              </div>

              <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed mb-3">
                {incident.description}
              </p>

              <div className="bg-[#151C2C] p-3 rounded-lg border border-[#232F46] space-y-1.5 text-xs font-mono">
                <div className="flex justify-between">
                  <span className="text-gray-400">Casualties:</span>
                  <span className="text-amber-400 font-bold">{incident.affectedCount} persons</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Primary Hazard:</span>
                  <span className="text-gray-200">{incident.hazards[0] || 'Under assessment'}</span>
                </div>
                <div className="flex justify-between border-t border-[#20293D] pt-1">
                  <span className="text-gray-400">Response Status:</span>
                  <span className="text-blue-400 font-semibold">{incident.status}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setSelectedIncidentId(incident.id);
                setActiveScreen('live-response');
              }}
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-md shadow-blue-950/40 transition uppercase tracking-wider"
            >
              <Radio className="w-3.5 h-3.5" />
              <span>TRACK LIVE RESPONSE</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
