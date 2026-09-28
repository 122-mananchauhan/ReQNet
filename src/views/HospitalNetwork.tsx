import React, { useState } from 'react';
import { 
  Building2, 
  Activity, 
  Bed, 
  Phone, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  ShieldAlert,
  Info
} from 'lucide-react';
import { useResQStore } from '../store/useResQStore';
import { HospitalEmergencyStatus } from '../types';

export const HospitalNetwork: React.FC = () => {
  const { hospitals, updateHospitalStatus } = useResQStore();
  const [filter, setFilter] = useState<'ALL' | HospitalEmergencyStatus>('ALL');

  const filteredHospitals = hospitals.filter((h) => {
    if (filter !== 'ALL' && h.emergencyStatus !== filter) return false;
    return true;
  });

  const getStatusBadge = (status: HospitalEmergencyStatus) => {
    switch (status) {
      case 'AVAILABLE':
        return 'bg-emerald-950 text-emerald-300 border-emerald-600';
      case 'HIGH_LOAD':
        return 'bg-amber-950 text-amber-300 border-amber-600';
      case 'UNAVAILABLE':
        return 'bg-red-950 text-red-300 border-red-600';
    }
  };

  return (
    <div className="space-y-5 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#202738] pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <Building2 className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xl sm:text-2xl font-mono font-black text-white uppercase tracking-wider">
              REGIONAL HOSPITAL NETWORK
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Real-time trauma center telemetry, ICU capacity, and emergency intake coordination.
          </p>
        </div>

        {/* Prominent Simulated Data Banner */}
        <div className="bg-[#151C2C] text-gray-300 px-3 py-1.5 rounded-lg border border-[#2B3952] text-xs font-mono flex items-center space-x-2">
          <Info className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          <span>SIMULATED FACILITY DATA</span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-[#121622] border border-[#222B3D] p-3 rounded-xl flex items-center justify-between shadow-md">
        <div className="flex items-center space-x-1 bg-[#0E131E] p-1 rounded-lg border border-[#20293D]">
          {(['ALL', 'AVAILABLE', 'HIGH_LOAD', 'UNAVAILABLE'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold tracking-wide transition ${
                filter === tab
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.replace('_', ' ')}
            </button>
          ))}
        </div>

        <div className="text-xs font-mono text-gray-400 hidden sm:block">
          Click status toggle to simulate regional divert
        </div>
      </div>

      {/* Hospital Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredHospitals.map((hospital) => (
          <div
            key={hospital.id}
            className="bg-[#121622] border border-[#242E44] rounded-xl p-5 shadow-xl flex flex-col justify-between space-y-4 hover:border-[#2C3B56] transition"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center space-x-2">
                  <span className="font-mono font-bold text-sm text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800">
                    {hospital.id}
                  </span>
                  <h3 className="font-bold text-base text-gray-100">{hospital.name}</h3>
                </div>
                <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded border shrink-0 ${getStatusBadge(hospital.emergencyStatus)}`}>
                  {hospital.emergencyStatus.replace('_', ' ')}
                </span>
              </div>

              {/* Divert Reason if applicable */}
              {hospital.divertReason && (
                <div className="p-2 mb-3 rounded bg-red-950/30 border border-red-800/40 text-[11px] text-red-300 font-mono">
                  &bull; {hospital.divertReason}
                </div>
              )}

              {/* Capacity Stats */}
              <div className="grid grid-cols-2 gap-2 text-xs font-mono pt-1">
                <div className="bg-[#161D2B] p-2.5 rounded-lg border border-[#222E42]">
                  <span className="text-gray-400 text-[10px] block">ICU BEDS AVAILABLE:</span>
                  <span className="text-base font-bold text-blue-400">
                    {hospital.icuBedsAvailable} <span className="text-xs text-gray-500 font-normal">/ {hospital.totalIcuBeds}</span>
                  </span>
                </div>

                <div className="bg-[#161D2B] p-2.5 rounded-lg border border-[#222E42]">
                  <span className="text-gray-400 text-[10px] block">TRAUMA CENTER:</span>
                  <span className={`text-sm font-bold ${hospital.traumaCenterAvailable ? 'text-emerald-400' : 'text-red-400'}`}>
                    {hospital.traumaCenterAvailable ? 'Available' : 'Full / Divert'}
                  </span>
                </div>
              </div>

              {/* Extra facilities */}
              <div className="mt-3 text-xs text-gray-400 space-y-1">
                <div className="flex justify-between font-mono">
                  <span>Burn Unit:</span>
                  <span className={hospital.burnUnitAvailable ? 'text-emerald-400' : 'text-gray-500'}>
                    {hospital.burnUnitAvailable ? 'Operational' : 'None'}
                  </span>
                </div>
                <div className="flex justify-between font-mono">
                  <span>Surgical Theaters:</span>
                  <span className="text-gray-200">{hospital.surgicalTheaters} Operating</span>
                </div>
                <div className="flex justify-between font-mono border-t border-[#1F283B] pt-1">
                  <span>ETA from NH-48 Corridor:</span>
                  <span className="text-emerald-300 font-bold">{hospital.etaMinutes} min ({hospital.distanceKm} km)</span>
                </div>
              </div>
            </div>

            {/* Interactive Manual Status Override */}
            <div className="pt-3 border-t border-[#20293D] space-y-1.5">
              <label className="text-[10px] font-mono uppercase text-gray-400 block font-semibold">
                Simulate Facility Status Override:
              </label>
              <div className="grid grid-cols-3 gap-1 text-[11px] font-mono">
                {(['AVAILABLE', 'HIGH_LOAD', 'UNAVAILABLE'] as HospitalEmergencyStatus[]).map((status) => (
                  <button
                    key={status}
                    onClick={() => updateHospitalStatus(hospital.id, status)}
                    className={`py-1 rounded text-center transition border ${
                      hospital.emergencyStatus === status
                        ? 'bg-blue-600 text-white border-blue-400 font-bold'
                        : 'bg-[#151C2A] text-gray-400 hover:text-white border-[#242E44]'
                    }`}
                  >
                    {status === 'AVAILABLE' ? 'Avail' : status === 'HIGH_LOAD' ? 'High' : 'Unavail'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
