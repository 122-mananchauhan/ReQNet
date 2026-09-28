import L from 'leaflet';

export const createCustomIcon = (
  type: 'incident' | 'ambulance' | 'police' | 'rescue' | 'hospital',
  severity?: string,
  isCongested?: boolean
) => {
  let iconHtml = '';
  let className = 'custom-map-marker';

  if (type === 'incident') {
    const isCritical = severity === 'CRITICAL';
    iconHtml = `
      <div class="relative flex items-center justify-center">
        <div class="absolute w-8 h-8 rounded-full ${isCritical ? 'bg-red-500/30 animate-ping-slow' : 'bg-amber-500/30'}"></div>
        <div class="relative w-7 h-7 rounded-full ${isCritical ? 'bg-red-600' : 'bg-amber-600'} border-2 border-white shadow-lg flex items-center justify-center text-white text-xs font-bold">
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 9v4"/><path d="M12 17h.01"/><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
          </svg>
        </div>
      </div>
    `;
  } else if (type === 'ambulance') {
    iconHtml = `
      <div class="relative flex items-center justify-center">
        <div class="absolute w-7 h-7 rounded-full bg-blue-500/30 animate-pulse"></div>
        <div class="relative w-6 h-6 rounded-md bg-blue-600 border border-blue-300 shadow-lg flex items-center justify-center text-white text-[11px] font-bold">
          🚑
        </div>
      </div>
    `;
  } else if (type === 'police') {
    iconHtml = `
      <div class="relative flex items-center justify-center">
        <div class="relative w-6 h-6 rounded-md bg-indigo-700 border border-indigo-300 shadow-lg flex items-center justify-center text-white text-[11px] font-bold">
          👮
        </div>
      </div>
    `;
  } else if (type === 'rescue') {
    iconHtml = `
      <div class="relative flex items-center justify-center">
        <div class="relative w-6 h-6 rounded-md bg-orange-600 border border-orange-300 shadow-lg flex items-center justify-center text-white text-[11px] font-bold">
          🚒
        </div>
      </div>
    `;
  } else if (type === 'hospital') {
    iconHtml = `
      <div class="relative flex items-center justify-center">
        <div class="relative w-7 h-7 rounded-lg bg-emerald-700 border-2 border-emerald-300 shadow-lg flex items-center justify-center text-white font-bold text-xs">
          🏥
        </div>
      </div>
    `;
  }

  return L.divIcon({
    html: iconHtml,
    className: className,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -14],
  });
};
