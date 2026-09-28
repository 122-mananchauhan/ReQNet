import React, { useState } from 'react';
import { 
  FileText, 
  Mic, 
  Image as ImageIcon, 
  Sparkles, 
  Upload, 
  ShieldAlert, 
  RotateCcw, 
  AlertCircle,
  CheckCircle2,
  Volume2
} from 'lucide-react';
import { useResQStore } from '../store/useResQStore';

export const ReportEmergency: React.FC = () => {
  const { reportDraft, setReportDraft, startAiAnalysis } = useResQStore();
  const [activeTab, setActiveTab] = useState<'text' | 'voice' | 'image'>('text');

  // Voice recording simulation states
  const [isRecording, setIsRecording] = useState(false);
  const [hasVoiceRecorded, setHasVoiceRecorded] = useState(false);

  // Image vision simulation states
  const [imagePreview, setImagePreview] = useState<string | null>(
    'https://images.unsplash.com/photo-1590483736427-463212879555?auto=format&fit=crop&w=800&q=80'
  );
  const [visionAnalyzed, setVisionAnalyzed] = useState(true);

  const demoTextPrompt = 'There has been a serious road accident near NH-48. Two people are injured and one person appears trapped.';

  const handleVoiceRecordToggle = () => {
    if (isRecording) {
      setIsRecording(false);
      return;
    }

    setIsRecording(true);
    setHasVoiceRecorded(false);

    // Simulate listening audio wave for 2 seconds then populating transcript
    setTimeout(() => {
      setIsRecording(false);
      setHasVoiceRecorded(true);
      setReportDraft({
        text: 'There has been a serious accident near NH-48. Two people are injured and one person is trapped.',
        audioRecorded: true,
      });
    }, 2200);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
      setVisionAnalyzed(true);
    }
  };

  const handleSubmit = () => {
    startAiAnalysis(reportDraft.text, imagePreview);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Title */}
      <div className="border-b border-[#202738] pb-4">
        <div className="flex items-center space-x-2">
          <ShieldAlert className="w-6 h-6 text-red-500" />
          <h1 className="text-2xl font-black tracking-wider text-white font-mono uppercase">
            REPORT EMERGENCY
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-gray-400 mt-1">
          Input multimodal incident report. ResQNet AI neural engine will triage severity, extract coordinates, and synthesize a coordinated response plan.
        </p>
      </div>

      {/* Input Method Tabs */}
      <div className="flex border-b border-[#242E42] bg-[#111624] p-1.5 rounded-xl gap-2">
        <button
          onClick={() => setActiveTab('text')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition ${
            activeTab === 'text'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
              : 'text-gray-400 hover:text-white hover:bg-[#182133]'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>TEXT REPORT</span>
        </button>

        <button
          onClick={() => setActiveTab('voice')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition ${
            activeTab === 'voice'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
              : 'text-gray-400 hover:text-white hover:bg-[#182133]'
          }`}
        >
          <Mic className="w-4 h-4" />
          <span>VOICE DISPATCH</span>
        </button>

        <button
          onClick={() => setActiveTab('image')}
          className={`flex-1 flex items-center justify-center space-x-2 py-2.5 rounded-lg text-xs font-semibold tracking-wide transition ${
            activeTab === 'image'
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/30'
              : 'text-gray-400 hover:text-white hover:bg-[#182133]'
          }`}
        >
          <ImageIcon className="w-4 h-4" />
          <span>IMAGE VISION SCAN</span>
        </button>
      </div>

      {/* TAB 1: TEXT REPORT */}
      {activeTab === 'text' && (
        <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <label className="text-xs font-mono uppercase text-gray-300 font-semibold tracking-wider">
              Describe what happened:
            </label>
            <button
              onClick={() => setReportDraft({ text: demoTextPrompt })}
              className="text-xs text-blue-400 hover:text-blue-300 font-medium flex items-center space-x-1"
            >
              <span>Fill NH-48 Demo Example</span>
            </button>
          </div>

          <textarea
            value={reportDraft.text}
            onChange={(e) => setReportDraft({ text: e.target.value })}
            rows={5}
            placeholder="Describe what happened, location landmarks, number of casualties, vehicle entrapments or fire hazards..."
            className="w-full bg-[#0D111A] text-gray-100 placeholder-gray-500 text-sm p-4 rounded-lg border border-[#232F46] focus:border-blue-500 focus:outline-none transition leading-relaxed"
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
            <div className="text-xs text-gray-400 flex items-center space-x-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>NLP Entity Extractor Ready &bull; Location Geocoding Online</span>
            </div>

            <button
              onClick={handleSubmit}
              disabled={!reportDraft.text.trim()}
              className="flex items-center justify-center space-x-2 px-6 py-3 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-900/40 transition uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4" />
              <span>ANALYZE EMERGENCY</span>
            </button>
          </div>
        </div>
      )}

      {/* TAB 2: VOICE DISPATCH */}
      {activeTab === 'voice' && (
        <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-6 space-y-6 shadow-xl text-center">
          <div className="max-w-md mx-auto py-4">
            {/* Large Interactive Microphone Button */}
            <div className="relative inline-flex items-center justify-center">
              {isRecording && (
                <div className="absolute w-32 h-32 rounded-full bg-red-600/30 animate-ping"></div>
              )}
              <button
                onClick={handleVoiceRecordToggle}
                className={`relative w-24 h-24 rounded-full flex items-center justify-center shadow-2xl transition duration-200 border-2 ${
                  isRecording
                    ? 'bg-red-600 border-white text-white shadow-red-900/50'
                    : 'bg-[#182133] hover:bg-[#202C44] border-blue-500/40 text-blue-400'
                }`}
              >
                <Mic className="w-10 h-10" />
              </button>
            </div>

            <div className="mt-4">
              <div className="text-base font-bold text-gray-100">
                {isRecording ? 'Listening...' : hasVoiceRecorded ? 'Voice Captured' : 'Tap to speak'}
              </div>
              <p className="text-xs text-gray-400 mt-1">
                {isRecording
                  ? 'Transcribing incoming acoustic dispatch feed in real time...'
                  : 'Click the microphone to simulate direct speech audio input.'}
              </p>
            </div>

            {/* Audio Wave Simulation Animation */}
            {isRecording && (
              <div className="flex items-center justify-center space-x-1.5 mt-4 h-8">
                {[40, 75, 95, 60, 85, 45, 100, 70, 50, 90, 65, 35].map((height, i) => (
                  <div
                    key={i}
                    className="w-1 bg-red-500 rounded-full animate-pulse"
                    style={{ height: `${height}%`, animationDelay: `${i * 80}ms` }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Transcript display & editing */}
          <div className="text-left space-y-2 pt-2 border-t border-[#222B3D]">
            <label className="text-xs font-mono uppercase text-gray-300 font-semibold tracking-wider flex items-center justify-between">
              <span>Speech-to-Text Transcription:</span>
              <span className="text-gray-500 text-[10px]">Editable</span>
            </label>
            <textarea
              value={reportDraft.text}
              onChange={(e) => setReportDraft({ text: e.target.value })}
              rows={3}
              className="w-full bg-[#0D111A] text-gray-100 text-sm p-3.5 rounded-lg border border-[#232F46] focus:border-blue-500 focus:outline-none transition leading-relaxed"
            />

            <div className="flex justify-end pt-2">
              <button
                onClick={handleSubmit}
                disabled={!reportDraft.text.trim()}
                className="flex items-center space-x-2 px-6 py-2.5 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 shadow-lg shadow-blue-900/40 transition uppercase tracking-wider"
              >
                <Sparkles className="w-4 h-4" />
                <span>ANALYZE REPORT</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: IMAGE VISION SCAN */}
      {activeTab === 'image' && (
        <div className="bg-[#121622] border border-[#222B3D] rounded-xl p-6 space-y-5 shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Upload & Dropzone */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase text-gray-300 font-semibold tracking-wider block">
                Incident Scene Imagery
              </label>

              <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-[#2B3952] hover:border-blue-500 rounded-xl bg-[#0D111A] cursor-pointer transition group">
                <Upload className="w-8 h-8 text-gray-400 group-hover:text-blue-400 mb-2 transition" />
                <span className="text-xs font-semibold text-gray-200">Upload Crash or Hazard Photo</span>
                <span className="text-[11px] text-gray-500 mt-0.5">Supports JPG, PNG, WEBP</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>

              <div className="bg-[#151C2C] p-3 rounded-lg border border-[#232F46] text-xs text-gray-300 space-y-1">
                <div className="font-semibold text-blue-400 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Preset Scene Loaded</span>
                </div>
                <p className="text-[11px] text-gray-400">
                  NH-48 expressway dual sedan collision scene with cabin crushing and structural obstruction.
                </p>
              </div>
            </div>

            {/* Vision Scanner Preview */}
            <div className="space-y-3">
              <label className="text-xs font-mono uppercase text-gray-300 font-semibold tracking-wider block">
                AI Vision Detection Scan
              </label>

              <div className="relative rounded-xl overflow-hidden border border-[#2B3952] bg-black h-48 sm:h-52">
                {imagePreview && (
                  <img
                    src={imagePreview}
                    alt="Emergency scene preview"
                    className="w-full h-full object-cover opacity-85"
                  />
                )}

                {/* Animated Scanner Grid Overlay */}
                <div className="absolute inset-0 bg-blue-900/10 pointer-events-none flex flex-col justify-between p-3 border border-blue-500/30">
                  <div className="flex justify-between items-start font-mono text-[10px] text-emerald-400">
                    <span className="bg-black/60 px-1.5 py-0.5 rounded">NEURAL SCAN: 60 FPS</span>
                    <span className="bg-black/60 px-1.5 py-0.5 rounded">BBOX: 2 VEHICLES</span>
                  </div>

                  <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-pulse"></div>

                  <div className="bg-black/75 backdrop-blur-md p-2 rounded-lg border border-white/10 text-xs">
                    <div className="text-emerald-400 font-bold font-mono">
                      Possible road accident detected
                    </div>
                    <div className="text-gray-300 text-[11px] font-mono flex items-center justify-between mt-0.5">
                      <span>Confidence: <strong className="text-emerald-300">94%</strong></span>
                      <span className="text-amber-400">Extrication required</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Safety notice as explicitly mandated */}
              <div className="bg-amber-950/30 border border-amber-800/40 rounded-lg p-2.5 text-[11px] text-amber-300/90 flex items-start space-x-2">
                <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>
                  <strong>Safety Notice:</strong> Computer vision telemetry flags vehicular deformation and entrapment hazards only. ResQNet does not provide medical diagnosis.
                </span>
              </div>
            </div>
          </div>

          {/* Action button */}
          <div className="pt-4 border-t border-[#222B3D] flex justify-end">
            <button
              onClick={handleSubmit}
              className="flex items-center space-x-2 px-6 py-2.5 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-900/40 transition uppercase tracking-wider"
            >
              <Sparkles className="w-4 h-4" />
              <span>ANALYZE EMERGENCY WITH VISION</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
