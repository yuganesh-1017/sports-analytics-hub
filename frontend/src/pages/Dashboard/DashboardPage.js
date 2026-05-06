import React, { useState } from 'react';
import SportToggle from '../../components/common/SportToggle';
import LineChartComponent from '../../components/charts/LineChartComponent';
import BarChartComponent from '../../components/charts/BarChartComponent';
import StatCard from '../../components/cards/StatCard';
import ErrorState from '../../components/common/ErrorState';
import useFetch from '../../hooks/useFetch';
import { getPlayers, getTeams, getTopPerformers } from '../../services/api';

const DashboardPage = () => {
  const [sport, setSport] = useState('cricket');
  const [filter, setFilter] = useState({ season: '', tournament: '' });

  const { data: players, loading: pLoading, error: pError } = useFetch(
    () => getPlayers({ sport }),
    [sport]
  );

  const { data: teams, loading: tLoading } = useFetch(
    () => getTeams({ sport }),
    [sport]
  );

  const { data: topPerformers } = useFetch(
    () => getTopPerformers(sport),
    [sport]
  );

  const isCricket = sport === 'cricket';

  // Build trend data from players' season stats
  const trendData = (() => {
    if (!players?.length) return [];
    const top5 = players.slice(0, 5);
    const seasons = ['2022', '2023', '2024'];
    return seasons.map((season) => {
      const entry = { season };
      top5.forEach((p) => {
        const s = p.seasonStats?.find((ss) => ss.season === season || ss.season.startsWith(season));
        entry[p.name] = isCricket
          ? s?.cricketStats?.runs || 0
          : s?.footballStats?.goals || 0;
      });
      return entry;
    });
  })();

  const trendLines = players?.slice(0, 5).map((p) => ({ key: p.name, label: p.name })) || [];

  // Team win % bar chart
  const teamBarData = teams?.slice(0, 8).map((t) => ({
    name: t.shortName || t.name.slice(0, 6),
    'Win %': t.winPercentage,
  })) || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">📊 Analytics Dashboard</h1>
        <div className="w-48">
          <SportToggle value={sport} onChange={setSport} />
        </div>
      </div>

      {pError && <ErrorState message={pError} />}

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          label={isCricket ? 'Top Scorer' : 'Top Scorer'}
          value={topPerformers?.topScorer?.name || '—'}
          icon={isCricket ? '🏏' : '⚽'}
        />
        <StatCard
          label={isCricket ? 'Best Average' : 'Best Rating'}
          value={topPerformers?.topAverage?.name || '—'}
          icon="📈"
        />
        <StatCard
          label={isCricket ? 'Top Wicket Taker' : 'Top Assist'}
          value={topPerformers?.topWickets?.name || '—'}
          icon={isCricket ? '🎯' : '🎯'}
        />
        <StatCard
          label="Total Players"
          value={players?.length || 0}
          icon="👤"
        />
      </div>

      {/* Charts */}
      {!pLoading && trendData.length > 0 && (
        <LineChartComponent
          data={trendData}
          lines={trendLines}
          title={`Top Players — ${isCricket ? 'Runs' : 'Goals'} by Season`}
        />
      )}

      {!tLoading && teamBarData.length > 0 && (
        <BarChartComponent
          data={teamBarData}
          bars={[{ key: 'Win %', label: 'Win %', color: '#EF4444' }]}
          title="Team Win Percentages"
        />
      )}

      {/* Player stats table */}
      {!pLoading && players?.length > 0 && (
        <div className="card overflow-x-auto">
          <h3 className="text-sm font-semibold text-gray-300 mb-4">Player Stats Overview</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800 text-gray-400 text-left">
                <th className="py-2 pr-4">Player</th>
                <th className="py-2 pr-4">Country</th>
                <th className="py-2 pr-4">Role</th>
                {isCricket ? (
                  <>
                    <th className="py-2 pr-4">Runs</th>
                    <th className="py-2 pr-4">Avg</th>
                    <th className="py-2">SR</th>
                  </>
                ) : (
                  <>
                    <th className="py-2 pr-4">Goals</th>
                    <th className="py-2 pr-4">Assists</th>
                    <th className="py-2">Rating</th>
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {players.map((p) => (
                <tr key={p._id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="py-2 pr-4 font-medium text-white">{p.name}</td>
                  <td className="py-2 pr-4 text-gray-400">{p.country}</td>
                  <td className="py-2 pr-4 text-gray-400 capitalize">{p.role}</td>
                  {isCricket ? (
                    <>
                      <td className="py-2 pr-4 text-white">{p.cricketStats?.runs?.toLocaleString()}</td>
                      <td className="py-2 pr-4 text-white">{p.cricketStats?.battingAverage}</td>
                      <td className="py-2 text-white">{p.cricketStats?.strikeRate}</td>
                    </>
                  ) : (
                    <>
                      <td className="py-2 pr-4 text-white">{p.footballStats?.goals}</td>
                      <td className="py-2 pr-4 text-white">{p.footballStats?.assists}</td>
                      <td className="py-2 text-white">{p.footballStats?.rating}</td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
