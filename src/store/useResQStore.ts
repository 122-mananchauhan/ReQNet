import { create } from 'zustand';
import { 
  Incident, 
  ResponseUnit, 
  Hospital, 
  AppNotification, 
  ActivityItem, 
  ActiveScreen, 
  UnitStatus, 
  HospitalEmergencyStatus,
  IncidentSeverity 
} from '../types';
import { 
  INITIAL_INCIDENTS, 
  INITIAL_RESOLVED_INCIDENTS, 
  INITIAL_UNITS, 
  INITIAL_HOSPITALS, 
  INITIAL_NOTIFICATIONS, 
  INITIAL_ACTIVITY_LOG 
} from '../data/mockData';

interface ReportDraft {
  text: string;
  image: string | null;
  audioRecorded: boolean;
}

interface ResQState {
  // Navigation & Shell
  activeScreen: ActiveScreen;
  setActiveScreen: (screen: ActiveScreen) => void;
  selectedIncidentId: string;
  setSelectedIncidentId: (id: string) => void;
  selectedUnitId: string | null;
  setSelectedUnitId: (id: string | null) => void;
  selectedHospitalId: string | null;
  setSelectedHospitalId: (id: string | null) => void;

  // Search & Drawers
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isSearchModalOpen: boolean;
  setIsSearchModalOpen: (open: boolean) => void;
  isNotificationDrawerOpen: boolean;
  setIsNotificationDrawerOpen: (open: boolean) => void;
  isUnitDrawerOpen: boolean;
  setIsUnitDrawerOpen: (open: boolean) => void;

  // Data Collections
  incidents: Incident[];
  resolvedIncidents: Incident[];
  units: ResponseUnit[];
  hospitals: Hospital[];
  notifications: AppNotification[];
  activityLog: ActivityItem[];

  // Reporting & AI Workflow
  reportDraft: ReportDraft;
  setReportDraft: (draft: Partial<ReportDraft>) => void;
  isAiAnalyzing: boolean;
  aiAnalysisStep: number;
  aiAnalysisResult: {
    type: string;
    location: string;
    severity: IncidentSeverity;
    affectedCount: number;
    hazards: string[];
    requiredResources: ('AMBULANCE' | 'POLICE' | 'RESCUE')[];
    confidenceScore: number;
  } | null;
  responsePlan: {
    selectedAmbulance: string;
    selectedPolice: string;
    selectedRescue: string;
    selectedHospital: string;
  };
  setResponsePlanSelection: (field: 'selectedAmbulance' | 'selectedPolice' | 'selectedRescue' | 'selectedHospital', id: string) => void;
  isDispatchModalOpen: boolean;
  setIsDispatchModalOpen: (open: boolean) => void;

  // Dynamic Live Response Simulation
  liveEtaSeconds: number;
  trafficState: {
    isCongested: boolean;
    isRecalculating: boolean;
    isRerouted: boolean;
    oldEtaMinutes: number;
    newEtaMinutes: number;
  };
  hospitalFailureState: {
    isTriggered: boolean;
    failedHospitalId: string;
    isSearchingAlternative: boolean;
    alternativeSelected: boolean;
    newHospitalId: string;
  };
  currentActiveRoute: 'PRIMARY' | 'REROUTED' | 'H03_REROUTED';

  // Demo Mode
  isDemoActive: boolean;
  demoStep: number;
  demoIsPaused: boolean;
  startDemo: () => void;
  pauseDemo: () => void;
  resumeDemo: () => void;
  nextDemoStep: () => void;
  prevDemoStep: () => void;
  resetDemo: () => void;
  setDemoStep: (step: number) => void;

