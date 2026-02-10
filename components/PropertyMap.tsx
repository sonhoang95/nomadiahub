'use client';

import { useState } from 'react';
import { HospitalProximity } from '@/lib/types';
import { MapPin, Building2, ExternalLink } from 'lucide-react';

interface PropertyMapProps {
  latitude: number;
  longitude: number;
  hospitals: HospitalProximity[];
  address: string;
}

export function PropertyMap({ latitude, longitude, hospitals, address }: PropertyMapProps) {
  const [selectedHospital, setSelectedHospital] = useState<HospitalProximity | null>(null);

  const mapboxToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

  // Create markers for static map
  const propertyMarker = `pin-l-home+10b981(${longitude},${latitude})`;
  const hospitalMarkers = hospitals
    .map((h, i) => `pin-s-hospital+3b82f6(${h.hospital.longitude},${h.hospital.latitude})`)
    .join(',');

  // Calculate center and zoom
  const allPoints = [
    { lat: latitude, lng: longitude },
    ...hospitals.map(h => ({ lat: h.hospital.latitude, lng: h.hospital.longitude }))
  ];

  const centerLat = allPoints.reduce((sum, p) => sum + p.lat, 0) / allPoints.length;
  const centerLng = allPoints.reduce((sum, p) => sum + p.lng, 0) / allPoints.length;

  // Static map URL
  const staticMapUrl = mapboxToken
    ? `https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/${hospitalMarkers},${propertyMarker}/${centerLng},${centerLat},10.5,0/800x400@2x?access_token=${mapboxToken}`
    : null;

  // Google Maps link for directions
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

  return (
    <div className="space-y-4">
      {/* Map Image */}
      <div className="relative w-full h-[400px] rounded-xl overflow-hidden bg-gray-800">
        {staticMapUrl ? (
          <img
            src={staticMapUrl}
            alt={`Map showing ${address} and nearby hospitals`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <p className="text-gray-500">Map unavailable (Mapbox token not configured)</p>
          </div>
        )}

        {/* Legend */}
        <div className="absolute top-4 left-4 bg-gray-900/90 backdrop-blur-sm p-3 rounded-lg border border-gray-700">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-gray-300">Property</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <span className="text-gray-300">Hospital</span>
            </div>
          </div>
        </div>

        {/* Open in Google Maps */}
        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute bottom-4 right-4 bg-gray-900/90 backdrop-blur-sm px-3 py-2 rounded-lg border border-gray-700 text-sm text-gray-300 hover:text-white transition-colors flex items-center gap-2"
        >
          <ExternalLink className="w-4 h-4" />
          Open in Maps
        </a>
      </div>

      {/* Hospital List */}
      <div className="grid gap-2">
        {hospitals.map((item, index) => (
          <button
            key={index}
            onClick={() => setSelectedHospital(
              selectedHospital?.hospital.name === item.hospital.name ? null : item
            )}
            className={`
              w-full p-4 rounded-lg border text-left transition-all
              ${selectedHospital?.hospital.name === item.hospital.name
                ? 'bg-blue-500/10 border-blue-500/50'
                : 'bg-gray-800/50 border-gray-700/50 hover:bg-gray-800'
              }
            `}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`
                  p-2 rounded-full
                  ${selectedHospital?.hospital.name === item.hospital.name
                    ? 'bg-blue-500/20'
                    : 'bg-gray-700'
                  }
                `}>
                  <Building2 className={`w-4 h-4 ${
                    selectedHospital?.hospital.name === item.hospital.name
                      ? 'text-blue-400'
                      : 'text-gray-400'
                  }`} />
                </div>
                <div>
                  <p className="font-medium text-white">{item.hospital.name}</p>
                  <p className="text-sm text-gray-500 capitalize">{item.hospital.type}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${
                  item.distanceMiles <= 3 ? 'text-emerald-400' :
                  item.distanceMiles <= 5 ? 'text-yellow-400' : 'text-gray-400'
                }`}>
                  {item.distanceMiles.toFixed(1)} mi
                </p>
              </div>
            </div>
            {selectedHospital?.hospital.name === item.hospital.name && (
              <div className="mt-3 pt-3 border-t border-gray-700">
                <p className="text-sm text-gray-400">{item.hospital.address}</p>
                <a
                  href={`https://www.google.com/maps/dir/${latitude},${longitude}/${item.hospital.latitude},${item.hospital.longitude}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-2 text-sm text-blue-400 hover:text-blue-300"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink className="w-3 h-3" />
                  Get Directions
                </a>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
