import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import { useResQStore } from '../../store/useResQStore';
import { createCustomIcon } from './mapIcons';
import { ROUTE_COORDINATES } from '../../data/mockData';
import { AlertTriangle, Clock, Navigation, CheckCircle2, Hospital as HospitalIcon, ShieldAlert } from 'lucide-react';

interface LiveMapProps {
  className?: string;
  focusIncidentId?: string;
  height?: string;
  interactive?: boolean;
}

// Controller to smoothly pan/zoom map when active route or incident changes
function MapViewUpdater({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom, { animate: true });
  }, [center, zoom, map]);
  return null;
}

export const LiveMap: React.FC<LiveMapProps> = ({
  className = '',
  focusIncidentId,
  height = '100%',
  interactive = true,
}) => {
  const { 
    incidents, 
    units, 
    hospitals, 
    currentActiveRoute, 
    trafficState, 
    hospitalFailureState, 
    liveEtaSeconds,
    setSelectedIncidentId,
    setSelectedUnitId,
    setActiveScreen 
  } = useResQStore();

  // Animated vehicle progress along the active route
  const [vehicleStep, setVehicleStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVehicleStep((prev) => (prev + 1) % 100);
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  const formatEta = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Determine current active route coordinates
  let activeRouteCoords: [number, number][] = ROUTE_COORDINATES.primary;
  if (currentActiveRoute === 'REROUTED') {
    activeRouteCoords = ROUTE_COORDINATES.rerouted;
  } else if (currentActiveRoute === 'H03_REROUTED') {
    activeRouteCoords = ROUTE_COORDINATES.routeToH03;
  }

  // Calculate animated position for A12 along its route
  const coordCount = activeRouteCoords.length;
  const currentIdx = Math.floor((vehicleStep / 100) * (coordCount - 1));
  const nextIdx = Math.min(currentIdx + 1, coordCount - 1);
  const fraction = ((vehicleStep / 100) * (coordCount - 1)) - currentIdx;
  
  const animatedA12Coords: [number, number] = [
    activeRouteCoords[currentIdx][0] + (activeRouteCoords[nextIdx][0] - activeRouteCoords[currentIdx][0]) * fraction,
    activeRouteCoords[currentIdx][1] + (activeRouteCoords[nextIdx][1] - activeRouteCoords[currentIdx][1]) * fraction,
  ];

  return (
    <div className={`relative w-full rounded-lg overflow-hidden border border-[#242E42] bg-[#0E131E] ${className}`} style={{ height }}>
      {/* Map Header Status Overlay */}
      <div className="absolute top-3 left-3 z-[1000] flex items-center space-x-2 bg-[#121722]/90 backdrop-blur-md px-3 py-1.5 rounded-md border border-[#2B3852] text-xs font-mono shadow-lg">
        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
        <span className="text-gray-300 font-medium">LIVE TELEMETRY:</span>
        <span className="text-emerald-400 font-bold">OSM CORRIDOR ACTIVE</span>
        <span className="text-gray-600">|</span>
        <span className="text-gray-400">GPS ACCURACY: &plusmn;1.4m</span>
      </div>

      {/* Traffic reroute visual indicator */}
      {trafficState.isCongested && (
        <div className="absolute top-3 right-3 z-[1000] flex items-center space-x-2 bg-red-950/90 text-red-300 border border-red-700/80 px-3 py-1.5 rounded-md text-xs font-semibold animate-pulse shadow-xl">
          <AlertTriangle className="w-4 h-4 text-red-400" />
          <span>NH-48 CONGESTION DETECTED</span>
        </div>
      )}

      {currentActiveRoute === 'REROUTED' && !trafficState.isCongested && (
        <div className="absolute top-3 right-3 z-[1000] flex items-center space-x-2 bg-emerald-950/90 text-emerald-300 border border-emerald-600/80 px-3 py-1.5 rounded-md text-xs font-semibold shadow-xl">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>AI GREEN EXPRESSWAY BYPASS ACTIVE (ETA: 4 MIN)</span>
        </div>
      )}

      {currentActiveRoute === 'H03_REROUTED' && (
        <div className="absolute top-3 right-3 z-[1000] flex items-center space-x-2 bg-cyan-950/90 text-cyan-300 border border-cyan-500/80 px-3 py-1.5 rounded-md text-xs font-semibold shadow-xl">
          <HospitalIcon className="w-4 h-4 text-cyan-400" />
          <span>DESTINATION REROUTED: CENTRAL TRAUMA (H03)</span>
        </div>
      )}

      <MapContainer
        center={[28.5520, 77.1500]}
        zoom={13}
        scrollWheelZoom={interactive}
        dragging={interactive}
        zoomControl={interactive}
        attributionControl={false}
        className="w-full h-full"
      >
        <TileLayer
          className="dark-tiles"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />

        {/* Primary Route Polyline */}
        {currentActiveRoute === 'PRIMARY' && (
          <Polyline
            positions={ROUTE_COORDINATES.primary}
            pathOptions={{
              color: '#3B82F6',
              weight: 5,
              opacity: 0.85,
              dashArray: '1, 8',
              lineCap: 'round',
            }}
          />
        )}

        {/* If Traffic is simulated: show congested segment in bright red */}
        {trafficState.isCongested && (
          <Polyline
            positions={ROUTE_COORDINATES.congestedSection}
            pathOptions={{
              color: '#EF4444',
              weight: 8,
              opacity: 0.95,
              dashArray: '8, 8',
            }}
          />
        )}

        {/* If Rerouted: show old congested route as faded red/gray, and new bypass in vivid Emerald */}
        {currentActiveRoute === 'REROUTED' && (
          <>
            <Polyline
              positions={ROUTE_COORDINATES.primary}
              pathOptions={{
                color: '#EF4444',
                weight: 3,
                opacity: 0.35,
                dashArray: '6, 6',
              }}
            />
            <Polyline
              positions={ROUTE_COORDINATES.rerouted}
              pathOptions={{
                color: '#10B981',
                weight: 5,
                opacity: 0.95,
              }}
            />
          </>
        )}

        {/* If Hospital Failed & Diverted to H03 */}
        {currentActiveRoute === 'H03_REROUTED' && (
          <Polyline
            positions={ROUTE_COORDINATES.routeToH03}
            pathOptions={{
              color: '#06B6D4',
              weight: 5,
              opacity: 0.95,
            }}
          />
        )}

        {/* Emergency Incident Markers */}
        {incidents.map((incident) => (
          <Marker
            key={incident.id}
            position={incident.coordinates}
            icon={createCustomIcon('incident', incident.severity)}
            eventHandlers={{
              click: () => {
                setSelectedIncidentId(incident.id);
              },
            }}
          >
            <Popup>
              <div className="p-3 w-56 text-white bg-[#141A26] rounded-md">
                <div className="flex items-center justify-between border-b border-[#2B3852] pb-1.5 mb-2">
                  <span className="font-mono font-bold text-xs text-red-400">{incident.id}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${incident.severity === 'CRITICAL' ? 'bg-red-950 text-red-300 border border-red-700' : 'bg-amber-950 text-amber-300 border border-amber-700'}`}>
                    {incident.severity}
                  </span>
                </div>
                <div className="font-semibold text-sm mb-1">{incident.type}</div>
                <div className="text-xs text-gray-300 flex items-center space-x-1 mb-1">
                  <Navigation className="w-3 h-3 text-gray-400" />
                  <span>{incident.location}</span>
                </div>
                <div className="text-xs text-amber-300 font-mono mb-2">
                  {incident.affectedCount} injured &bull; {incident.hazards[0] || 'Active Hazard'}
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-[#242E42]">
                  <span className="text-[11px] text-emerald-400 font-mono font-semibold">
                    Response Active
                  </span>
                  <button 
                    onClick={() => {
                      setSelectedIncidentId(incident.id);
                      setActiveScreen('live-response');
                    }}
                    className="text-[11px] bg-blue-600 hover:bg-blue-500 text-white px-2 py-0.5 rounded transition"
                  >
                    Track
                  </button>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Response Units Markers */}
        {units.map((unit) => {
          // If unit is A12 and actively responding, use animated position along route
          const position = (unit.id === 'A12' && unit.status === 'EN_ROUTE')
            ? animatedA12Coords
            : unit.coordinates;

          return (
            <Marker
              key={unit.id}
              position={position}
              icon={createCustomIcon(unit.type.toLowerCase() as any)}
              eventHandlers={{
                click: () => {
                  setSelectedUnitId(unit.id);
                },
              }}
            >
              <Popup>
                <div className="p-3 w-52 text-white bg-[#141A26] rounded-md">
                  <div className="flex items-center justify-between border-b border-[#2B3852] pb-1.5 mb-2">
                    <span className="font-mono font-bold text-xs text-blue-400">{unit.id}</span>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${unit.status === 'EN_ROUTE' ? 'bg-blue-950 text-blue-300 border border-blue-600' : unit.status === 'AVAILABLE' ? 'bg-emerald-950 text-emerald-300 border border-emerald-600' : 'bg-amber-950 text-amber-300'}`}>
                      {unit.status.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="font-semibold text-xs mb-1 text-gray-200">{unit.callsign.split('(')[0]}</div>
                  <div className="text-[11px] text-gray-400 mb-2">
                    Location: <span className="text-gray-200">{unit.locationName}</span>
                  </div>
                  {unit.status === 'EN_ROUTE' && (
                    <div className="bg-[#1C2433] p-1.5 rounded flex items-center justify-between font-mono text-xs text-blue-300 mb-2">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3 h-3 text-blue-400" />
                        <span>ETA:</span>
                      </span>
                      <span className="font-bold text-emerald-400">
                        {unit.id === 'A12' ? formatEta(liveEtaSeconds) : `${unit.etaMinutes}:00`}
                      </span>
                    </div>
                  )}
                  <button
                    onClick={() => setSelectedUnitId(unit.id)}
                    className="w-full text-center text-[11px] bg-[#222B3D] hover:bg-[#2C384E] text-blue-300 py-1 rounded transition border border-[#2F3D57]"
                  >
                    View Unit Telemetry &rarr;
                  </button>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* Hospital Markers */}
        {hospitals.map((hospital) => (
          <Marker
            key={hospital.id}
            position={hospital.coordinates}
            icon={createCustomIcon('hospital')}
            eventHandlers={{
              click: () => {
                // hospital clicked
              },
            }}
          >
            <Popup>
              <div className="p-3 w-56 text-white bg-[#141A26] rounded-md">
                <div className="flex items-center justify-between border-b border-[#2B3852] pb-1.5 mb-2">
                  <span className="font-mono font-bold text-xs text-emerald-400">{hospital.id}</span>
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${hospital.emergencyStatus === 'AVAILABLE' ? 'bg-emerald-950 text-emerald-300 border border-emerald-600' : hospital.emergencyStatus === 'HIGH_LOAD' ? 'bg-amber-950 text-amber-300 border border-amber-600' : 'bg-red-950 text-red-300 border border-red-600'}`}>
                    {hospital.emergencyStatus}
                  </span>
                </div>
                <div className="font-bold text-sm mb-1">{hospital.name}</div>
                <div className="text-xs text-gray-300 mb-2">
                  <div>Emergency: <span className="font-semibold text-emerald-400">{hospital.emergencyStatus === 'AVAILABLE' ? 'Available' : hospital.emergencyStatus}</span></div>
                  <div>ICU Beds: <span className="font-mono font-bold text-blue-300">{hospital.icuBedsAvailable} / {hospital.totalIcuBeds}</span></div>
                  <div>Trauma Center: <span className={hospital.traumaCenterAvailable ? 'text-emerald-400 font-medium' : 'text-red-400'}>{hospital.traumaCenterAvailable ? 'Available' : 'Full'}</span></div>
                </div>
                <div className="text-[11px] font-mono text-gray-400 border-t border-[#242E42] pt-1.5 flex justify-between">
                  <span>ETA from Incident:</span>
                  <span className="text-white font-bold">{hospital.etaMinutes} min</span>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};
