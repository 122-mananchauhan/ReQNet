import React, { useState } from 'react';
import { 
  Truck, 
  Search, 
  Filter, 
  Clock, 
  MapPin, 
  BatteryCharging, 
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { useResQStore } from '../store/useResQStore';
import { UnitType, UnitStatus } from '../types';

export const ResponseUnits: React.FC = () => {
  const { units, setSelectedUnitId, updateUnitStatus } = useResQStore();
  const [selectedTab, setSelectedTab] = useState<'ALL' | UnitType>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | UnitStatus>('ALL');
  const [search, setSearch] = useState('');

  const filteredUnits = units.filter((unit) => {
    if (selectedTab !== 'ALL' && unit.type !== selectedTab) return false;
    if (statusFilter !== 'ALL' && unit.status !== statusFilter) return false;
    if (search && !unit.id.toLowerCase().includes(search.toLowerCase()) && 
        !unit.callsign.toLowerCase().includes(search.toLowerCase()) &&
        !unit.locationName.toLowerCase().includes(search.toLowerCase())) {
      return false;
    }
    return true;
  });

  const getStatusBadge = (status: UnitStatus) => {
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
    <div className="space-y-5 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#202738] pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Truck className="w-5 h-5 text-blue-400" />
            <h1 className="text-xl sm:text-2xl font-mono font-black text-white uppercase tracking-wider">
              RESPONSE FLEET & UNITS
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Real-time multi-agency fleet tracking: Ambulances, Police escorts, and Heavy Rescue squads.
          </p>
        </div>

        <div className="text-xs font-mono text-gray-400 bg-[#121622] px-3 py-1.5 rounded-lg border border-[#222B3D] flex items-center space-x-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>Fleet Ready: <strong>{units.filter((u) => u.status === 'AVAILABLE').length}</strong> / {units.length}</span>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="bg-[#121622] border border-[#222B3D] p-3.5 rounded-xl flex flex-col md:flex-row items-center justify-between gap-3 shadow-md">
        {/* Unit Type Tabs */}
        <div className="flex items-center space-x-1 w-full md:w-auto bg-[#0E131E] p-1 rounded-lg border border-[#20293D]">
          {(['ALL', 'AMBULANCE', 'POLICE', 'RESCUE'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition ${
                selectedTab === tab
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab === 'ALL' ? 'ALL UNITS' : `${tab}S`}
            </button>
          ))}
        </div>

        {/* Search input & Status dropdown */}
        <div className="flex items-center space-x-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-56">
            <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Unit ID / Sector..."
              className="w-full bg-[#0E131E] border border-[#232F46] rounded-lg pl-8 pr-3 py-1.5 text-xs text-gray-200 placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as any)}
            className="bg-[#0E131E] border border-[#232F46] rounded-lg px-2.5 py-1.5 text-xs text-gray-300 focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="AVAILABLE">Available</option>
            <option value="EN_ROUTE">En Route</option>
            <option value="BUSY">Busy</option>
            <option value="OFFLINE">Offline</option>
          </select>
        </div>
      </div>

      {/* Response Units Table */}
      <div className="bg-[#121622] border border-[#242E44] rounded-xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-[#151C2C] text-gray-400 font-mono text-[11px] uppercase border-b border-[#242E44]">
              <tr>
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">TYPE</th>
                <th className="py-3 px-4">STATUS</th>
                <th className="py-3 px-4">LOCATION</th>
                <th className="py-3 px-4">ACTIVE INCIDENT</th>
                <th className="py-3 px-4">ETA</th>
                <th className="py-3 px-4">BATTERY</th>
                <th className="py-3 px-4 text-right">ACTION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1F283B] text-gray-300">
              {filteredUnits.map((unit) => (
                <tr 
                  key={unit.id}
                  className="hover:bg-[#161D2C] transition cursor-pointer group"
                  onClick={() => setSelectedUnitId(unit.id)}
                >
                  <td className="py-3 px-4 font-mono font-bold text-blue-400">
                    {unit.id}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-semibold text-gray-100 flex items-center space-x-1.5">
                      <span>{unit.type === 'AMBULANCE' ? '🚑' : unit.type === 'POLICE' ? '👮' : '🚒'}</span>
                      <span>{unit.type}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border ${getStatusBadge(unit.status)}`}>
                      {unit.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-gray-300">
                    <div className="flex items-center space-x-1">
                      <MapPin className="w-3 h-3 text-gray-500 shrink-0" />
                      <span className="truncate max-w-[160px]">{unit.locationName}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 font-mono">
                    {unit.currentIncidentId ? (
                      <span className="text-red-400 font-bold bg-red-950/60 px-1.5 py-0.5 rounded border border-red-800">
                        {unit.currentIncidentId}
                      </span>
                    ) : (
                      <span className="text-gray-500">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-mono">
                    {unit.etaMinutes ? (
                      <span className="text-emerald-400 font-bold">{unit.etaMinutes} min</span>
                    ) : (
                      <span className="text-gray-500">—</span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-mono">
                    <span className={unit.batteryFuel < 70 ? 'text-amber-400' : 'text-emerald-400'}>
                      {unit.batteryFuel}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedUnitId(unit.id);
                      }}
                      className="text-xs bg-[#1C2538] hover:bg-[#25324C] text-blue-300 px-2.5 py-1 rounded transition border border-[#2B3952]"
                    >
                      Inspect &rarr;
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
