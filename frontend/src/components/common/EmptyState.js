import React from 'react';

const EmptyState = ({ icon = '🔍', title = 'No results found', message = '' }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center" data-testid="empty-state">
    <div className="text-5xl mb-4">{icon}</div>
    <h3 className="text-lg font-semibold text-gray-300 mb-2">{title}</h3>
    {message && <p className="text-gray-500 max-w-sm">{message}</p>}
  </div>
);

export default EmptyState;
