import React from 'react';
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#EF4444', '#3B82F6', '#10B981', '#F59E0B'];

const RadarChartComponent = ({ data, players, title }) => (
  <div className="card" data-testid="radar-chart">
    {title && <h3 className="text-sm font-semibold text-gray-300 mb-4">{title}</h3>}
    <ResponsiveContainer width="100%" height={300}>
      <RadarChart data={data}>
        <PolarGrid stroke="#374151" />
        <PolarAngleAxis dataKey="stat" tick={{ fill: '#9CA3AF', fontSize: 11 }} />
        <PolarRadiusAxis tick={{ fill: '#6B7280', fontSize: 10 }} />
        <Tooltip
          contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '8px' }}
        />
        {players.map((player, i) => (
          <Radar
            key={player.key}
            name={player.name}
            dataKey={player.key}
            stroke={COLORS[i % COLORS.length]}
            fill={COLORS[i % COLORS.length]}
            fillOpacity={0.15}
          />
        ))}
        <Legend wrapperStyle={{ color: '#9CA3AF', fontSize: 12 }} />
      </RadarChart>
    </ResponsiveContainer>
  </div>
);

export default RadarChartComponent;
