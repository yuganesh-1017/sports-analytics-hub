import React from 'react';

const SportToggle = ({ value, onChange }) => (
  <div className="flex bg-gray-800 rounded-lg p-1 gap-1" data-testid="sport-toggle">
    {['cricket', 'football'].map((sport) => (
      <button
        key={sport}
        onClick={() => onChange(sport)}
        data-testid={`sport-toggle-${sport}`}
        className={`flex-1 px-4 py-2 rounded-md text-sm font-medium capitalize transition-colors ${
          value === sport
            ? 'bg-red-500 text-white'
            : 'text-gray-400 hover:text-white'
        }`}
      >
        {sport === 'cricket' ? '🏏' : '⚽'} {sport}
      </button>
    ))}
  </div>
);

export default SportToggle;
