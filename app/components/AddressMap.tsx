
"use client";

import { useEffect, useMemo } from "react";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";

type AddressMapProps = {
  latitude: number | null;
  longitude: number | null;
  onChange: (latitude: number, longitude: number) => void;
};

const DEFAULT_POSITION: [number, number] = [35.6892, 51.389];

function MapClickHandler({
  onChange,
}: {
  onChange: (latitude: number, longitude: number) => void;
}) {
  useMapEvents({
    click(event) {
      onChange(event.latlng.lat, event.latlng.lng);
    },
  });

  return null;
}

function MapCenter({
  position,
}: {
  position: [number, number];
}) {
  const map = useMap();

  useEffect(() => {
    map.setView(position, map.getZoom());
  }, [map, position]);

  return null;
}

export default function AddressMap({
  latitude,
  longitude,
  onChange,
}: AddressMapProps) {
  const hasCoordinates =
    latitude !== null &&
    longitude !== null &&
    Number.isFinite(latitude) &&
    Number.isFinite(longitude);

  const position: [number, number] = hasCoordinates
    ? [latitude, longitude]
    : DEFAULT_POSITION;

  const markerIcon = useMemo(
    () =>
      L.divIcon({
        className: "address-map-marker-wrapper",
        html: '<div class="address-map-marker"></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      }),
    [],
  );

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-lg border">
        <MapContainer
          center={position}
          zoom={hasCoordinates ? 16 : 12}
          scrollWheelZoom
          className="h-87.5 w-full z-0"
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <MapClickHandler onChange={onChange} />
          <MapCenter position={position} />

          {hasCoordinates && (
            <Marker position={position} icon={markerIcon} />
          )}
        </MapContainer>
      </div>

      <p className="text-sm text-muted-foreground">
        برای مشخص کردن محل دقیق تحویل، روی نقطه موردنظر در نقشه کلیک کنید.
      </p>

      {hasCoordinates && (
        <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
          <span>عرض جغرافیایی: {latitude.toFixed(6)}</span>
          <span>طول جغرافیایی: {longitude.toFixed(6)}</span>
        </div>
      )}
    </div>
  );
}
