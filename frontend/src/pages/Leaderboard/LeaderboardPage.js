import React, { useState } from 'react';
import SportToggle from '../../components/common/SportToggle';
import ErrorState from '../../components/common/ErrorState';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import useFetch from '../../hooks/useFetch';
import { getLeaderboard } from '../../services/api';

const CRICKET_CATEGORIES = [
  { key: 'runs', label: 'Runs' },
  { key: 'average', label: 'Average' },
  { key: 'strikeRate', label: 'Strike Rate' },
  { key: 'wickets', label: 'Wickets' },
  { key: 'centuries', label: 'Centuries' },
];

const FOOTBALL_CATEGORIES = [
  { key: 'goals', label: 'Goals' },
  { key: 'assists', label: 'Assists' },
  { key: 'rating', label: 'Rating' },
  { key: 'passAccuracy', label: 'Pass Acc' },
];

const rankColors = ['text-yellow-400', 'text-gray-300', 'text-orange-400'];
const rankIcons = ['🥇', '🥈', '🥉'];

const LeaderboardPage = () => {
  const [sport, setSport] = useState('cricket');
  const [category, setCategory] = useState('runs');

  const categories = sport === 'cricket' ? CRICKET_CATEGORIES : FOOTBALL_CATEGORIES;

  const { data: leaderboard, loading, error, refetch } = useFetch(
    () => getLeaderboard({ sport, category, limit: 20 }),
    [sport, category]
  );

  const handleSportChange = (s) => {
    setSport(s);
    setCategory(s === 'cricket' ? 'runs' : 'goals');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">🏆 Leaderboard</h1>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="w-full sm:w-48">
          <SportToggle value={sport} onChange={handleSportChange} />
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              data-testid={`leaderboard-category-${cat.key}`}
              className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                category === cat.key
                  ? 'bg-red-500 text-white'
                  : 'bg-gray-800 text-gray-400 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : loading ? (
        <div className="space-y-3">
          {Array(10).fill(0).map((_, i) => <CardSkeleton key={i} />)}
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-left">
                <th className="py-3 px-4 w-12">#</th>
                <th className="py-3 px-4">Player</th>
                <th className="py-3 px-4">Country</th>
                <th className="py-3 px-4">Team</th>
                <th className="py-3 px-4 text-right">
                  {categories.find((c) => c.key === category)?.label}
                </th>
              </tr>
            </thead>
            <tbody>
              {leaderboard?.map((player) => (
                <tr
                  key={player._id}
                  className="border-b border-gray-800/50 hover:bg-gray-800/30 transition-colors"
                  data-testid={`leaderboard-row-${player._id}`}
                >
                  <td className="py-3 px-4">
                    {player.rank <= 3 ? (
                      <span className="text-lg">{rankIcons[player.rank - 1]}</span>
                    ) : (
                      <span className={`font-bold ${rankColors[player.rank - 1] || 'text-gray-400'}`}>
                        {player.rank}
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 font-medium text-white">{player.name}</td>
                  <td className="py-3 px-4 text-gray-400">{player.country}</td>
                  <td className="py-3 px-4 text-gray-400">{player.team || '—'}</td>
                  <td className="py-3 px-4 text-right font-bold text-red-400">
                    {player.displayStat?.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LeaderboardPage;
