import React from 'react';
import { 
  Search, 
  Bell, 
  Play, 
  Radio, 
  User, 
  Menu, 
  ShieldCheck, 
  Flame,
  CheckCircle2,
  SlidersHorizontal
} from 'lucide-react';
import { useResQStore } from '../../store/useResQStore';

interface TopBarProps {
  onOpenMobileMenu: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onOpenMobileMenu }) => {
  const { 
    notifications, 
    setIsNotificationDrawerOpen, 
    setIsSearchModalOpen,
    isDemoActive,
    startDemo,
    activeScreen,
    setActiveScreen
  } = useResQStore();

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#0E121B]/95 backdrop-blur-md border-b border-[#202738] flex items-center justify-between px-4 lg:px-6">
      {/* Left side: Mobile menu & Quick Search */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden text-gray-400 hover:text-white p-2 rounded-lg bg-[#141A26] border border-[#242E42]"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Input trigger */}
        <button
          onClick={() => setIsSearchModalOpen(true)}
          className="flex items-center space-x-2 bg-[#131724] hover:bg-[#181E2E] text-gray-400 hover:text-gray-200 border border-[#222B3D] px-3.5 py-1.5 rounded-lg text-xs transition duration-150 w-48 sm:w-64 md:w-80 group text-left"
        >
          <Search className="w-3.5 h-3.5 text-gray-400 group-hover:text-blue-400 transition" />
          <span className="flex-1 truncate">Search INC-2048, A12, Metro Care...</span>
          <kbd className="hidden sm:inline-block bg-[#1B2232] text-gray-400 font-mono text-[10px] px-1.5 py-0.5 rounded border border-[#2A354C]">
            Ctrl K
          </kbd>
        </button>

        {/* Tagline snippet */}
        <div className="hidden xl:flex items-center text-xs text-gray-400 font-sans pl-2 border-l border-[#242E42]">
          <span className="italic">"From emergency report to coordinated response."</span>
        </div>
      </div>

      {/* Right side controls */}
      <div className="flex items-center space-x-2 sm:space-x-3">
        {/* System Status Badge */}
        <div className="hidden md:flex items-center space-x-2 bg-[#121824] px-3 py-1.5 rounded-lg border border-[#222C3E] text-xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-gray-300 font-medium">SYSTEM:</span>
          <span className="text-emerald-400 font-mono font-semibold">ONLINE</span>
        </div>

        {/* Demo Mode Button */}
        <button
          onClick={startDemo}
          className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition border shadow-sm ${
            isDemoActive 
              ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 ring-1 ring-amber-500/30' 
              : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border-blue-400/40 shadow-blue-900/30'
          }`}
          title="Launch Guided Hackathon Demo Mode"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{isDemoActive ? 'DEMO ACTIVE' : 'DEMO MODE'}</span>
        </button>

        {/* Notifications Button */}
        <button
          onClick={() => setIsNotificationDrawerOpen(true)}
          className="relative p-2 rounded-lg bg-[#141A26] hover:bg-[#1A2233] text-gray-300 hover:text-white border border-[#242E42] transition"
          aria-label="Open notifications"
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-[#0E121B] animate-pulse">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Profile */}
        <div className="flex items-center space-x-2 pl-1 sm:pl-2 border-l border-[#242E42]">
          <div className="w-8 h-8 rounded-lg bg-[#182133] border border-[#293752] flex items-center justify-center text-blue-400 font-semibold text-xs">
            EOC
          </div>
          <div className="hidden sm:block text-left text-xs">
            <div className="font-semibold text-gray-200 leading-tight">Chief Controller</div>
            <div className="text-[10px] text-gray-400 font-mono">Central Command</div>
          </div>
        </div>
      </div>
    </header>
  );
};
