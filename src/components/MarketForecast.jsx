import { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { MapPin } from 'lucide-react';

const rentTrend = [
  { month: 'Jan', office: 42, retail: 38, industrial: 28 },
  { month: 'Feb', office: 43, retail: 37, industrial: 29 },
  { month: 'Mar', office: 44, retail: 39, industrial: 29 },
  { month: 'Apr', office: 45, retail: 40, industrial: 30 },
  { month: 'May', office: 46, retail: 41, industrial: 31 },
  { month: 'Jun', office: 47, retail: 42, industrial: 32 },
];

const vacancyData = [
  { area: 'CBD', rate: 8.2 },
  { area: 'Midtown', rate: 12.5 },
  { area: 'Suburbs', rate: 6.1 },
  { area: 'Industrial', rate: 4.3 },
  { area: 'Retail', rate: 9.8 },
];

const mapMarkers = [
  { id: 1, name: 'Downtown Tower', x: 35, y: 40, yield: '6.8%', risk: 'low' },
  { id: 2, name: 'Harbor Plaza', x: 60, y: 55, yield: '5.2%', risk: 'medium' },
  { id: 3, name: 'Tech Park', x: 75, y: 30, yield: '7.4%', risk: 'low' },
  { id: 4, name: 'Westside Mall', x: 20, y: 65, yield: '4.9%', risk: 'high' },
];

export default function MarketForecast() {
  const [selectedMarker, setSelectedMarker] = useState(null);

  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card">
          <h3 className="mb-4 text-lg font-semibold text-navy-900">Rent Trends ($/sq ft)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={rentTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="office" stackId="1" stroke="#243b53" fill="#486581" fillOpacity={0.6} />
              <Area type="monotone" dataKey="retail" stackId="1" stroke="#2d6a4f" fill="#40916c" fillOpacity={0.6} />
              <Area type="monotone" dataKey="industrial" stackId="1" stroke="#627d98" fill="#9fb3c8" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card">
          <h3 className="mb-4 text-lg font-semibold text-navy-900">Vacancy Rates by Area (%)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={vacancyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="area" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar
                dataKey="rate"
                fill="#243b53"
                radius={[4, 4, 0, 0]}
                label={{ position: 'top', fontSize: 11 }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card">
        <h3 className="mb-4 text-lg font-semibold text-navy-900">Market Map</h3>
        <div className="relative map-grid h-80 overflow-hidden rounded-lg border border-gray-200 bg-navy-50">
          {mapMarkers.map((marker) => (
            <button
              key={marker.id}
              type="button"
              className="absolute -translate-x-1/2 -translate-y-1/2 transition-transform hover:scale-110"
              style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
              onClick={() => setSelectedMarker(marker)}
            >
              <MapPin
                className={`h-7 w-7 ${
                  marker.risk === 'high'
                    ? 'text-accent-red'
                    : marker.risk === 'medium'
                    ? 'text-yellow-500'
                    : 'text-accent-green'
                }`}
                fill="currentColor"
              />
            </button>
          ))}

          {selectedMarker && (
            <div className="absolute bottom-4 left-4 rounded-lg border border-gray-200 bg-white p-4 shadow-lg">
              <p className="text-sm font-semibold text-navy-800">{selectedMarker.name}</p>
              <p className="mt-1 text-xs text-gray-500">Yield: {selectedMarker.yield}</p>
              <span className={`mt-2 ${selectedMarker.risk === 'high' ? 'badge-red' : selectedMarker.risk === 'medium' ? 'badge-gray' : 'badge-green'}`}>
                {selectedMarker.risk} risk
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
