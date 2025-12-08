import React, { useEffect, useRef } from 'react';

// This is to satisfy TypeScript since L is from a script tag
declare var L: any;

interface MapProps {
    center: { lat: number, lng: number };
    touristLocation?: { lat: number, lng: number };
    touristStatus?: string;
    zones?: { center: [number, number], radius: number, name: string }[];
    zoom: number;
}

const statusColors = {
  safe: '#22c55e', // green
  alert: '#facc15', // yellow
  sos: '#ef4444' // red
};

const Map: React.FC<MapProps> = ({ center, touristLocation, touristStatus = 'safe', zones, zoom }) => {
    const mapContainer = useRef(null);
    const map = useRef(null);
    const touristMarker = useRef(null);

    useEffect(() => {
        if (map.current || !mapContainer.current) return; // Initialize map only once

        map.current = L.map(mapContainer.current).setView([center.lat, center.lng], zoom);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        }).addTo(map.current);

        // Draw zones
        if (zones) {
            zones.forEach(zone => {
                L.circle(zone.center, {
                    color: 'red',
                    fillColor: '#f03',
                    fillOpacity: 0.2,
                    radius: zone.radius
                }).addTo(map.current).bindPopup(zone.name);
            });
        }
    }, [center.lat, center.lng, zoom, zones]);

    // Update tourist marker
    useEffect(() => {
        if (!map.current || !touristLocation) return;
        
        const iconHtml = `<div style="background-color: ${statusColors[touristStatus]};" class="w-4 h-4 rounded-full border-2 border-white shadow-md"></div>`;
        const customIcon = L.divIcon({
            html: iconHtml,
            className: 'custom-div-icon',
            iconSize: [16, 16],
            iconAnchor: [8, 8]
        });

        if (touristMarker.current) {
            touristMarker.current.setLatLng([touristLocation.lat, touristLocation.lng]);
            touristMarker.current.setIcon(customIcon);
        } else {
            touristMarker.current = L.marker([touristLocation.lat, touristLocation.lng], { icon: customIcon }).addTo(map.current);
        }
        
        // Pan map to follow tourist
        map.current.panTo([touristLocation.lat, touristLocation.lng]);

    }, [touristLocation, touristStatus]);

    return <div id="map" ref={mapContainer} className="w-full h-full rounded-lg border border-slate-700" />;
};

export default Map;