  // Actions
  addNotification: (title: string, message: string, type: AppNotification['type'], incidentId?: string) => void;
  markAllNotificationsRead: () => void;
  addActivity: (message: string, type?: ActivityItem['type']) => void;
  startAiAnalysis: (text: string, image?: string | null) => void;
  createResponsePlan: () => void;
  dispatchEmergencyResponse: () => void;
  simulateTrafficChange: () => void;
  simulateHospitalUnavailable: () => void;
  confirmAlternativeHospital: (hospitalId: string) => void;
  resolveActiveIncident: () => void;
  updateUnitStatus: (unitId: string, status: UnitStatus) => void;
  updateHospitalStatus: (hospitalId: string, status: HospitalEmergencyStatus) => void;
  resetEntirePlatform: () => void;
  decrementEta: () => void;
}

export const useResQStore = create<ResQState>((set, get) => ({
  activeScreen: 'command-center',
  setActiveScreen: (screen) => set({ activeScreen: screen }),
  selectedIncidentId: 'INC-2048',
  setSelectedIncidentId: (id) => set({ selectedIncidentId: id }),
  selectedUnitId: null,
  setSelectedUnitId: (id) => set({ selectedUnitId: id, isUnitDrawerOpen: id !== null }),
  selectedHospitalId: null,
  setSelectedHospitalId: (id) => set({ selectedHospitalId: id }),

  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  isSearchModalOpen: false,
  setIsSearchModalOpen: (open) => set({ isSearchModalOpen: open }),
  isNotificationDrawerOpen: false,
  setIsNotificationDrawerOpen: (open) => set({ isNotificationDrawerOpen: open }),
  isUnitDrawerOpen: false,
  setIsUnitDrawerOpen: (open) => set({ isUnitDrawerOpen: open }),

  incidents: INITIAL_INCIDENTS,
  resolvedIncidents: INITIAL_RESOLVED_INCIDENTS,
  units: INITIAL_UNITS,
  hospitals: INITIAL_HOSPITALS,
  notifications: INITIAL_NOTIFICATIONS,
  activityLog: INITIAL_ACTIVITY_LOG,

  reportDraft: {
    text: 'There has been a serious road accident near NH-48. Two people are injured and one person appears trapped.',
    image: null,
    audioRecorded: false,
  },
  setReportDraft: (draft) => set((s) => ({ reportDraft: { ...s.reportDraft, ...draft } })),
  isAiAnalyzing: false,
  aiAnalysisStep: 0,
  aiAnalysisResult: {
    type: 'Road Accident',
    location: 'NH-48',
    severity: 'CRITICAL',
    affectedCount: 2,
    hazards: ['Possible Entrapment', 'Traffic Flow Obstruction'],
    requiredResources: ['AMBULANCE', 'POLICE', 'RESCUE'],
    confidenceScore: 92,
  },
  responsePlan: {
    selectedAmbulance: 'A12',
    selectedPolice: 'P04',
    selectedRescue: 'R02',
    selectedHospital: 'H02',
  },
  setResponsePlanSelection: (field, id) => set((s) => ({
    responsePlan: { ...s.responsePlan, [field]: id }
  })),
  isDispatchModalOpen: false,
  setIsDispatchModalOpen: (open) => set({ isDispatchModalOpen: open }),

  liveEtaSeconds: 272, // 04:32
  trafficState: {
    isCongested: false,
    isRecalculating: false,
    isRerouted: false,
    oldEtaMinutes: 7,
    newEtaMinutes: 4,
  },
  hospitalFailureState: {
    isTriggered: false,
    failedHospitalId: 'H02',
    isSearchingAlternative: false,
    alternativeSelected: false,
    newHospitalId: 'H03',
  },
  currentActiveRoute: 'PRIMARY',

  // Demo Mode
  isDemoActive: false,
  demoStep: 1,
  demoIsPaused: false,

  startDemo: () => {
    set({ isDemoActive: true, demoStep: 1, demoIsPaused: false });
    get().setDemoStep(1);
  },
  pauseDemo: () => set({ demoIsPaused: true }),
  resumeDemo: () => set({ demoIsPaused: false }),
  nextDemoStep: () => {
    const next = Math.min(get().demoStep + 1, 13);
    get().setDemoStep(next);
  },
  prevDemoStep: () => {
    const prev = Math.max(get().demoStep - 1, 1);
    get().setDemoStep(prev);
  },
  resetDemo: () => {
    get().resetEntirePlatform();
    set({ isDemoActive: false, demoStep: 1, demoIsPaused: false });
  },

  setDemoStep: (step: number) => {
    set({ demoStep: step });
    // State machine mapping the 13 demo steps precisely:
    switch (step) {
      case 1: // Emergency reported
        set({ activeScreen: 'report-emergency' });
        get().setReportDraft({
          text: 'There has been a serious accident near NH-48. Two people are injured and one person is trapped.',
        });
        get().addNotification('Demo: Emergency Reported', 'Incoming incident on NH-48 logged', 'INFO', 'INC-2048');
        break;

      case 2: // AI analyzes
        set({ activeScreen: 'ai-analysis', isAiAnalyzing: true, aiAnalysisStep: 2 });
        break;

      case 3: // Critical severity identified
        set({ 
          activeScreen: 'ai-analysis', 
          isAiAnalyzing: false, 
          aiAnalysisStep: 6,
          aiAnalysisResult: {
            type: 'Road Accident',
            location: 'NH-48',
            severity: 'CRITICAL',
            affectedCount: 2,
            hazards: ['Possible Entrapment'],
            requiredResources: ['AMBULANCE', 'POLICE', 'RESCUE'],
            confidenceScore: 92,
          }
        });
        get().addNotification('AI Analysis Complete', 'Severity CRITICAL - 2 injured, entrapment confirmed', 'CRITICAL', 'INC-2048');
        break;

      case 4: // Ambulance selected (A12)
      case 5: // Police assigned (P04)
      case 6: // Rescue assigned (R02)
      case 7: // Hospital selected (H02)
        set({
          activeScreen: 'response-plan',
          responsePlan: {
            selectedAmbulance: 'A12',
            selectedPolice: 'P04',
            selectedRescue: 'R02',
            selectedHospital: 'H02',
          }
        });
        break;

      case 8: // Response dispatched
        get().dispatchEmergencyResponse();
        break;

      case 9: // Traffic detected
        set({ activeScreen: 'live-response' });
        set((s) => ({
          trafficState: {
            ...s.trafficState,
            isCongested: true,
            isRecalculating: true,
          }
        }));
        get().addNotification('⚠ Traffic Congestion Alert', 'Heavy congestion detected on NH-48 primary corridor', 'WARNING', 'INC-2048');
        break;

      case 10: // Route recalculated
        set((s) => ({
          trafficState: {
            ...s.trafficState,
            isCongested: false,
            isRecalculating: false,
            isRerouted: true,
          },
          currentActiveRoute: 'REROUTED',
          liveEtaSeconds: 240, // 4 mins
        }));
        get().addNotification('Route Recalculated', 'Alternative expressway bypass chosen. ETA reduced to 4 min.', 'SUCCESS', 'INC-2048');
        get().addActivity('AI auto-recalculated route: ETA updated from 7m to 4m', 'info');
        break;

      case 11: // Hospital becomes unavailable
        set((s) => ({
          hospitalFailureState: {
            ...s.hospitalFailureState,
            isTriggered: true,
            isSearchingAlternative: true,
          },
          hospitals: s.hospitals.map((h) => h.id === 'H02' ? { ...h, emergencyStatus: 'UNAVAILABLE', divertReason: 'Emergency surge: zero trauma bays free' } : h)
        }));
        get().addNotification('Hospital H02 Divert', 'Emergency capacity at H02 (Metro Care) is unavailable', 'CRITICAL', 'INC-2048');
        break;

      case 12: // Alternative hospital selected (H03)
        get().confirmAlternativeHospital('H03');
        break;

      case 13: // Response completed
        get().resolveActiveIncident();
        set({ activeScreen: 'history' });
        break;
    }
  },

  addNotification: (title, message, type, incidentId) => {
    const newNotif: AppNotification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      title,
      message,
      type,
      incidentId,
      read: false,
    };
    set((s) => ({ notifications: [newNotif, ...s.notifications] }));
  },

  markAllNotificationsRead: () => {
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true }))
    }));
  },

  addActivity: (message, type = 'info') => {
    const item: ActivityItem = {
      id: `act-${Date.now()}`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      message,
      type,
    };
    set((s) => ({ activityLog: [item, ...s.activityLog.slice(0, 30)] }));
  },

  startAiAnalysis: (text, image) => {
    set({
      isAiAnalyzing: true,
      aiAnalysisStep: 1,
      activeScreen: 'ai-analysis',
      reportDraft: { text, image: image || null, audioRecorded: false }
    });

    get().addActivity(`Emergency report received: "${text.substring(0, 40)}..."`, 'alert');

    // Simulate animated step progression
    let step = 1;
    const interval = setInterval(() => {
      step++;
      if (step <= 6) {
        set({ aiAnalysisStep: step });
      } else {
        clearInterval(interval);
        set({
          isAiAnalyzing: false,
          aiAnalysisResult: {
            type: 'Road Accident',
            location: 'NH-48',
            severity: 'CRITICAL',
            affectedCount: 2,
            hazards: ['Possible Entrapment'],
            requiredResources: ['AMBULANCE', 'POLICE', 'RESCUE'],
            confidenceScore: 92,
          }
        });
        get().addNotification('AI Incident Analysis Complete', 'Identified Road Accident on NH-48 | Severity: CRITICAL', 'CRITICAL', 'INC-2048');
        get().addActivity('AI neural assessment finished: 3 response units required', 'info');
      }
    }, 450);
  },

  createResponsePlan: () => {
    set({ activeScreen: 'response-plan' });
  },

  dispatchEmergencyResponse: () => {
    const { responsePlan } = get();
    // Update units
    set((s) => ({
      isDispatchModalOpen: false,
      activeScreen: 'live-response',
      selectedIncidentId: 'INC-2048',
      units: s.units.map((u) => {
        if ([responsePlan.selectedAmbulance, responsePlan.selectedPolice, responsePlan.selectedRescue].includes(u.id)) {
          return { ...u, status: 'EN_ROUTE' as UnitStatus, currentIncidentId: 'INC-2048' };
        }
        return u;
      }),
      incidents: s.incidents.map((inc) => {
        if (inc.id === 'INC-2048') {
          return {
            ...inc,
            status: 'EN_ROUTE',
            assignedAmbulance: responsePlan.selectedAmbulance,
            assignedPolice: responsePlan.selectedPolice,
            assignedRescue: responsePlan.selectedRescue,
            assignedHospital: responsePlan.selectedHospital,
          };
        }
        return inc;
      }),
      currentActiveRoute: 'PRIMARY',
      trafficState: {
        isCongested: false,
        isRecalculating: false,
        isRerouted: false,
        oldEtaMinutes: 7,
        newEtaMinutes: 4,
      }
    }));

    get().addNotification(
      'Emergency Response Dispatched',
      `Units ${responsePlan.selectedAmbulance}, ${responsePlan.selectedPolice}, ${responsePlan.selectedRescue} en route to NH-48. Hospital ${responsePlan.selectedHospital} preparing trauma suite.`,
      'SUCCESS',
      'INC-2048'
    );
    get().addActivity(`Response dispatched: ${responsePlan.selectedAmbulance}, ${responsePlan.selectedPolice}, ${responsePlan.selectedRescue} en route`, 'dispatch');
  },

  simulateTrafficChange: () => {
    set((s) => ({
      trafficState: {
        ...s.trafficState,
        isCongested: true,
        isRecalculating: true,
      }
    }));
    get().addNotification('⚠ Traffic Congestion Detected', 'Heavy congestion detected on NH-48 emergency route. AI rerouting in progress...', 'WARNING', 'INC-2048');
    get().addActivity('Traffic bottleneck detected on NH-48: recalculating bypass route', 'alert');

    setTimeout(() => {
      set((s) => ({
        trafficState: {
          ...s.trafficState,
          isCongested: false,
          isRecalculating: false,
          isRerouted: true,
        },
        currentActiveRoute: 'REROUTED',
        liveEtaSeconds: 240, // 4 mins
        units: s.units.map((u) => u.id === 'A12' ? { ...u, etaMinutes: 4.0 } : u)
      }));
      get().addNotification('Alternative Route Selected', 'AI optimized green corridor bypass: ETA updated from 7 min to 4 min.', 'SUCCESS', 'INC-2048');
      get().addActivity('AI reroute applied: Saved 3 minutes on emergency corridor', 'info');
    }, 1400);
  },

  simulateHospitalUnavailable: () => {
    set((s) => ({
      hospitalFailureState: {
        ...s.hospitalFailureState,
        isTriggered: true,
        isSearchingAlternative: true,
        alternativeSelected: false,
      },
      hospitals: s.hospitals.map((h) => h.id === 'H02' ? { 
        ...h, 
        emergencyStatus: 'UNAVAILABLE',
        divertReason: 'Emergency surge: zero trauma bays free' 
      } : h)
    }));

    get().addNotification('Hospital H02 Unavailable', 'Emergency capacity at H02 (Metro Care) is unavailable. AI searching alternative trauma centers...', 'CRITICAL', 'INC-2048');
    get().addActivity('Hospital H02 declared UNAVAILABLE: AI searching alternatives', 'alert');

    setTimeout(() => {
      set((s) => ({
        hospitalFailureState: {
          ...s.hospitalFailureState,
          isSearchingAlternative: false,
        }
      }));
    }, 1000);
  },

  confirmAlternativeHospital: (hospitalId: string) => {
    set((s) => ({
      hospitalFailureState: {
        ...s.hospitalFailureState,
        alternativeSelected: true,
        newHospitalId: hospitalId,
      },
      currentActiveRoute: 'H03_REROUTED',
      responsePlan: {
        ...s.responsePlan,
        selectedHospital: hospitalId,
      },
      incidents: s.incidents.map((inc) => inc.id === 'INC-2048' ? { ...inc, assignedHospital: hospitalId } : inc),
    }));

    get().addNotification(
      'Destination Updated to H03',
      'Alternative Trauma Center H03 (Central Trauma Center) confirmed. Ambulances redirected.',
      'SUCCESS',
      'INC-2048'
    );
    get().addActivity('Destination switched: Central Trauma Center (H03) preparing trauma bay', 'dispatch');
  },

  resolveActiveIncident: () => {
    const { incidents, responsePlan } = get();
    const activeInc = incidents.find((i) => i.id === 'INC-2048');
    if (!activeInc) return;

    const resolved: Incident = {
      ...activeInc,
      status: 'RESOLVED',
      resolvedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      responseTimeMinutes: 5.4,
      timeline: [
        ...activeInc.timeline.map((t) => ({ ...t, status: 'done' as const })),
        {
          id: 'res-done',
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          text: 'Patients safely admitted to ICU. Incident cleared.',
          status: 'done',
        }
      ]
    };

    set((s) => ({
      incidents: s.incidents.filter((i) => i.id !== 'INC-2048'),
      resolvedIncidents: [resolved, ...s.resolvedIncidents],
      units: s.units.map((u) => {
        if ([responsePlan.selectedAmbulance, responsePlan.selectedPolice, responsePlan.selectedRescue].includes(u.id)) {
          return { ...u, status: 'AVAILABLE', currentIncidentId: undefined };
        }
        return u;
      }),
      hospitals: s.hospitals.map((h) => h.id === 'H02' ? { ...h, emergencyStatus: 'AVAILABLE', divertReason: undefined } : h),
      liveEtaSeconds: 0,
      trafficState: {
        isCongested: false,
        isRecalculating: false,
        isRerouted: false,
        oldEtaMinutes: 7,
        newEtaMinutes: 4,
      },
      hospitalFailureState: {
        isTriggered: false,
        failedHospitalId: 'H02',
        isSearchingAlternative: false,
        alternativeSelected: false,
        newHospitalId: 'H03',
      }
    }));

    get().addNotification('Incident INC-2048 Resolved', 'Emergency response completed successfully. Units A12, P04, R02 returned to AVAILABLE status.', 'SUCCESS', 'INC-2048');
    get().addActivity('Incident INC-2048 resolved. Response time: 5.4 min. Units returned to ready status.', 'info');
  },

  updateUnitStatus: (unitId, status) => {
    set((s) => ({
      units: s.units.map((u) => u.id === unitId ? { ...u, status } : u)
    }));
    get().addNotification(`Unit Status Change: ${unitId}`, `Unit ${unitId} updated to ${status}`, 'INFO');
  },

  updateHospitalStatus: (hospitalId, status) => {
    set((s) => ({
      hospitals: s.hospitals.map((h) => h.id === hospitalId ? { ...h, emergencyStatus: status } : h)
    }));
    get().addNotification(`Hospital Status Change: ${hospitalId}`, `Hospital ${hospitalId} status set to ${status}`, status === 'UNAVAILABLE' ? 'WARNING' : 'INFO');
  },

  decrementEta: () => {
    set((s) => {
      if (s.liveEtaSeconds > 0) {
        return { liveEtaSeconds: s.liveEtaSeconds - 1 };
      }
      return {};
    });
  },

  resetEntirePlatform: () => {
    set({
      activeScreen: 'command-center',
      selectedIncidentId: 'INC-2048',
      selectedUnitId: null,
      selectedHospitalId: null,
      searchQuery: '',
      isSearchModalOpen: false,
      isNotificationDrawerOpen: false,
      isUnitDrawerOpen: false,
      incidents: INITIAL_INCIDENTS,
      resolvedIncidents: INITIAL_RESOLVED_INCIDENTS,
      units: INITIAL_UNITS,
      hospitals: INITIAL_HOSPITALS,
      notifications: INITIAL_NOTIFICATIONS,
      activityLog: INITIAL_ACTIVITY_LOG,
      reportDraft: {
        text: 'There has been a serious road accident near NH-48. Two people are injured and one person appears trapped.',
        image: null,
        audioRecorded: false,
      },
      isAiAnalyzing: false,
      aiAnalysisStep: 0,
      aiAnalysisResult: {
        type: 'Road Accident',
        location: 'NH-48',
        severity: 'CRITICAL',
        affectedCount: 2,
        hazards: ['Possible Entrapment', 'Traffic Flow Obstruction'],
        requiredResources: ['AMBULANCE', 'POLICE', 'RESCUE'],
        confidenceScore: 92,
      },
      responsePlan: {
        selectedAmbulance: 'A12',
        selectedPolice: 'P04',
        selectedRescue: 'R02',
        selectedHospital: 'H02',
      },
      isDispatchModalOpen: false,
      liveEtaSeconds: 272,
      trafficState: {
        isCongested: false,
        isRecalculating: false,
        isRerouted: false,
        oldEtaMinutes: 7,
        newEtaMinutes: 4,
      },
      hospitalFailureState: {
        isTriggered: false,
        failedHospitalId: 'H02',
        isSearchingAlternative: false,
        alternativeSelected: false,
        newHospitalId: 'H03',
      },
      currentActiveRoute: 'PRIMARY',
      isDemoActive: false,
      demoStep: 1,
      demoIsPaused: false,
    });
  },
}));
