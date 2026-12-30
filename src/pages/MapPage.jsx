import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { places } from '../data/places.js';

const placeMap = Object.fromEntries(places.map((p) => [p.id, p]));

// 일정에 넣은 관광지를 지도에 표시합니다. 점을 누르면 몇 일차인지 보입니다.
export default function MapPage({ trip }) {
  const containerRef = useRef(null);
  const mapRef = useRef(null);
  const count = trip.dayPlans.flat().filter((id) => placeMap[id]).length;

  // 지도는 이 화면이 열릴 때 한 번 만듭니다.
  useEffect(() => {
    const map = L.map(containerRef.current).setView([36.2, 127.8], 7);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap',
    }).addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // 일정이 바뀌면 점을 다시 그립니다.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const layer = L.layerGroup().addTo(map);
    const points = [];
    trip.dayPlans.forEach((ids, dayIndex) => {
      ids
        .map((id) => placeMap[id])
        .filter(Boolean)
        .forEach((p) => {
          const latlng = [p.lat, p.lng];
          points.push(latlng);
          L.circleMarker(latlng, {
            radius: 9,
            color: '#fcc419',
            fillColor: '#5c1680',
            fillOpacity: 1,
            weight: 2,
          })
            .bindPopup(`<strong>${dayIndex + 1}일차</strong><br>${p.name}`)
            .addTo(layer);
        });
    });
    if (points.length > 0) map.fitBounds(points, { padding: [40, 40], maxZoom: 12 });
    return () => layer.remove();
  }, [trip.dayPlans]);

  return (
    <section className="page">
      <h2 className="section-title">지도 보기</h2>
      <div className="panel">
        <div ref={containerRef} className="map-box" />
        <p className="map-note">
          {count === 0
            ? '일정에 관광지를 넣으면 여기에 표시돼요.'
            : `관광지 ${count}곳을 표시하고 있어요. 점을 누르면 날짜를 볼 수 있어요.`}
        </p>
      </div>
    </section>
  );
}
