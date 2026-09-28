import React, { useEffect, useRef } from 'react';
import { 
  Search, 
  X, 
  Flame, 
  Truck, 
  Building2, 
  MapPin, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { useResQStore } from '../../store/useResQStore';

export const SearchModal: React.FC = () => {
  const {
    isSearchModalOpen,
    setIsSearchModalOpen,
    searchQuery,
    setSearchQuery,
    incidents,
    resolvedIncidents,
    units,
    hospitals,
    setSelectedIncidentId,
    setSelectedUnitId,
    setActiveScreen,
  } = useResQStore();

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchModalOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isSearchModalOpen]);

  // Handle keyboard shortcut Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(!isSearchModalOpen);
      }
      if (e.key === 'Escape' && isSearchModalOpen) {
        setIsSearchModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchModalOpen, setIsSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const query = searchQuery.trim().toLowerCase();

  // Search through all entities
  const matchingIncidents = [...incidents, ...resolvedIncidents].filter(
    (i) => i.id.toLowerCase().includes(query) || 
           i.type.toLowerCase().includes(query) || 
           i.location.toLowerCase().includes(query)
  );

  const matchingUnits = units.filter(
    (u) => u.id.toLowerCase().includes(query) || 
           u.callsign.toLowerCase().includes(query) || 
           u.type.toLowerCase().includes(query) ||
           u.locationName.toLowerCase().includes(query)
  );

  const matchingHospitals = hospitals.filter(
    (h) => h.id.toLowerCase().includes(query) || 
           h.name.toLowerCase().includes(query)
  );

  const hasResults = matchingIncidents.length > 0 || matchingUnits.length > 0 || matchingHospitals.length > 0;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 sm:p-6 md:p-20 flex items-start justify-center">
      <div 
        onClick={() => setIsSearchModalOpen(false)}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      <div className="relative w-full max-w-2xl bg-[#0F1420] border border-[#2B3A52] rounded-xl shadow-2xl overflow-hidden z-10 text-white">
        {/* Search Input Bar */}
        <div className="flex items-center px-4 py-3.5 border-b border-[#242E44] bg-[#141A28]">
          <Search className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Incident ID (INC-2048), Unit (A12, P04), Hospital (Metro Care), Location (NH-48)..."
            className="w-full bg-transparent text-sm text-gray-100 placeholder-gray-500 focus:outline-none font-sans"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="text-gray-400 hover:text-white mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block bg-[#1E273A] text-gray-400 font-mono text-[10px] px-2 py-0.5 rounded border border-[#2C3952]">
            ESC
          </kbd>
        </div>

        {/* Results Container */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
          {!query ? (
            <div className="py-6 text-center text-gray-400 text-xs">
              <span className="block font-semibold mb-1 text-gray-300">Quick Search Suggestions:</span>
              <div className="flex flex-wrap justify-center gap-2 mt-3">
                {['INC-2048', 'A12', 'Metro Care', 'NH-48', 'P04', 'Central Trauma Center'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setSearchQuery(tag)}
                    className="bg-[#182133] hover:bg-[#202C44] text-blue-300 text-xs px-2.5 py-1 rounded-md border border-[#273652] transition"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : !hasResults ? (
            <div className="py-8 text-center text-gray-400 text-xs">
              No matching incidents, response units, or hospitals found for "{searchQuery}".
            </div>
          ) : (
            <>
              {/* Incidents */}
              {matchingIncidents.length > 0 && (
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2 flex items-center space-x-1.5">
                    <Flame className="w-3.5 h-3.5 text-red-400" />
                    <span>Incidents ({matchingIncidents.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingIncidents.map((inc) => (
                      <div
                        key={inc.id}
                        onClick={() => {
                          setSelectedIncidentId(inc.id);
                          setActiveScreen(inc.status === 'RESOLVED' ? 'history' : 'live-response');
                          setIsSearchModalOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-[#141A28] hover:bg-[#1D263B] border border-[#242E44] cursor-pointer transition group"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="font-mono text-xs font-bold text-red-400">{inc.id}</span>
                          <div>
                            <div className="text-xs font-medium text-gray-200 group-hover:text-blue-300 transition">
                              {inc.type} &bull; <span className="text-gray-400">{inc.location}</span>
                            </div>
                            <div className="text-[10px] text-gray-500 font-mono">
                              Status: {inc.status} | Severity: {inc.severity}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-white transition" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Units */}
              {matchingUnits.length > 0 && (
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2 flex items-center space-x-1.5">
                    <Truck className="w-3.5 h-3.5 text-blue-400" />
                    <span>Response Units ({matchingUnits.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingUnits.map((unit) => (
                      <div
                        key={unit.id}
                        onClick={() => {
                          setSelectedUnitId(unit.id);
                          setIsSearchModalOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-[#141A28] hover:bg-[#1D263B] border border-[#242E44] cursor-pointer transition group"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="font-mono text-xs font-bold text-blue-400">{unit.id}</span>
                          <div>
                            <div className="text-xs font-medium text-gray-200 group-hover:text-blue-300 transition">
                              {unit.callsign}
                            </div>
                            <div className="text-[10px] text-gray-500 font-mono">
                              Status: {unit.status} | Loc: {unit.locationName}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-white transition" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Hospitals */}
              {matchingHospitals.length > 0 && (
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-wider text-gray-400 mb-2 flex items-center space-x-1.5">
                    <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Hospital Facilities ({matchingHospitals.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchingHospitals.map((hosp) => (
                      <div
                        key={hosp.id}
                        onClick={() => {
                          setActiveScreen('hospitals');
                          setIsSearchModalOpen(false);
                        }}
                        className="flex items-center justify-between p-2.5 rounded-lg bg-[#141A28] hover:bg-[#1D263B] border border-[#242E44] cursor-pointer transition group"
                      >
                        <div className="flex items-center space-x-3">
                          <span className="font-mono text-xs font-bold text-emerald-400">{hosp.id}</span>
                          <div>
                            <div className="text-xs font-medium text-gray-200 group-hover:text-emerald-300 transition">
                              {hosp.name}
                            </div>
                            <div className="text-[10px] text-gray-500 font-mono">
                              ICU: {hosp.icuBedsAvailable} beds free &bull; Status: {hosp.emergencyStatus}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-white transition" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-[#121724] border-t border-[#242E44] flex items-center justify-between text-[11px] text-gray-400">
          <span>Search indexing: Incidents, Fleet, Facilities, Locations</span>
          <button 
            onClick={() => setIsSearchModalOpen(false)}
            className="hover:text-white"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
