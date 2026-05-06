import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import HomePage from './pages/Home/HomePage';
import PlayerComparisonPage from './pages/PlayerComparison/PlayerComparisonPage';
import TeamAnalysisPage from './pages/TeamAnalysis/TeamAnalysisPage';
import DashboardPage from './pages/Dashboard/DashboardPage';
import LeaderboardPage from './pages/Leaderboard/LeaderboardPage';
import AboutPage from './pages/About/AboutPage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-950">
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/compare/players" element={<PlayerComparisonPage />} />
            <Route path="/teams" element={<TeamAnalysisPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </Layout>
      </div>
    </Router>
  );
}

export default App;
