import React, { useState, useCallback } from 'react';
import SportToggle from '../../components/common/SportToggle';
import SearchBar from '../../components/common/SearchBar';
import PlayerCard from '../../components/cards/PlayerCard';
import InsightCard from '../../components/cards/InsightCard';
import BarChartComponent from '../../components/charts/BarChartComponent';
import RadarChartComponent from '../../components/charts/RadarChartComponent';
import ErrorState from '../../components/common/ErrorState';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import useFetch from '../../hooks/useFetch';
import { getPlayers, comparePlayers, getPlayerInsights } from '../../services/api';

const buildComparisonData = (players) => {
  if (!players?.length) return { bar: [], radar: [] };
  const isCricket = players[0].sport === 'cricket';

  if (isCricket) {
    const bar = [
      { name: 'Runs', ...Object.fromEntries(players.map((p) => [p.name, p.cricketStats?.runs || 0])) },
      { name: 'Avg', ...Object.fromEntries(players.map((p) => [p.name, p.cricketStats?.battingAverage || 0])) },
      { name: 'SR', ...Object.fromEntries(players.map((p) => [p.name, p.cricketStats?.strikeRate || 0])) },
      { name: '100s', ...Object.fromEntries(players.map((p) => [p.name, p.cricketStats?.centuries || 0])) },
    ];
    const radar = [
      { stat: 'Runs', ...Object.fromEntries(players.map((p) => [p.name, Math.min((p.cricketStats?.runs || 0) / 150, 100)])) },
      { stat: 'Average', ...Object.fromEntries(players.map((p) => [p.name, p.cricketStats?.battingAverage || 0])) },
      { stat: 'Strike Rate', ...Object.fromEntries(players.map((p) => [p.name, p.cricketStats?.strikeRate || 0])) },
      { stat: 'Centuries', ...Object.fromEntries(players.map((p) => [p.name, (p.cricketStats?.centuries || 0) * 3])) },
      { stat: 'Wickets', ...Object.fromEntries(players.map((p) => [p.name, p.cricketStats?.wickets || 0])) },
    ];
    return { bar, radar };
  } else {
    const bar = [
      { name: 'Goals', ...Object.fromEntries(players.map((p) => [p.name, p.footballStats?.goals || 0])) },
      { name: 'Assists', ...Object.fromEntries(players.map((p) => [p.name, p.footballStats?.assists || 0])) },
      { name: 'Rating', ...Object.fromEntries(players.map((p) => [p.name, p.footballStats?.rating || 0])) },
    ];
    const radar = [
      { stat: 'Goals', ...Object.fromEntries(players.map((p) => [p.name, p.footballStats?.goals || 0])) },
      { stat: 'Assists', ...Object.fromEntries(players.map((p) => [p.name, p.footballStats?.assists || 0])) },
      { stat: 'Pass Acc', ...Object.fromEntries(players.map((p) => [p.name, p.footballStats?.passAccuracy || 0])) },
      { stat: 'Rating', ...Object.fromEntries(players.map((p) => [p.name, (p.footballStats?.rating || 0) * 10])) },
      { stat: 'Matches', ...Object.fromEntries(players.map((p) => [p.name, p.footballStats?.matches || 0])) },
    ];
    return { bar, radar };
  }
};

const COLORS = ['#EF4444', '#3B82F6', '#10B981', '#F59E0B'];

