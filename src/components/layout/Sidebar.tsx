import React from 'react';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Radio, 
  Truck, 
  Building2, 
  Activity, 
  History, 
  BarChart3, 
  Settings, 
  ShieldAlert, 
  Wifi, 
  ChevronRight,
  Flame,
  X
} from 'lucide-react';
import { useResQStore } from '../../store/useResQStore';
import { ActiveScreen } from '../../types';

interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, onCloseMobile }) => {
  const { activeScreen, setActiveScreen, incidents } = useResQStore();

  const navItems: { id: ActiveScreen; label: string; icon: React.ComponentType<{ className?: string }>; badge?: number }[] = [
    { id: 'command-center', label: 'Command Center', icon: LayoutDashboard },
    { id: 'report-emergency', label: 'Report Emergency', icon: PlusCircle },
    { id: 'active-incidents', label: 'Active Incidents', icon: Flame, badge: incidents.length },
    { id: 'response-units', label: 'Response Units', icon: Truck },
    { id: 'hospitals', label: 'Hospitals', icon: Building2 },
    { id: 'live-response', label: 'Live Response', icon: Radio },
    { id: 'history', label: 'History', icon: History },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const handleNavClick = (screen: ActiveScreen) => {
    setActiveScreen(screen);
    onCloseMobile();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {mobileOpen && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside className={`
        fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#0E121B] border-r border-[#202738] flex flex-col justify-between transition-transform duration-300 ease-in-out
        lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Brand & Header */}
        <div>
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#202738]">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleNavClick('command-center')}>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-red-600 to-rose-700 flex items-center justify-center shadow-lg shadow-red-900/30 border border-red-500/40">
                <ShieldAlert className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="font-extrabold text-base tracking-wider text-white font-mono flex items-center space-x-1.5">
                  <span>RESQNET</span>
                  <span className="text-[9px] bg-red-600/30 text-red-400 border border-red-500/30 px-1 py-0.2 rounded font-sans font-bold">OPS</span>
                </div>
                <div className="text-[10px] text-gray-400 font-sans tracking-tight">AI Coordination Platform</div>
              </div>
            </div>

            <button 
              onClick={onCloseMobile}
              className="lg:hidden text-gray-400 hover:text-white p-1 rounded-md"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <div className="px-3 py-4 space-y-1">
            <div className="px-3 pb-2 text-[10px] font-mono tracking-widest uppercase text-gray-500 font-semibold">
              Mission Control
            </div>

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`
                    w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-all group
                    ${isActive 
                      ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30 shadow-sm' 
                      : 'text-gray-300 hover:text-white hover:bg-[#161C2A] border border-transparent'}
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 transition-colors ${isActive ? 'text-blue-400' : 'text-gray-400 group-hover:text-gray-200'}`} />
                    <span>{item.label}</span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    {item.badge !== undefined && (
                      <span className={`text-[10px] font-mono font-bold px-1.5 py-0.2 rounded-full ${isActive ? 'bg-blue-500 text-white' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                        {item.badge}
                      </span>
                    )}
                    {isActive && <ChevronRight className="w-3.5 h-3.5 text-blue-400" />}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Footer info & Settings */}
        <div className="p-3 border-t border-[#202738] space-y-2 bg-[#0B0E16]">
          {/* System Status Pill */}
          <div className="bg-[#121724] border border-[#232C3E] rounded-lg p-2.5">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-gray-400 font-medium flex items-center space-x-1.5">
                <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                <span>EOC AI Core</span>
              </span>
              <span className="text-[10px] font-mono text-emerald-400 font-bold bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800">
                ACTIVE
              </span>
            </div>
            <div className="text-[10px] text-gray-500 flex justify-between font-mono">
              <span>Telemetry: 12ms</span>
              <span>Sync: Realtime</span>
            </div>
          </div>

          <button
            onClick={() => handleNavClick('settings')}
            className={`
              w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm transition font-medium
              ${activeScreen === 'settings' 
                ? 'bg-blue-600/15 text-blue-400 border border-blue-500/30' 
                : 'text-gray-400 hover:text-white hover:bg-[#161C2A]'}
            `}
          >
            <Settings className="w-4 h-4 text-gray-400" />
            <span>Settings</span>
          </button>
        </div>
      </aside>
    </>
  );
};
