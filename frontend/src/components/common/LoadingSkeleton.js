import React from 'react';

const LoadingSkeleton = ({ rows = 3, className = '' }) => (
  <div className={`animate-pulse space-y-3 ${className}`} data-testid="loading-skeleton">
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="h-4 bg-gray-800 rounded w-full" style={{ width: `${100 - i * 10}%` }} />
    ))}
  </div>
);

export const CardSkeleton = () => (
  <div className="card animate-pulse" data-testid="card-skeleton">
    <div className="h-4 bg-gray-800 rounded w-3/4 mb-3" />
    <div className="h-3 bg-gray-800 rounded w-1/2 mb-2" />
    <div className="h-3 bg-gray-800 rounded w-2/3" />
  </div>
);

export default LoadingSkeleton;
