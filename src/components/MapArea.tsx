import React, { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useTowStore } from '@/store/towStore';
import { MapPin, Truck } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
}
const createCustomIcon = (color: string, isTruck = false) => {
  const iconMarkup = renderToStaticMarkup(
    <div style={{ color, transform: 'scale(1.2)' }}>
      {isTruck ? (
        <Truck size={32} fill={color} fillOpacity={0.2} strokeWidth={2.5} />
      ) : (
        <MapPin size={32} fill={color} fillOpacity={0.2} strokeWidth={2.5} />
      )}
    </div>
  );
  return L.divIcon({
    html: iconMarkup,
    className: 'custom-map-icon',
    iconSize: [32, 32],
    iconAnchor: [16, 32],
  });
};
export const MapArea: React.FC = () => {
  const pickup = useTowStore((s) => s.pickup);
  const dropoff = useTowStore((s) => s.dropoff);
  const currentRequest = useTowStore((s) => s.currentRequest);
  const driver = currentRequest?.driver;
  const defaultCenter: [number, number] = [5.6037, -0.1870]; // Accra
  const center = pickup ? ([pickup.lat, pickup.lng] as [number, number]) : defaultCenter;
  const pickupIcon = useMemo(() => createCustomIcon('#FFB020'), []);
  const dropoffIcon = useMemo(() => createCustomIcon('#1A1A1A'), []);
  const driverIcon = useMemo(() => createCustomIcon('#22c55e', true), []);
  return (
    <div className="absolute inset-0 z-0">
      <MapContainer
        center={center}
        zoom={14}
        className="h-full w-full"
        zoomControl={false}
        {...({} as any)} // Bypass strict props check for Leaflet version variations
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap'
          {...({} as any)}
        />
        {pickup && (
          <Marker 
            position={[pickup.lat, pickup.lng]} 
            icon={pickupIcon}
            {...({} as any)}
          />
        )}
        {dropoff && (
          <Marker 
            position={[dropoff.lat, dropoff.lng]} 
            icon={dropoffIcon}
            {...({} as any)}
          />
        )}
        {driver && driver.location && (
          <Marker 
            position={driver.location as [number, number]} 
            icon={driverIcon}
            {...({} as any)}
          />
        )}
        <MapUpdater center={center} />
      </MapContainer>
    </div>
  );
};