const PlayerComparisonPage = () => {
  const [sport, setSport] = useState('cricket');
  const [search, setSearch] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [comparedPlayers, setComparedPlayers] = useState(null);
  const [comparing, setComparing] = useState(false);
  const [compareError, setCompareError] = useState(null);
  const [insights, setInsights] = useState([]);

  const { data: players, loading, error, refetch } = useFetch(
    () => getPlayers({ sport, search }),
    [sport, search]
  );

  const handleSearch = useCallback((val) => setSearch(val), []);

  const toggleSelect = (player) => {
    setSelectedIds((prev) =>
      prev.includes(player._id)
        ? prev.filter((id) => id !== player._id)
        : prev.length < 4 ? [...prev, player._id] : prev
    );
  };

  const handleCompare = async () => {
    if (selectedIds.length < 2) return;
    setComparing(true);
    setCompareError(null);
    try {
      const result = await comparePlayers(selectedIds);
      setComparedPlayers(result);
      const insightResults = await Promise.all(result.map((p) => getPlayerInsights(p._id).catch(() => [])));
      setInsights(insightResults.flat());
    } catch (err) {
      setCompareError(err.message);
    } finally {
      setComparing(false);
    }
  };

  const handleShare = () => {
    const url = `${window.location.origin}/compare/players?ids=${selectedIds.join(',')}`;
    navigator.clipboard.writeText(url);
    alert('Comparison link copied to clipboard!');
  };

  const { bar, radar } = buildComparisonData(comparedPlayers);
  const barLines = comparedPlayers?.map((p, i) => ({ key: p.name, label: p.name, color: COLORS[i] })) || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-white">⚡ Player Comparison</h1>
        {selectedIds.length >= 2 && (
          <div className="flex gap-2">
            <button onClick={handleShare} className="btn-secondary text-sm" data-testid="share-comparison-btn">
              🔗 Share
            </button>
            <button onClick={handleCompare} disabled={comparing} className="btn-primary text-sm" data-testid="compare-btn">
              {comparing ? 'Comparing...' : `Compare (${selectedIds.length})`}
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="w-full sm:w-48">
          <SportToggle value={sport} onChange={(s) => { setSport(s); setSelectedIds([]); setComparedPlayers(null); }} />
        </div>
        <div className="flex-1">
          <SearchBar onSearch={handleSearch} placeholder="Search players..." />
        </div>
      </div>

      <p className="text-sm text-gray-400">
        Select 2–4 players to compare. {selectedIds.length > 0 && <span className="text-red-400">{selectedIds.length} selected</span>}
      </p>

      {error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {loading
            ? Array(8).fill(0).map((_, i) => <CardSkeleton key={i} />)
            : players?.map((p) => (
                <PlayerCard
                  key={p._id}
                  player={p}
                  onClick={toggleSelect}
                  selected={selectedIds.includes(p._id)}
                />
              ))
          }
        </div>
      )}

      {compareError && <ErrorState message={compareError} />}

      {comparedPlayers && (
        <div className="space-y-6 mt-6">
          <h2 className="text-lg font-semibold text-white border-t border-gray-800 pt-6">📊 Comparison Results</h2>

          {/* Stat table */}
          <div className="card overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="text-left py-2 text-gray-400">Stat</th>
                  {comparedPlayers.map((p, i) => (
                    <th key={p._id} className="text-center py-2" style={{ color: COLORS[i] }}>{p.name}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(comparedPlayers[0].sport === 'cricket'
                  ? [
                      ['Matches', 'cricketStats.matches'],
                      ['Runs', 'cricketStats.runs'],
                      ['Avg', 'cricketStats.battingAverage'],
                      ['Strike Rate', 'cricketStats.strikeRate'],
                      ['100s', 'cricketStats.centuries'],
                      ['50s', 'cricketStats.halfCenturies'],
                      ['Wickets', 'cricketStats.wickets'],
                    ]
                  : [
                      ['Matches', 'footballStats.matches'],
                      ['Goals', 'footballStats.goals'],
                      ['Assists', 'footballStats.assists'],
                      ['Pass Acc %', 'footballStats.passAccuracy'],
                      ['Rating', 'footballStats.rating'],
                      ['Yellow Cards', 'footballStats.yellowCards'],
                    ]
                ).map(([label, path]) => {
                  const vals = comparedPlayers.map((p) => path.split('.').reduce((o, k) => o?.[k], p) ?? 0);
                  const maxVal = Math.max(...vals);
                  return (
                    <tr key={label} className="border-b border-gray-800/50">
                      <td className="py-2 text-gray-400">{label}</td>
                      {vals.map((val, i) => (
                        <td key={i} className={`text-center py-2 font-medium ${val === maxVal && maxVal > 0 ? 'text-green-400' : 'text-white'}`}>
                          {val}
                          {val === maxVal && maxVal > 0 && <span className="ml-1 text-xs">✓</span>}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BarChartComponent data={bar} bars={barLines} title="Stats Comparison" />
            <RadarChartComponent data={radar} players={comparedPlayers.map((p, i) => ({ key: p.name, name: p.name, color: COLORS[i] }))} title="Performance Radar" />
          </div>

          <InsightCard insights={insights} />
        </div>
      )}
    </div>
  );
};

export default PlayerComparisonPage;
