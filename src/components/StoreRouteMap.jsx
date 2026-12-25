import { useState } from 'react';

const STORE_LAT = 10.3224693;
const STORE_LNG = 123.9126626;
const STORE_EMBED_URL = `https://maps.google.com/maps?q=${STORE_LAT},${STORE_LNG}&z=17&output=embed`;

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function formatDistance(km) {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(km < 10 ? 1 : 0)} km`;
}

function formatDuration(minutes) {
  if (minutes < 60) {
    return `${Math.max(1, Math.round(minutes))} min`;
  }
  const hrs = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  return mins > 0 ? `${hrs} hr ${mins} min` : `${hrs} hr`;
}

export function StoreRouteMap({
  title = "Let's Relax Beauty Lounge Mabolo Map",
  mapHeightClass = 'min-h-[300px] lg:min-h-[360px]',
}) {
  const [status, setStatus] = useState('idle'); // 'idle' | 'locating' | 'ready' | 'error'
  const [userCoords, setUserCoords] = useState(null);
  const [routeInfo, setRouteInfo] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleLocateMe = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setStatus('error');
      setErrorMessage('Location is not supported by your browser.');
      return;
    }

    setStatus('locating');
    setErrorMessage('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const userLat = position.coords.latitude;
        const userLng = position.coords.longitude;
        setUserCoords({ lat: userLat, lng: userLng });

        // Instant Haversine baseline
        const straightKm = haversineKm(userLat, userLng, STORE_LAT, STORE_LNG);
        const fallbackInfo = {
          distanceKm: straightKm,
          durationMin: null,
          isRoadRoute: false,
        };
        setRouteInfo(fallbackInfo);
        setStatus('ready');

        // Upgrade with real road distance + driving ETA via public OSRM
        try {
          const controller = new AbortController();
          const timer = setTimeout(() => controller.abort(), 6000);
          const res = await fetch(
            `https://router.project-osrm.org/route/v1/driving/${userLng},${userLat};${STORE_LNG},${STORE_LAT}?overview=false`,
            { signal: controller.signal }
          );
          clearTimeout(timer);
          if (res.ok) {
            const data = await res.json();
            const route = data?.routes?.[0];
            if (route && typeof route.distance === 'number') {
              setRouteInfo({
                distanceKm: route.distance / 1000,
                durationMin:
                  typeof route.duration === 'number' ? route.duration / 60 : null,
                isRoadRoute: true,
              });
            }
          }
        } catch {
          // Keep the Haversine fallback silently if routing API is unreachable
        }
      },
      (err) => {
        setStatus('error');
        if (err.code === 1) {
          setErrorMessage(
            'Location permission was denied. Allow location access in your browser to see distance and route.'
          );
        } else if (err.code === 2) {
          setErrorMessage('Unable to detect your location right now. Please try again.');
        } else {
          setErrorMessage('Location request timed out. Please try again.');
        }
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
    );
  };

  const handleReset = () => {
    setStatus('idle');
    setUserCoords(null);
    setRouteInfo(null);
    setErrorMessage('');
  };

  const embedSrc = userCoords
    ? `https://maps.google.com/maps?saddr=${userCoords.lat},${userCoords.lng}&daddr=${STORE_LAT},${STORE_LNG}&output=embed`
    : STORE_EMBED_URL;

  const directionsUrl = userCoords
    ? `https://www.google.com/maps/dir/?api=1&origin=${userCoords.lat},${userCoords.lng}&destination=${STORE_LAT},${STORE_LNG}&travelmode=driving`
    : `https://www.google.com/maps/dir/?api=1&destination=${STORE_LAT},${STORE_LNG}&travelmode=driving`;

  return (
    <div className="flex flex-col h-full w-full border border-[#E2E5E1] rounded-[4px] overflow-hidden bg-white">
      {/* Interactive Route & Distance Bar */}
      <div className="px-4 py-3 bg-[#F5F6F4] border-b border-[#E2E5E1] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="material-symbols-outlined text-[20px] text-[#1F4B3E] shrink-0">
            {status === 'ready' ? 'directions' : 'my_location'}
          </span>

          {status === 'idle' && (
            <p className="text-[13px] text-[#474D48]">
              See how far you are from our <span className="font-semibold text-[#181A18]">Mabolo branch</span>
            </p>
          )}

          {status === 'locating' && (
            <p className="text-[13px] text-[#474D48]">Finding your location…</p>
          )}

          {status === 'ready' && routeInfo && (
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[13px]">
              <span className="font-display font-bold text-[15px] text-[#1F4B3E] tabular-nums">
                {formatDistance(routeInfo.distanceKm)} away
              </span>
              {routeInfo.durationMin !== null && (
                <span className="text-[#474D48] tabular-nums">
                  • ~{formatDuration(routeInfo.durationMin)} drive
                </span>
              )}
              {!routeInfo.isRoadRoute && (
                <span className="text-[#5A605B] text-[12px]">(straight-line distance)</span>
              )}
            </div>
          )}

          {status === 'error' && (
            <p className="text-[12.5px] text-[#B91C1C] leading-snug">{errorMessage}</p>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {status === 'ready' ? (
            <>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] text-white text-[12.5px] font-medium transition-colors"
              >
                <span className="material-symbols-outlined text-[15px]">near_me</span>
                <span>Directions</span>
              </a>
              <button
                type="button"
                onClick={handleReset}
                className="px-2.5 py-1.5 rounded-[4px] border border-[#D4D9D4] hover:border-[#181A18] bg-white text-[#181A18] text-[12.5px] font-medium transition-colors cursor-pointer"
              >
                Reset
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleLocateMe}
              disabled={status === 'locating'}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[4px] bg-[#1F4B3E] hover:bg-[#16372D] disabled:opacity-60 text-white text-[12.5px] font-medium transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[15px]">my_location</span>
              <span>{status === 'locating' ? 'Locating…' : 'Use my location'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Embedded Google Map (Store Pin -> Live Route from User Location) */}
      <div className={`relative flex-1 w-full bg-[#F5F6F4] ${mapHeightClass}`}>
        <iframe
          key={embedSrc}
          title={title}
          src={embedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full min-h-[300px] border-0 block"
        />
      </div>
    </div>
  );
}
