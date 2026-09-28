import React, { useEffect } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  RotateCcw, 
  X, 
  Sparkles, 
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useResQStore } from '../../store/useResQStore';

const DEMO_STEPS_INFO = [
  { step: 1, title: 'Emergency Reported', desc: 'Emergency text/voice logged on NH-48 with 2 injured persons.' },
  { step: 2, title: 'AI Neural Triage', desc: 'NLP & vision pipeline extracting entities, location, and hazard vectors.' },
  { step: 3, title: 'Critical Severity Identified', desc: 'Classification: CRITICAL, entrapment detected, 3 unit classes required.' },
  { step: 4, title: 'Ambulance Selected', desc: 'ALS Ambulance A12 chosen based on 3.8 km distance and 5 min ETA.' },
  { step: 5, title: 'Police Assigned', desc: 'Highway Interceptor P04 assigned for green corridor cordon.' },
  { step: 6, title: 'Rescue Assigned', desc: 'Heavy Extrication Squad R02 deployed with hydraulic cutting tools.' },
  { step: 7, title: 'Hospital Selected', desc: 'Metro Care (H02) selected: trauma center ready with 4 ICU beds.' },
  { step: 8, title: 'Response Dispatched', desc: 'Multi-agency units en route simultaneously; live tracking activated.' },
  { step: 9, title: 'Traffic Congestion Detected', desc: 'Live traffic sensor detects severe bottleneck on NH-48 primary corridor.' },
  { step: 10, title: 'Route Dynamically Recalculated', desc: 'AI reroutes A12 via Southern Expressway bypass, cutting ETA from 7m to 4m.' },
  { step: 11, title: 'Hospital H02 Saturation Divert', desc: 'H02 trauma bay suffers sudden saturation; AI searches regional alternatives.' },
  { step: 12, title: 'Alternative Hospital Confirmed', desc: 'AI redirects to Central Trauma Center (H03) with 6 ICU beds available.' },
  { step: 13, title: 'Emergency Response Resolved', desc: 'Victims admitted to ICU; incident archived in audit history.' },
];

export const DemoBar: React.FC = () => {
  const { 
    isDemoActive, 
    demoStep, 
    demoIsPaused, 
    pauseDemo, 
    resumeDemo, 
    nextDemoStep, 
    prevDemoStep, 
    resetDemo, 
    setDemoStep 
  } = useResQStore();

  const currentInfo = DEMO_STEPS_INFO[demoStep - 1] || DEMO_STEPS_INFO[0];

  // Optional gentle autoplay when unpaused
  useEffect(() => {
    if (!isDemoActive || demoIsPaused) return;

    const timer = setTimeout(() => {
      if (demoStep < 13) {
        nextDemoStep();
      } else {
        pauseDemo();
      }
    }, 4500);

    return () => clearTimeout(timer);
  }, [isDemoActive, demoIsPaused, demoStep, nextDemoStep, pauseDemo]);

  if (!isDemoActive) return null;

  const progressPercent = ((demoStep) / 13) * 100;

  return (
    <div className="bg-[#101624] border-b border-[#2B3A55] text-white px-4 py-2.5 shadow-xl relative z-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Step Counter & Title */}
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="flex items-center space-x-1.5 bg-blue-950/80 text-blue-300 border border-blue-600/60 px-2.5 py-1 rounded text-xs font-mono font-bold">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>STEP {demoStep} / 13</span>
          </div>

          <div className="text-left">
            <div className="font-bold text-sm text-gray-100 flex items-center space-x-2">
              <span>{currentInfo.title}</span>
              {demoStep === 13 && (
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-1.5 py-0.2 rounded">
                  COMPLETE
                </span>
              )}
            </div>
            <div className="text-xs text-gray-400 max-w-xl truncate hidden sm:block">
              {currentInfo.desc}
            </div>
          </div>
        </div>

        {/* Step dots for quick jumping */}
        <div className="hidden lg:flex items-center space-x-1.5">
          {DEMO_STEPS_INFO.map((s) => (
            <button
              key={s.step}
              onClick={() => setDemoStep(s.step)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                s.step === demoStep 
                  ? 'bg-blue-400 ring-2 ring-blue-500/50 scale-125' 
                  : s.step < demoStep 
                    ? 'bg-emerald-500 hover:bg-emerald-400' 
                    : 'bg-gray-700 hover:bg-gray-500'
              }`}
              title={`Step ${s.step}: ${s.title}`}
            />
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={prevDemoStep}
            disabled={demoStep <= 1}
            className="p-1.5 rounded bg-[#182133] hover:bg-[#222E46] text-gray-300 disabled:opacity-30 disabled:cursor-not-allowed border border-[#27354E] transition"
            title="Previous Step"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          {demoIsPaused ? (
            <button
              onClick={resumeDemo}
              className="flex items-center space-x-1 px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition"
              title="Resume Autoplay"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>PLAY</span>
            </button>
          ) : (
            <button
              onClick={pauseDemo}
              className="flex items-center space-x-1 px-3 py-1.5 rounded bg-amber-600 hover:bg-amber-500 text-white font-semibold text-xs transition"
              title="Pause Autoplay"
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
              <span>PAUSE</span>
            </button>
          )}

          <button
            onClick={nextDemoStep}
            disabled={demoStep >= 13}
            className="flex items-center space-x-1 px-3 py-1.5 rounded bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs disabled:opacity-30 disabled:cursor-not-allowed transition"
            title="Next Step"
          >
            <span>NEXT</span>
            <SkipForward className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={resetDemo}
            className="p-1.5 rounded bg-[#182133] hover:bg-[#222E46] text-gray-400 hover:text-white border border-[#27354E] transition"
            title="Exit Demo Mode"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Thin animated progress line */}
      <div className="w-full bg-[#1A2336] h-1 mt-2.5 rounded-full overflow-hidden">
        <div 
          className="bg-gradient-to-r from-blue-500 to-emerald-400 h-full transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
};
