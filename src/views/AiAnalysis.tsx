import React from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  MapPin, 
  Users, 
  ShieldAlert, 
  ArrowRight,
  Flame,
  Truck
} from 'lucide-react';
import { useResQStore } from '../store/useResQStore';

const ANALYSIS_STEPS = [
  'Reading emergency report',
  'Identifying incident',
  'Extracting location',
  'Estimating severity',
  'Identifying affected people',
  'Determining required resources',
];

export const AiAnalysis: React.FC = () => {
  const { 
    isAiAnalyzing, 
    aiAnalysisStep, 
    aiAnalysisResult, 
    createResponsePlan,
    reportDraft 
  } = useResQStore();

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="text-center space-y-2 border-b border-[#202738] pb-5">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-950/80 border border-blue-800/80 text-blue-300 text-xs font-mono font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-blue-400" />
          <span>ResQNet Neural Triage Engine</span>
        </div>
        <h1 className="text-2xl font-mono font-black text-white uppercase tracking-wide">
          {isAiAnalyzing ? 'AI ANALYZING INCIDENT' : 'INCIDENT ANALYSIS'}
        </h1>
        <p className="text-xs text-gray-400">
          Synthesizing emergency dispatch parameters and matching active regional fleet capabilities.
        </p>
      </div>

      {/* Animated Step-by-Step Progress Screen while analyzing */}
      {isAiAnalyzing ? (
        <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-center space-x-3 text-sm text-blue-400 font-mono">
            <span className="w-3 h-3 rounded-full bg-blue-500 animate-ping"></span>
            <span>Processing neural entity extraction models...</span>
          </div>

          <div className="space-y-4 max-w-md mx-auto">
            {ANALYSIS_STEPS.map((stepText, index) => {
              const isCompleted = index + 1 < aiAnalysisStep;
              const isCurrent = index + 1 === aiAnalysisStep;
              return (
                <div
                  key={index}
                  className={`flex items-center space-x-3 text-sm transition-all duration-300 ${
                    isCompleted
                      ? 'text-emerald-400 font-medium'
                      : isCurrent
                        ? 'text-blue-300 font-bold scale-105'
                        : 'text-gray-600'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : isCurrent ? (
                    <div className="w-5 h-5 rounded-full border-2 border-blue-400 border-t-transparent animate-spin shrink-0" />
                  ) : (
                    <div className="w-5 h-5 rounded-full border border-gray-700 shrink-0" />
                  )}
                  <span>{stepText}</span>
                </div>
              );
            })}
          </div>

          <div className="w-full bg-[#182133] h-1.5 rounded-full overflow-hidden max-w-md mx-auto">
            <div 
              className="bg-blue-500 h-full transition-all duration-300"
              style={{ width: `${(aiAnalysisStep / 6) * 100}%` }}
            />
          </div>
        </div>
      ) : (
        /* Structured Final AI Results */
        <div className="bg-[#121622] border border-[#242E44] rounded-xl shadow-2xl overflow-hidden space-y-6">
          {/* Top Banner */}
          <div className="bg-[#151C2C] px-6 py-4 border-b border-[#242E44] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono text-gray-400 uppercase">CLASSIFICATION CONFIRMED</div>
              <div className="text-lg font-bold text-white font-mono flex items-center space-x-2 mt-0.5">
                <span>{aiAnalysisResult?.type || 'Road Accident'}</span>
                <span className="text-xs bg-red-950 text-red-300 border border-red-700 px-2 py-0.5 rounded font-mono font-bold">
                  {aiAnalysisResult?.severity || 'CRITICAL'}
                </span>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-[10px] font-mono text-gray-400 uppercase">MODEL CONFIDENCE</div>
                <div className="text-base font-mono font-bold text-emerald-400">
                  {aiAnalysisResult?.confidenceScore || 92}%
                </div>
              </div>
              <div className="w-10 h-10 rounded-lg bg-emerald-950/80 border border-emerald-700/80 flex items-center justify-center text-emerald-400">
                <CheckCircle2 className="w-6 h-6" />
              </div>
            </div>
          </div>

          {/* Structured Key-Value Fields */}
          <div className="px-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-3.5 rounded-lg bg-[#0E131E] border border-[#20293D]">
              <span className="text-[11px] font-mono uppercase text-gray-400 block mb-1">
                Extracted Location:
              </span>
              <span className="text-base font-semibold text-gray-100 flex items-center space-x-1.5">
                <MapPin className="w-4 h-4 text-red-400" />
                <span>{aiAnalysisResult?.location || 'NH-48'}</span>
              </span>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0E131E] border border-[#20293D]">
              <span className="text-[11px] font-mono uppercase text-gray-400 block mb-1">
                Estimated Severity:
              </span>
              <span className="text-base font-bold text-red-400 font-mono flex items-center space-x-1.5">
                <ShieldAlert className="w-4 h-4 text-red-400" />
                <span>{aiAnalysisResult?.severity || 'CRITICAL'}</span>
              </span>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0E131E] border border-[#20293D]">
              <span className="text-[11px] font-mono uppercase text-gray-400 block mb-1">
                People Affected / Injured:
              </span>
              <span className="text-base font-semibold text-gray-100 flex items-center space-x-1.5">
                <Users className="w-4 h-4 text-blue-400" />
                <span>{aiAnalysisResult?.affectedCount || 2} Confirmed</span>
              </span>
            </div>

            <div className="p-3.5 rounded-lg bg-[#0E131E] border border-[#20293D]">
              <span className="text-[11px] font-mono uppercase text-gray-400 block mb-1">
                Primary Hazard Detected:
              </span>
              <span className="text-base font-semibold text-amber-300 flex items-center space-x-1.5">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>{aiAnalysisResult?.hazards[0] || 'Possible Entrapment'}</span>
              </span>
            </div>
          </div>

          {/* Required Resources Section */}
          <div className="px-6 space-y-2">
            <span className="text-xs font-mono uppercase text-gray-400 font-semibold tracking-wider block">
              Required Multi-Agency Resources:
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3 rounded-lg bg-[#141A28] border border-[#222E42] flex items-center space-x-3">
                <span className="text-xl">🚑</span>
                <div>
                  <div className="text-xs font-bold text-gray-200">Ambulance (ALS)</div>
                  <div className="text-[11px] text-gray-400">Polytrauma medical care</div>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#141A28] border border-[#222E42] flex items-center space-x-3">
                <span className="text-xl">👮</span>
                <div>
                  <div className="text-xs font-bold text-gray-200">Police Patrol</div>
                  <div className="text-[11px] text-gray-400">Green corridor escort</div>
                </div>
              </div>

              <div className="p-3 rounded-lg bg-[#141A28] border border-[#222E42] flex items-center space-x-3">
                <span className="text-xl">🚒</span>
                <div>
                  <div className="text-xs font-bold text-gray-200">Rescue Squad</div>
                  <div className="text-[11px] text-gray-400">Hydraulic extrication tools</div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer & Action button */}
          <div className="px-6 py-4 bg-[#141A28] border-t border-[#242E44] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs text-gray-400 font-mono">
              Ready to calculate optimal dispatch routing & hospital trauma capacity.
            </div>

            <button
              onClick={createResponsePlan}
              className="flex items-center justify-center space-x-2 px-6 py-2.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 shadow-lg shadow-blue-950/50 transition uppercase tracking-wider"
            >
              <span>CREATE RESPONSE PLAN</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
