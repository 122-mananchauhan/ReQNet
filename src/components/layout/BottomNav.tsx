import React from 'react';
import { 
  LayoutDashboard, 
  PlusCircle, 
  Radio, 
  Truck, 
  Building2 
} from 'lucide-react';
import { useResQStore } from '../../store/useResQStore';
import { ActiveScreen } from '../../types';

export const BottomNav: React.FC = () => {
  const { activeScreen, setActiveScreen } = useResQStore();

  const items: { id: ActiveScreen; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'command-center', label: 'Command', icon: LayoutDashboard },
    { id: 'live-response', label: 'Live Track', icon: Radio },
    { id: 'report-emergency', label: 'Report', icon: PlusCircle },
    { id: 'response-units', label: 'Fleet', icon: Truck },
    { id: 'hospitals', label: 'Hospitals', icon: Building2 },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0E121B]/95 backdrop-blur-md border-t border-[#202738] lg:hidden flex items-center justify-around px-2 py-2 safe-area-bottom">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activeScreen === item.id;
        const isReport = item.id === 'report-emergency';
        return (
          <button
            key={item.id}
            onClick={() => setActiveScreen(item.id)}
            className={`flex flex-col items-center justify-center p-1.5 rounded-lg transition relative ${
              isActive 
                ? 'text-blue-400 font-bold' 
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            {isReport ? (
              <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center -mt-3 shadow-lg shadow-red-900/50 border border-white/20">
                <Icon className="w-4 h-4" />
              </div>
            ) : (
              <Icon className="w-4 h-4" />
            )}
            <span className="text-[10px] mt-1 font-mono tracking-tight">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
