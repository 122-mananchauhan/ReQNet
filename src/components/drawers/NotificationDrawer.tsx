import React from 'react';
import { 
  X, 
  Bell, 
  CheckCheck, 
  AlertTriangle, 
  Info, 
  CheckCircle, 
  Flame,
  Clock
} from 'lucide-react';
import { useResQStore } from '../../store/useResQStore';

export const NotificationDrawer: React.FC = () => {
  const { 
    notifications, 
    isNotificationDrawerOpen, 
    setIsNotificationDrawerOpen, 
    markAllNotificationsRead,
    setSelectedIncidentId,
    setActiveScreen
  } = useResQStore();

  if (!isNotificationDrawerOpen) return null;

  const getIcon = (type: string) => {
    switch (type) {
      case 'CRITICAL':
        return <Flame className="w-4 h-4 text-red-400" />;
      case 'WARNING':
        return <AlertTriangle className="w-4 h-4 text-amber-400" />;
      case 'SUCCESS':
        return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      default:
        return <Info className="w-4 h-4 text-blue-400" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case 'CRITICAL':
        return 'border-l-red-500';
      case 'WARNING':
        return 'border-l-amber-500';
      case 'SUCCESS':
        return 'border-l-emerald-500';
      default:
        return 'border-l-blue-500';
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={() => setIsNotificationDrawerOpen(false)}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0F1420] border-l border-[#222C3E] text-white flex flex-col shadow-2xl">
          {/* Drawer Header */}
          <div className="px-5 py-4 border-b border-[#222C3E] flex items-center justify-between bg-[#121826]">
            <div className="flex items-center space-x-2.5">
              <div className="p-1.5 rounded-lg bg-blue-950/80 border border-blue-800/60 text-blue-400">
                <Bell className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold tracking-wide">Live Dispatch Notifications</h2>
                <p className="text-[11px] text-gray-400">Real-time incident & coordination events</p>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={markAllNotificationsRead}
                className="text-xs text-blue-400 hover:text-blue-300 flex items-center space-x-1 p-1 hover:bg-[#1A2234] rounded transition"
                title="Mark all as read"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Mark Read</span>
              </button>

              <button
                onClick={() => setIsNotificationDrawerOpen(false)}
                className="text-gray-400 hover:text-white p-1 rounded-md hover:bg-[#1A2234] transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Notifications List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {notifications.length === 0 ? (
              <div className="text-center py-12 text-gray-500 text-xs">
                No active notifications logged.
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-3 rounded-lg bg-[#141A27] border border-[#242E42] border-l-4 ${getBorderColor(notif.type)} transition hover:bg-[#182030] ${!notif.read ? 'ring-1 ring-blue-500/30' : 'opacity-85'}`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center space-x-2">
                      {getIcon(notif.type)}
                      <span className="text-xs font-semibold text-gray-100">{notif.title}</span>
                    </div>
                    <span className="text-[10px] font-mono text-gray-400 flex items-center space-x-1 shrink-0">
                      <Clock className="w-3 h-3" />
                      <span>{notif.timestamp}</span>
                    </span>
                  </div>

                  <p className="text-xs text-gray-300 pl-6 leading-relaxed">
                    {notif.message}
                  </p>

                  {notif.incidentId && (
                    <div className="mt-2 pl-6 flex items-center justify-between">
                      <span className="text-[10px] font-mono bg-[#1E273A] text-blue-300 px-1.5 py-0.5 rounded border border-[#2A3750]">
                        {notif.incidentId}
                      </span>
                      <button
                        onClick={() => {
                          setSelectedIncidentId(notif.incidentId!);
                          setActiveScreen('live-response');
                          setIsNotificationDrawerOpen(false);
                        }}
                        className="text-[11px] text-blue-400 hover:text-blue-300 font-medium transition"
                      >
                        Track Live &rarr;
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          <div className="p-3 border-t border-[#222C3E] bg-[#121826] text-center text-[11px] text-gray-400">
            Realtime WebSocket feed connected &bull; 0 dropped packets
          </div>
        </div>
      </div>
    </div>
  );
};
