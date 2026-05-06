import React from 'react';

const AboutPage = () => (
  <div className="max-w-3xl mx-auto space-y-8">
    <div className="text-center py-8">
      <div className="text-6xl mb-4">⚡</div>
      <h1 className="text-3xl font-bold text-white mb-3">Sports Analytics Hub</h1>
      <p className="text-gray-400 text-lg">Cricket & Football Analytics Platform</p>
    </div>

    <div className="card">
      <h2 className="text-lg font-semibold text-white mb-4">About This Project</h2>
      <p className="text-gray-400 leading-relaxed">
        Sports Analytics Hub is a full-stack web application that provides deep analytics,
        player and team comparisons, performance dashboards, leaderboards, and match predictions
        for both Cricket and Football. Built with a modern dark-mode UI and real-time data visualization.
      </p>
    </div>

    <div className="card">
      <h2 className="text-lg font-semibold text-white mb-4">✨ Features</h2>
      <ul className="space-y-2 text-gray-400">
        {[
          '⚡ Side-by-side player & team comparison with charts',
          '📊 Performance analytics dashboard with trend analysis',
          '🏆 Rankings & leaderboards by sport, season, and category',
          '🤖 Rule-based AI insights for players and teams',
          '🎯 Match win probability prediction',
          '📺 Live match tracking (placeholder UI)',
          '❤️ Save favorites to local storage',
          '🔗 Share comparisons via URL',
        ].map((f) => (
          <li key={f} className="flex items-start gap-2">
            <span className="mt-0.5">{f.slice(0, 2)}</span>
            <span>{f.slice(2)}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="card">
      <h2 className="text-lg font-semibold text-white mb-4">🛠️ Tech Stack</h2>
      <div className="grid grid-cols-2 gap-4">
        {[
          { layer: 'Frontend', tech: 'React 18 + React Router v6' },
          { layer: 'Styling', tech: 'Tailwind CSS (dark mode)' },
          { layer: 'Charts', tech: 'Recharts' },
          { layer: 'Backend', tech: 'Node.js + Express' },
          { layer: 'Database', tech: 'MongoDB + Mongoose' },
          { layer: 'HTTP Client', tech: 'Axios' },
        ].map((item) => (
          <div key={item.layer} className="bg-gray-800 rounded-lg p-3">
            <div className="text-xs text-gray-400 mb-1">{item.layer}</div>
            <div className="text-sm font-medium text-white">{item.tech}</div>
          </div>
        ))}
      </div>
    </div>

    <div className="card">
      <h2 className="text-lg font-semibold text-white mb-4">📡 Data Sources</h2>
      <p className="text-gray-400 text-sm">
        This application uses comprehensive mock data for Cricket and Football players and teams.
        The backend is designed to integrate with CricAPI and API-Football when API keys are provided.
        All data is stored in MongoDB and served via a REST API.
      </p>
    </div>
  </div>
);

export default AboutPage;
