import React, { useState } from 'react';
import { useResQStore } from './store/useResQStore';
import { Sidebar } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { DemoBar } from './components/layout/DemoBar';
import { BottomNav } from './components/layout/BottomNav';
import { NotificationDrawer } from './components/drawers/NotificationDrawer';
import { UnitDetailDrawer } from './components/drawers/UnitDetailDrawer';
import { SearchModal } from './components/modals/SearchModal';
import { DispatchModal } from './components/modals/DispatchModal';

// Views
import { CommandCenter } from './views/CommandCenter';
import { ReportEmergency } from './views/ReportEmergency';
import { AiAnalysis } from './views/AiAnalysis';
import { ResponsePlan } from './views/ResponsePlan';
import { LiveResponse } from './views/LiveResponse';
import { ActiveIncidents } from './views/ActiveIncidents';
import { ResponseUnits } from './views/ResponseUnits';
import { HospitalNetwork } from './views/HospitalNetwork';
import { IncidentHistory } from './views/IncidentHistory';
import { AnalyticsView } from './views/AnalyticsView';
import { SettingsView } from './views/SettingsView';

export function App() {
  const { activeScreen } = useResQStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderActiveScreen = () => {
    switch (activeScreen) {
      case 'command-center':
        return <CommandCenter />;
      case 'report-emergency':
        return <ReportEmergency />;
      case 'ai-analysis':
        return <AiAnalysis />;
      case 'response-plan':
        return <ResponsePlan />;
      case 'live-response':
        return <LiveResponse />;
      case 'active-incidents':
        return <ActiveIncidents />;
      case 'response-units':
        return <ResponseUnits />;
      case 'hospitals':
        return <HospitalNetwork />;
      case 'history':
        return <IncidentHistory />;
      case 'analytics':
        return <AnalyticsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <CommandCenter />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0D12] text-white flex flex-col font-sans selection:bg-blue-600/30 selection:text-blue-200">
      {/* Persistent Left Sidebar */}
      <Sidebar 
        mobileOpen={mobileMenuOpen} 
        onCloseMobile={() => setMobileMenuOpen(false)} 
      />

      {/* Main Content Area */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Top Header Bar */}
        <TopBar onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        {/* 13-step Interactive Demo Mode Controller */}
        <DemoBar />

        {/* Screen View Container */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1700px] w-full mx-auto">
          {renderActiveScreen()}
        </main>

        {/* Mobile Bottom Navigation */}
        <BottomNav />
      </div>

      {/* Global Slide-overs & Modals */}
      <NotificationDrawer />
      <UnitDetailDrawer />
      <SearchModal />
      <DispatchModal />
    </div>
  );
}

export default App;
