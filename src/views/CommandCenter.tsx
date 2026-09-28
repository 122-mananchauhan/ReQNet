import React from 'react';
import { 
  Flame, 
  AlertCircle, 
  Truck, 
  Building2, 
  Clock, 
  ShieldAlert, 
  Radio, 
  ChevronRight, 
  Activity,
  ArrowUpRight,
  TrendingDown,
  Info
} from 'lucide-react';
import { useResQStore } from '../store/useResQStore';
import { LiveMap } from '../components/map/LiveMap';

export const CommandCenter: React.FC = () => {
  const { 
    incidents, 
    units, 
    hospitals, 
    activityLog, 
    setSelectedIncidentId, 
    setActiveScreen 
  } = useResQStore();

  const criticalCount = incidents.filter((i) => i.severity === 'CRITICAL').length;
  const availableAmbulances = units.filter((u) => u.type === 'AMBULANCE' && u.status === 'AVAILABLE').length;
  const availableUnits = units.filter((u) => u.status === 'AVAILABLE').length;
  const availableHospitals = hospitals.filter((h) => h.emergencyStatus === 'AVAILABLE').length;

  return (
    <div className="space-y-5 pb-8">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#202738] pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl sm:text-2xl font-black tracking-wider text-white font-mono uppercase">
              COMMAND CENTER
            </h1>
            <span className="text-[10px] font-mono font-bold bg-blue-600/20 text-blue-400 border border-blue-500/40 px-2 py-0.5 rounded">
              SECTOR 1 EOC
            </span>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Monitor emergencies and coordinate response in real time.
          </p>
        </div>

        {/* Action Button: Quick Report */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveScreen('report-emergency')}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-red-600 to-rose-700 hover:from-red-500 hover:to-rose-600 border border-red-500/50 shadow-lg shadow-red-950/50 transition"
          >
            <ShieldAlert className="w-4 h-4" />
            <span>REPORT EMERGENCY</span>
          </button>
        </div>
      </div>

      {/* KPI Statistics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Active Incidents */}
        <div className="bg-[#121622] border border-[#222B3D] p-3.5 rounded-xl shadow-sm hover:border-[#2C384E] transition">
          <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>ACTIVE INCIDENTS</span>
            <Flame className="w-3.5 h-3.5 text-amber-400" />
          </div>
          <div className="mt-2 text-2xl font-mono font-black text-white">
            0{incidents.length}
          </div>
          <div className="text-[10px] text-amber-400 font-mono mt-0.5">
            Active dispatch
          </div>
        </div>

        {/* Critical Incidents */}
        <div className="bg-[#121622] border border-red-900/40 p-3.5 rounded-xl shadow-sm bg-gradient-to-b from-red-950/20 to-transparent">
          <div className="text-[11px] font-mono text-red-300 uppercase tracking-wider flex items-center justify-between">
            <span>CRITICAL INCIDENTS</span>
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
          </div>
          <div className="mt-2 text-2xl font-mono font-black text-red-400">
            0{criticalCount}
          </div>
          <div className="text-[10px] text-red-300 font-mono mt-0.5">
            High priority
          </div>
        </div>

        {/* Available Ambulances */}
        <div className="bg-[#121622] border border-[#222B3D] p-3.5 rounded-xl shadow-sm hover:border-[#2C384E] transition">
          <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>AVAILABLE AMBULANCES</span>
            <span className="text-xs">🚑</span>
          </div>
          <div className="mt-2 text-2xl font-mono font-black text-white">
            0{availableAmbulances}
          </div>
          <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
            Fleet ready
          </div>
        </div>

        {/* Available Response Units */}
        <div className="bg-[#121622] border border-[#222B3D] p-3.5 rounded-xl shadow-sm hover:border-[#2C384E] transition">
          <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>AVAILABLE UNITS</span>
            <Truck className="w-3.5 h-3.5 text-blue-400" />
          </div>
          <div className="mt-2 text-2xl font-mono font-black text-white">
            {availableUnits < 10 ? `0${availableUnits}` : availableUnits}
          </div>
          <div className="text-[10px] text-blue-400 font-mono mt-0.5">
            Police & Rescue
          </div>
        </div>

        {/* Available Hospitals */}
        <div className="bg-[#121622] border border-[#222B3D] p-3.5 rounded-xl shadow-sm hover:border-[#2C384E] transition">
          <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>AVAILABLE HOSPITALS</span>
            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl font-mono font-black text-white">
            0{availableHospitals}
          </div>
          <div className="text-[10px] text-emerald-400 font-mono mt-0.5">
            Trauma centers online
          </div>
        </div>

        {/* Average Response Time */}
        <div className="bg-[#121622] border border-[#222B3D] p-3.5 rounded-xl shadow-sm hover:border-[#2C384E] transition">
          <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>AVG RESPONSE TIME</span>
            <Clock className="w-3.5 h-3.5 text-cyan-400" />
          </div>
          <div className="mt-2 text-2xl font-mono font-black text-cyan-300">
            05:48
          </div>
          <div className="text-[10px] text-emerald-400 font-mono mt-0.5 flex items-center space-x-1">
            <TrendingDown className="w-3 h-3" />
            <span>-12% vs benchmark</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Central Live Map (70%) + Side Columns (30%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Central Live Map Container */}
        <div className="lg:col-span-8 flex flex-col space-y-2">
          <div className="flex items-center justify-between text-xs text-gray-400 font-mono">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-gray-200 uppercase">LIVE MAP TELEMETRY</span>
              <span className="text-gray-500">&bull;</span>
              <span className="text-emerald-400">Click markers for details & direct tracking</span>
            </div>
            <div className="flex items-center space-x-3 text-[11px]">
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span>Incident</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                <span>Ambulance</span>
              </span>
              <span className="flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                <span>Hospital</span>
              </span>
            </div>
          </div>

          <div className="h-[460px] sm:h-[500px] w-full rounded-xl overflow-hidden shadow-2xl">
            <LiveMap height="100%" interactive={true} />
          </div>
        </div>

        {/* Side Column: Active Incidents & Live Activity Feed */}
        <div className="lg:col-span-4 flex flex-col space-y-4">
          {/* Active Incidents Panel */}
          <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-4 flex flex-col">
            <div className="flex items-center justify-between mb-3 border-b border-[#202738] pb-2">
              <div className="flex items-center space-x-2">
                <Flame className="w-4 h-4 text-red-400" />
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                  ACTIVE INCIDENTS ({incidents.length})
                </h2>
              </div>
              <button 
                onClick={() => setActiveScreen('active-incidents')}
                className="text-[11px] text-blue-400 hover:text-blue-300 font-medium flex items-center space-x-0.5"
              >
                <span>View All</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            </div>

            <div className="space-y-2.5">
              {incidents.map((incident) => (
                <div
                  key={incident.id}
                  onClick={() => {
                    setSelectedIncidentId(incident.id);
                    setActiveScreen('live-response');
                  }}
                  className="p-3 rounded-lg bg-[#151B29] hover:bg-[#1A2234] border border-[#232F46] cursor-pointer transition group"
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <span className="font-mono text-xs font-bold text-red-400">{incident.id}</span>
                    <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded ${
                      incident.severity === 'CRITICAL' 
                        ? 'bg-red-950 text-red-300 border border-red-700' 
                        : incident.severity === 'HIGH'
                          ? 'bg-orange-950 text-orange-300 border border-orange-700'
                          : 'bg-amber-950 text-amber-300 border border-amber-700'
                    }`}>
                      {incident.severity}
                    </span>
                  </div>

                  <div className="font-semibold text-xs text-gray-200 group-hover:text-blue-300 transition">
                    {incident.type}
                  </div>

                  <div className="text-[11px] text-gray-400 truncate mt-0.5">
                    {incident.location}
                  </div>

                  <div className="mt-2 pt-2 border-t border-[#232E42] flex items-center justify-between text-[11px] font-mono">
                    <span className="text-amber-400">{incident.affectedCount} injured</span>
                    <span className="text-blue-400 font-semibold group-hover:underline flex items-center space-x-1">
                      <span>{incident.status === 'EN_ROUTE' ? 'RESPONDING' : 'ACTIVE'}</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Live Activity Feed */}
          <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-4 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-3 border-b border-[#202738] pb-2">
              <div className="flex items-center space-x-2">
                <Activity className="w-4 h-4 text-emerald-400" />
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                  LIVE ACTIVITY LOG
                </h2>
              </div>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            </div>

            <div className="space-y-2 overflow-y-auto max-h-56 pr-1 font-mono text-xs">
              {activityLog.slice(0, 7).map((item) => (
                <div key={item.id} className="flex items-start space-x-2.5 p-1.5 rounded hover:bg-[#161D2B] transition">
                  <span className="text-gray-500 text-[10px] shrink-0 pt-0.5">{item.time}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0 mt-1.5"></span>
                  <span className="text-gray-300 text-[11px] leading-tight flex-1">
                    {item.message}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Safety & Simulation Notice */}
      <div className="bg-[#111624] border border-[#222C3E] rounded-xl p-3 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-2">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-blue-400 shrink-0" />
          <span>
            <strong>Simulated Data Active:</strong> ResQNet is a hackathon prototype using simulated emergency data. It is not connected to real emergency services and does not provide medical diagnosis.
          </span>
        </div>
        <span className="font-mono text-[10px] text-gray-500 shrink-0">
          NODE: DEL-EOC-01 &bull; PROTOCOL: V4.2
        </span>
      </div>
    </div>
  );
};
