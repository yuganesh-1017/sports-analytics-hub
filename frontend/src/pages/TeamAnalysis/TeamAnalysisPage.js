import React, { useState, useCallback } from 'react';
import SportToggle from '../../components/common/SportToggle';
import SearchBar from '../../components/common/SearchBar';
import TeamCard from '../../components/cards/TeamCard';
import InsightCard from '../../components/cards/InsightCard';
import LineChartComponent from '../../components/charts/LineChartComponent';
import BarChartComponent from '../../components/charts/BarChartComponent';
import ErrorState from '../../components/common/ErrorState';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import useFetch from '../../hooks/useFetch';
import { getTeams, getTeamById, getTeamInsights } from '../../services/api';

const TeamAnalysisPage = () => {
  const [sport, setSport] = useState('cricket');
  const [search, setSearch] = useState('');
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [insights, setInsights] = useState([]);
  const [insightsLoading, setInsightsLoading] = useState(false);

  const { data: teams, loading, error, refetch } = useFetch(
    () => getTeams({ sport, search }),
    [sport, search]
  );

  const handleSearch = useCallback((val) => setSearch(val), []);

  const handleSelectTeam = async (team) => {
    try {
      const full = await getTeamById(team._id);
      setSelectedTeam(full);
      setInsightsLoading(true);
      const ins = await getTeamInsights(team._id).catch(() => []);
      setInsights(ins);
    } catch (err) {
      console.error(err);
    } finally {
      setInsightsLoading(false);
    }
  };

  const trendData = selectedTeam?.seasonStats?.map((s) => ({
    season: s.season,
    'Win %': s.winPercentage,
    Played: s.played,
    Won: s.won,
  })) || [];

  const homeAwayData = selectedTeam?.seasonStats?.map((s) => ({
    season: s.season,
    'Home Wins': s.homeRecord?.won || 0,
    'Away Wins': s.awayRecord?.won || 0,
  })) || [];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">🏟️ Team Analysis</h1>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="w-full sm:w-48">
          <SportToggle value={sport} onChange={(s) => { setSport(s); setSelectedTeam(null); }} />
        </div>
        <div className="flex-1">
          <SearchBar onSearch={handleSearch} placeholder="Search teams..." />
        </div>
      </div>

      {error ? (
        <ErrorState message={error} onRetry={refetch} />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {loading
            ? Array(6).fill(0).map((_, i) => <CardSkeleton key={i} />)
            : teams?.map((t) => (
                <TeamCard
                  key={t._id}
                  team={t}
                  onClick={handleSelectTeam}
                  selected={selectedTeam?._id === t._id}
                />
              ))
          }
        </div>
      )}

      {selectedTeam && (
        <div className="space-y-6 border-t border-gray-800 pt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">{selectedTeam.name}</h2>
            <span className="badge bg-gray-700 text-gray-300">{selectedTeam.league}</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Total Matches', value: selectedTeam.totalMatches },
              { label: 'Total Wins', value: selectedTeam.totalWins },
              { label: 'Total Losses', value: selectedTeam.totalLosses },
              { label: 'Win %', value: `${selectedTeam.winPercentage?.toFixed(1)}%` },
            ].map((s) => (
              <div key={s.label} className="card text-center">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label mt-1">{s.label}</div>
              </div>
            ))}
          </div>

          {trendData.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <LineChartComponent
                data={trendData}
                lines={[{ key: 'Win %', label: 'Win %' }]}
                title="Win % Trend by Season"
              />
              <BarChartComponent
                data={homeAwayData}
                bars={[
                  { key: 'Home Wins', label: 'Home Wins', color: '#EF4444' },
                  { key: 'Away Wins', label: 'Away Wins', color: '#3B82F6' },
                ]}
                title="Home vs Away Wins"
              />
            </div>
          )}

          <InsightCard insights={insights} loading={insightsLoading} />

          {selectedTeam.squad?.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-300 mb-3">Squad</h3>
              <div className="flex flex-wrap gap-2">
                {selectedTeam.squad.map((p) => (
                  <span key={p._id} className="badge bg-gray-800 text-gray-300">
                    {p.name} · {p.role}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TeamAnalysisPage;
