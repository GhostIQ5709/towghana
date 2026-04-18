import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useTowStore } from '@/store/towStore';
import { MapPin } from 'lucide-react';
import { renderToStaticMarkup } from 'react-dom/server';
function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}
const createCustomIcon = (color: string) => {
  const iconMarkup = renderToStaticMarkup(
    <div style={{ color }}>
      <MapPin size={32} fill={color} fillOpacity={0.2} />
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
  const driver = useTowStore((s) => s.driver);
  const defaultCenter: [number, number] = [5.6037, -0.1870]; // Accra
  const center = pickup ? ([pickup.lat, pickup.lng] as [number, number]) : defaultCenter;
  return (
    <div className="absolute inset-0 z-0">
      <MapContainer
        center={center}
        zoom={13}
        className="h-full w-full"
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {pickup && (
          <Marker position={[pickup.lat, pickup.lng]} icon={createCustomIcon('#FFB020')} />
        )}
        {dropoff && (
          <Marker position={[dropoff.lat, dropoff.lng]} icon={createCustomIcon('#1A1A1A')} />
        )}
        {driver && driver.location && (
          <Marker position={driver.location} icon={createCustomIcon('#22c55e')} />
        )}
        <MapUpdater center={center} />
      </MapContainer>
    </div>
  );
};