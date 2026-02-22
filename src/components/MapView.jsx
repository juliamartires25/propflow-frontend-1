import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const bandColour = (band) => {
  const colours = {G:'#ef4444', F:'#f97316', E:'#eab308', 
                   D:'#84cc16', C:'#22c55e', B:'#06b6d4', A:'#6366f1'};
  return colours[band] || '#94a3b8';
};

export default function MapView({ data, onSelectProperty }) {
  const centre = [51.5074, -0.1278]; // London default

  return (
    <MapContainer
      center={centre}
      zoom={14}
      className="h-full w-full"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='© OpenStreetMap contributors'
      />

      {data?.top_properties?.map((prop, i) => (
        prop.lat && prop.lng ? (
          <CircleMarker
            key={i}
            center={[prop.lat, prop.lng]}
            radius={12}
            fillColor={bandColour(prop.epc_band)}
            color="white"
            weight={2}
            fillOpacity={0.85}
            eventHandlers={{ click: () => onSelectProperty(prop) }}
          >
            <Popup>
              <strong>{prop.address}</strong><br/>
              EPC Band: <strong>{prop.epc_band}</strong>
            </Popup>
          </CircleMarker>
        ) : null
      ))}
    </MapContainer>
  );
}
