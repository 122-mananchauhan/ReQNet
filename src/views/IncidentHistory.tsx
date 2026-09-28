import React, { useState } from 'react';
import { 
  History, 
  Search, 
  Filter, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  ShieldAlert, 
  X, 
  Calendar,
  Flame,
  ArrowRight
} from 'lucide-react';
import { useResQStore } from '../store/useResQStore';
import { Incident } from '../types';

export const IncidentHistory: React.FC = () => {
  const { incidents, resolvedIncidents, setSelectedIncidentId, setActiveScreen } = useResQStore();
  const [selectedIncidentForTimeline, setSelectedIncidentForTimeline] = useState<Incident | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'RESOLVED'>('ALL');

  // Combine active and resolved
  const allIncidents = [...incidents, ...resolvedIncidents];

  const filteredIncidents = allIncidents.filter((inc) => {
    if (statusFilter === 'ACTIVE' && inc.status === 'RESOLVED') return false;
    if (statusFilter === 'RESOLVED' && inc.status !== 'RESOLVED') return false;
    if (search && 
        !inc.id.toLowerCase().includes(search.toLowerCase()) && 
        !inc.type.toLowerCase().includes(search.toLowerCase()) && 
        !inc.location.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case 'CRITICAL':
        return 'bg-red-950 text-red-300 border-red-700';
      case 'HIGH':
        return 'bg-orange-950 text-orange-300 border-orange-700';
      case 'MEDIUM':
        return 'bg-amber-950 text-amber-300 border-amber-700';
      default:
        return 'bg-emerald-950 text-emerald-300 border-emerald-700';
    }
  };

  return (
    <div className="space-y-5 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#202738] pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <History className="w-5 h-5 text-blue-400" />
            <h1 className="text-xl sm:text-2xl font-mono font-black text-white uppercase tracking-wider">
              INCIDENT AUDIT LOG & HISTORY
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Forensic incident log, neural classification records, and dispatch timeline audit trails.
          </p>
        </div>

        <div className="text-xs font-mono text-gray-400 bg-[#121622] px-3 py-1.5 rounded-lg border border-[#222B3D]">
          Total Logged: <strong>{allIncidents.length}</strong> Incidents
        </div>
      </div>

      {/* Filter and Search */}
      <div className="bg-[#121622] border border-[#222B3D] p-3.5 rounded-xl flex flex-col md:flex-row items-center justify-between gap-3 shadow-md">
        <div className="flex items-center space-x-1 w-full md:w-auto bg-[#0E131E] p-1 rounded-lg border border-[#20293D]">
          {(['ALL', 'ACTIVE', 'RESOLVED'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setStatusFilter(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition ${
                statusFilter === tab
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab === 'ALL' ? 'ALL INCIDENTS' : tab}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search Incident ID, type or location..."
            className="w-full bg-[#0E131E] border border-[#232F46] rounded-lg pl-8 pr-3 py-1.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {/* Incidents Table */}
      <div className="bg-[#121622] border border-[#242E44] rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-[#151C2C] text-gray-400 font-mono text-[11px] uppercase border-b border-[#242E44]">
              <tr>
                <th className="py-3 px-4">INCIDENT ID</th>
                <th className="py-3 px-4">TYPE</th>
                <th className="py-3 px-4">SEVERITY</th>
                <th className="py-3 px-4">LOCATION</th>
                <th className="py-3 px-4">RESPONSE TIME</th>
                <th className="py-3 px-4">STATUS</th>
                <th className="py-3 px-4">LOGGED TIME</th>
                <th className="py-3 px-4 text-right">AUDIT TRAIL</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F283B] text-gray-300">
              {filteredIncidents.map((inc) => (
                <tr
                  key={inc.id}
                  onClick={() => setSelectedIncidentForTimeline(inc)}
                  className="hover:bg-[#161D2C] transition cursor-pointer group"
                >
                  <td className="py-3.5 px-4 font-mono font-bold text-red-400">
                    {inc.id}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-gray-100">
                    {inc.type}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getSeverityBadge(inc.severity)}`}>
                      {inc.severity}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-gray-300">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-gray-500 shrink-0" />
                      <span className="truncate max-w-[170px]">{inc.location}</span>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 font-mono">
                    <span className="text-emerald-400 font-bold">{inc.responseTimeMinutes || 5.2} min</span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${
                      inc.status === 'RESOLVED' 
                        ? 'bg-emerald-950 text-emerald-300 border-emerald-600' 
                        : 'bg-blue-950 text-blue-300 border-blue-600'
                    }`}>
                      {inc.status === 'RESOLVED' ? 'Resolved' : 'Active'}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-gray-400">
                    {inc.reportedAt}
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedIncidentForTimeline(inc);
                      }}
                      className="text-xs bg-[#1C2538] hover:bg-[#25324C] text-blue-300 px-2.5 py-1 rounded transition border border-[#2B3952]"
                    >
                      View Timeline &rarr;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Incident Timeline Drawer Modal */}
      {selectedIncidentForTimeline && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div 
            onClick={() => setSelectedIncidentForTimeline(null)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <div className="w-screen max-w-md bg-[#0F1420] border-l border-[#222C3E] text-white flex flex-col shadow-2xl">
              {/* Header */}
              <div className="px-5 py-4 border-b border-[#222C3E] flex items-center justify-between bg-[#121826]">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-base text-red-400">
                      {selectedIncidentForTimeline.id}
                    </span>
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getSeverityBadge(selectedIncidentForTimeline.severity)}`}>
                      {selectedIncidentForTimeline.severity}
                    </span>
                  </div>
                  <div className="text-xs text-gray-300 font-semibold mt-0.5">
                    {selectedIncidentForTimeline.type} &bull; {selectedIncidentForTimeline.location}
                  </div>
                </div>

                <button
                  onClick={() => setSelectedIncidentForTimeline(null)}
                  className="text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Body */}
              <div className="flex-1 overflow-y-auto p-5 space-y-5">
                <div className="p-3 bg-[#151C2C] rounded-lg border border-[#232F46] text-xs text-gray-300">
                  <span className="text-gray-400 block font-mono text-[11px] mb-1">Incident Report:</span>
                  <p className="leading-relaxed">{selectedIncidentForTimeline.description}</p>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300 flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-blue-400" />
                    <span>Forensic Dispatch Timeline</span>
                  </div>

                  <div className="space-y-3 border-l-2 border-[#242E44] pl-4 ml-2">
                    {selectedIncidentForTimeline.timeline.map((step) => (
                      <div key={step.id} className="relative">
                        <div className="absolute -left-[23px] top-1 w-3 h-3 rounded-full bg-blue-500 border-2 border-[#0F1420]" />
                        <div className="font-mono text-[11px] text-gray-400">{step.time}</div>
                        <div className="text-xs font-medium text-gray-200 mt-0.5">{step.text}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-[#222C3E] bg-[#121826] flex items-center justify-between">
                {selectedIncidentForTimeline.status !== 'RESOLVED' ? (
                  <button
                    onClick={() => {
                      setSelectedIncidentId(selectedIncidentForTimeline.id);
                      setActiveScreen('live-response');
                      setSelectedIncidentForTimeline(null);
                    }}
                    className="text-xs bg-blue-600 hover:bg-blue-500 text-white px-3 py-1.5 rounded transition"
                  >
                    Open in Live Response &rarr;
                  </button>
                ) : (
                  <span className="text-xs text-emerald-400 font-mono">Case Archived &bull; Resolved</span>
                )}

                <button
                  onClick={() => setSelectedIncidentForTimeline(null)}
                  className="text-xs bg-gray-800 hover:bg-gray-700 text-gray-300 px-3 py-1.5 rounded transition"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
