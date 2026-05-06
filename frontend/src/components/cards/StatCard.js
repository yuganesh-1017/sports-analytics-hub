import React from 'react';

const StatCard = ({ label, value, icon, highlight = false }) => (
  <div className={`card flex flex-col gap-1 ${highlight ? 'border-red-500' : ''}`} data-testid="stat-card">
    <div className="flex items-center gap-2">
      {icon && <span className="text-lg">{icon}</span>}
      <span className="stat-label">{label}</span>
    </div>
    <span className={`stat-value ${highlight ? 'text-red-400' : ''}`}>{value ?? '—'}</span>
  </div>
);

export default StatCard;
