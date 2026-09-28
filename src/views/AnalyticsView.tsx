import React from 'react';
import { 
  BarChart3, 
  Clock, 
  TrendingDown, 
  TrendingUp, 
  Activity, 
  Truck, 
  Building2, 
  Flame,
  Info
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';

const INCIDENTS_BY_TYPE = [
  { type: 'Road Accidents', count: 18, color: '#EF4444' },
  { type: 'Fire & Hazmat', count: 8, color: '#F97316' },
  { type: 'Medical / Cardiac', count: 24, color: '#3B82F6' },
  { type: 'Structural Collapse', count: 4, color: '#EAB308' },
  { type: 'Industrial Gas', count: 5, color: '#8B5CF6' },
];

const RESPONSE_TIME_TREND = [
  { hour: '06:00', avgMinutes: 6.8, benchmark: 8.0 },
  { hour: '08:00', avgMinutes: 6.2, benchmark: 8.0 },
  { hour: '10:00', avgMinutes: 5.4, benchmark: 8.0 },
  { hour: '12:00', avgMinutes: 5.8, benchmark: 8.0 },
  { hour: '14:00', avgMinutes: 5.1, benchmark: 8.0 },
  { hour: '16:00', avgMinutes: 5.5, benchmark: 8.0 },
  { hour: '18:00', avgMinutes: 5.9, benchmark: 8.0 },
  { hour: '20:00', avgMinutes: 5.2, benchmark: 8.0 },
];

const RESOURCE_UTILIZATION = [
  { division: 'ALS Ambulances', utilization: 72 },
  { division: 'Police Escorts', utilization: 64 },
  { division: 'Heavy Rescue', utilization: 58 },
  { division: 'Trauma Bays', utilization: 78 },
];

const HOSPITAL_AVAILABILITY = [
  { name: 'City General (H01)', availableIcu: 2, occupiedIcu: 18 },
  { name: 'Metro Care (H02)', availableIcu: 4, occupiedIcu: 14 },
  { name: 'Central Trauma (H03)', availableIcu: 6, occupiedIcu: 18 },
  { name: 'St. Jude (H04)', availableIcu: 1, occupiedIcu: 11 },
  { name: 'Apex Hub (H05)', availableIcu: 5, occupiedIcu: 11 },
];

export const AnalyticsView: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#202738] pb-4">
        <div>
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-blue-400" />
            <h1 className="text-xl sm:text-2xl font-mono font-black text-white uppercase tracking-wider">
              OPERATIONAL ANALYTICS & TELEMETRY
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Regional response efficiency benchmarks, convergent routing savings, and resource saturation metrics.
          </p>
        </div>

        <div className="bg-[#121622] text-gray-300 px-3 py-1.5 rounded-lg border border-[#222B3D] text-xs font-mono flex items-center space-x-2">
          <Info className="w-3.5 h-3.5 text-blue-400" />
          <span>SIMULATED DATA (24H WINDOW)</span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Average Response Time */}
        <div className="bg-[#121622] border border-[#222B3D] p-4 rounded-xl shadow-lg">
          <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>Average Response Time</span>
            <Clock className="w-4 h-4 text-blue-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-mono font-black text-white">
            5.8 <span className="text-sm font-normal text-gray-400">min</span>
          </div>
          <div className="text-[11px] text-emerald-400 font-mono mt-1 flex items-center space-x-1">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>-2.2 min vs traditional dispatch</span>
          </div>
        </div>

        {/* Incidents Today */}
        <div className="bg-[#121622] border border-[#222B3D] p-4 rounded-xl shadow-lg">
          <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>Incidents Today</span>
            <Flame className="w-4 h-4 text-red-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-mono font-black text-white">
            12
          </div>
          <div className="text-[11px] text-gray-400 font-mono mt-1">
            100% triage automated
          </div>
        </div>

        {/* Active Responses */}
        <div className="bg-[#121622] border border-[#222B3D] p-4 rounded-xl shadow-lg">
          <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>Active Responses</span>
            <Activity className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-mono font-black text-emerald-400">
            07
          </div>
          <div className="text-[11px] text-emerald-400/80 font-mono mt-1">
            Live GPS green wave active
          </div>
        </div>

        {/* Resource Utilization */}
        <div className="bg-[#121622] border border-[#222B3D] p-4 rounded-xl shadow-lg">
          <div className="text-[11px] font-mono text-gray-400 uppercase tracking-wider flex items-center justify-between">
            <span>Resource Utilization</span>
            <Truck className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2 text-2xl sm:text-3xl font-mono font-black text-white">
            68%
          </div>
          <div className="text-[11px] text-blue-400 font-mono mt-1">
            Optimal balance threshold
          </div>
        </div>
      </div>

      {/* Visual Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Chart 1: Response Time Trend vs Benchmark */}
        <div className="bg-[#121622] border border-[#222B3D] p-5 rounded-xl shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#202738] pb-3">
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                RESPONSE TIME TELEMETRY (HOURLY)
              </h2>
              <p className="text-[11px] text-gray-400">Comparing ResQNet dynamic AI vs 8.0 min manual benchmark</p>
            </div>
            <div className="flex items-center space-x-3 text-[10px] font-mono">
              <span className="flex items-center space-x-1 text-blue-400">
                <span className="w-2.5 h-1 bg-blue-500 rounded"></span>
                <span>ResQNet</span>
              </span>
              <span className="flex items-center space-x-1 text-gray-500">
                <span className="w-2.5 h-1 bg-gray-600 rounded"></span>
                <span>Benchmark</span>
              </span>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={RESPONSE_TIME_TREND} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="resqGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F283B" vertical={false} />
                <XAxis dataKey="hour" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} domain={[4, 10]} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#141A28', borderColor: '#242E44', borderRadius: '8px', fontSize: '12px' }}
                  labelStyle={{ color: '#94A3B8' }}
                />
                <Area type="monotone" dataKey="avgMinutes" name="ResQNet (min)" stroke="#3B82F6" strokeWidth={2} fillOpacity={1} fill="url(#resqGrad)" />
                <Area type="monotone" dataKey="benchmark" name="Benchmark (min)" stroke="#64748B" strokeWidth={1.5} strokeDasharray="4 4" fill="none" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Incidents by Type */}
        <div className="bg-[#121622] border border-[#222B3D] p-5 rounded-xl shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#202738] pb-3">
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                INCIDENTS BY EMERGENCY TYPE
              </h2>
              <p className="text-[11px] text-gray-400">Classification distribution across metropolitan sectors</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INCIDENTS_BY_TYPE} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F283B" vertical={false} />
                <XAxis dataKey="type" stroke="#64748B" fontSize={10} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#141A28', borderColor: '#242E44', borderRadius: '8px', fontSize: '12px' }}
                  labelStyle={{ color: '#94A3B8' }}
                />
                <Bar dataKey="count" name="Incidents" radius={[4, 4, 0, 0]}>
                  {INCIDENTS_BY_TYPE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: Resource Utilization by Division */}
        <div className="bg-[#121622] border border-[#222B3D] p-5 rounded-xl shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#202738] pb-3">
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                RESOURCE UTILIZATION BY DIVISION
              </h2>
              <p className="text-[11px] text-gray-400">Current deployment loading across active divisions</p>
            </div>
          </div>

          <div className="space-y-3.5 pt-2">
            {RESOURCE_UTILIZATION.map((item, i) => (
              <div key={i} className="space-y-1 font-mono text-xs">
                <div className="flex justify-between text-gray-300">
                  <span>{item.division}</span>
                  <span className="font-bold text-white">{item.utilization}%</span>
                </div>
                <div className="w-full bg-[#182133] h-2.5 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      item.utilization > 75 ? 'bg-red-500' : item.utilization > 65 ? 'bg-amber-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${item.utilization}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chart 4: Hospital Bed Saturation & Availability */}
        <div className="bg-[#121622] border border-[#222B3D] p-5 rounded-xl shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-[#202738] pb-3">
            <div>
              <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-gray-200">
                REGIONAL ICU BED SATURATION
              </h2>
              <p className="text-[11px] text-gray-400">Available vs occupied trauma & ICU bays</p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={HOSPITAL_AVAILABILITY} layout="vertical" margin={{ top: 10, right: 20, left: 40, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1F283B" horizontal={false} />
                <XAxis type="number" stroke="#64748B" fontSize={11} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="#64748B" fontSize={10} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#141A28', borderColor: '#242E44', borderRadius: '8px', fontSize: '12px' }}
                />
                <Bar dataKey="availableIcu" name="Available Beds" stackId="a" fill="#10B981" radius={[0, 0, 0, 0]} />
                <Bar dataKey="occupiedIcu" name="Occupied Beds" stackId="a" fill="#334155" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
