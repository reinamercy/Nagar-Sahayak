'use client';

import React, { useState, useEffect, useRef, type ReactNode } from 'react';

type LeafletMap = any;

export default function AdminMapView() {
  const [selectedZone, setSelectedZone] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletMap | null>(null);

  const hotZones = [
    { id: 1, name: 'Downtown Area', incidents: 12, severity: 'High', lat: 28.7041, lng: 77.1025 },
    { id: 2, name: 'Residential Zone A', incidents: 8, severity: 'Medium', lat: 28.6139, lng: 77.2090 },
    { id: 3, name: 'Industrial District', incidents: 5, severity: 'Low', lat: 28.5355, lng: 77.3910 },
    { id: 4, name: 'Suburban Zone B', incidents: 15, severity: 'High', lat: 28.4595, lng: 77.0266 },
    { id: 5, name: 'Commercial Hub', incidents: 10, severity: 'Medium', lat: 28.6328, lng: 77.2197 },
  ];

  const defaultCenter: [number, number] = [28.6139, 77.2090];
  const defaultZoom = 12;

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Dynamically import leaflet on client side only
    (async () => {
      try {
        const L = await import('leaflet');
        const leaflet = L.default;
        
        // Import CSS
        await import('leaflet/dist/leaflet.css');

        // Initialize map
        const map = leaflet.map(mapRef.current).setView(defaultCenter, defaultZoom);
        
        // Add OpenStreetMap tiles
        leaflet.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 19,
        }).addTo(map);

        // Add markers for hot zones
        hotZones.forEach(zone => {
          const color = zone.severity === 'High' ? '#dc2626' : zone.severity === 'Medium' ? '#ea580c' : '#16a34a';
          
          leaflet.circleMarker([zone.lat, zone.lng], {
            radius: 8,
            fillColor: color,
            color: '#fff',
            weight: 2,
            opacity: 0.8,
            fillOpacity: 0.8,
          })
            .bindPopup(`<strong>${zone.name}</strong><br/>Incidents: ${zone.incidents}<br/>Severity: ${zone.severity}`)
            .addTo(map);
        });

        mapInstanceRef.current = map;
        setIsLoaded(true);

        return () => {
          // Cleanup on unmount
          if (map) {
            map.remove();
            mapInstanceRef.current = null;
          }
        };
      } catch (error) {
        console.error('Failed to load map:', error);
      }
    })();
  }, [hotZones, defaultCenter, defaultZoom]);

  const handleZoomIn = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomIn();
    }
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.zoomOut();
    }
  };

  const handleResetView = () => {
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView(defaultCenter, defaultZoom);
    }
  };

  return (
    <div className="p-8 h-screen flex flex-col">
      <h1 className="text-3xl font-bold mb-8 flex-shrink-0">Map View</h1>

      <div className="grid grid-cols-3 gap-8 flex-1 min-h-0">
        {/* Map Area */}
        <div className="col-span-2 flex flex-col min-h-0">
          <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col flex-1">
            {/* Map Container */}
            <div ref={mapRef} className="flex-1 w-full h-full" style={{ minHeight: 0 }} />

            {/* Map Controls */}
            <div className="p-4 border-t flex gap-2">
              <button
                onClick={handleZoomIn}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Zoom In
              </button>
              <button
                onClick={handleZoomOut}
                className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Zoom Out
              </button>
              <button
                onClick={handleResetView}
                className="px-4 py-2 bg-gray-300 text-gray-800 rounded hover:bg-gray-400"
              >
                Reset View
              </button>
            </div>
          </div>
        </div>

        {/* Filters & Hot Zones */}
        <div className="space-y-6 min-h-0 flex flex-col">
          {/* Filters */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h2 className="text-lg font-bold mb-4">Filters</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-semibold mb-2">Department</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded">
                  <option>All</option>
                  <option>Electricity</option>
                  <option>Water</option>
                  <option>Gas</option>
                  <option>Waste Management</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Status</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded">
                  <option>All</option>
                  <option>Submitted</option>
                  <option>In Review</option>
                  <option>Assigned</option>
                  <option>Resolved</option>
                </select>
              </div>
            </div>
          </div>

          {/* Hot Zones */}
          <div className="bg-white rounded-lg p-6 shadow-md">
            <h2 className="text-lg font-bold mb-4">Hot Zones</h2>
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {hotZones.map(zone => (
                <div
                  key={zone.id}
                  onClick={() => setSelectedZone(zone.name)}
                  className={`p-3 rounded-lg cursor-pointer transition-all ${
                    selectedZone === zone.name
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 hover:bg-gray-200'
                  }`}
                >
                  <div className="font-semibold text-sm">{zone.name}</div>
                  <div className="text-xs flex justify-between mt-1">
                    <span>{zone.incidents} incidents</span>
                    <span className={`px-2 py-1 rounded ${
                      zone.severity === 'High' ? 'bg-red-200' :
                      zone.severity === 'Medium' ? 'bg-yellow-200' :
                      'bg-green-200'
                    }`}>{zone.severity}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
