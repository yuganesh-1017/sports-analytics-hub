import React from 'react';

const InsightCard = ({ insights = [], loading = false }) => {
  if (loading) {
    return (
      <div className="card animate-pulse">
        <div className="h-4 bg-gray-800 rounded w-1/3 mb-3" />
        <div className="space-y-2">
          {[1, 2].map((i) => <div key={i} className="h-3 bg-gray-800 rounded" />)}
        </div>
      </div>
    );
  }

  if (!insights.length) return null;

  return (
    <div className="card border-yellow-500/30" data-testid="insight-card">
      <h3 className="text-sm font-semibold text-yellow-400 mb-3 flex items-center gap-2">
        🤖 AI Insights
      </h3>
      <ul className="space-y-2">
        {insights.map((insight, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
            <span className="text-yellow-400 mt-0.5">•</span>
            {insight}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InsightCard;
