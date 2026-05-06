import React from 'react';

const ErrorState = ({ message = 'Something went wrong', onRetry }) => (
  <div className="flex flex-col items-center justify-center py-16 text-center" data-testid="error-state">
    <div className="text-5xl mb-4">⚠️</div>
    <h3 className="text-lg font-semibold text-gray-300 mb-2">Oops!</h3>
    <p className="text-gray-500 mb-4 max-w-sm">{message}</p>
    {onRetry && (
      <button onClick={onRetry} className="btn-primary" data-testid="error-retry-button">
        Try Again
      </button>
    )}
  </div>
);

export default ErrorState;
