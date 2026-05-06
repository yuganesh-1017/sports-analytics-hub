import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SportToggle from '../../components/common/SportToggle';
import PlayerCard from '../../components/cards/PlayerCard';
import TeamCard from '../../components/cards/TeamCard';
import { CardSkeleton } from '../../components/common/LoadingSkeleton';
import ErrorState from '../../components/common/ErrorState';
import useFetch from '../../hooks/useFetch';
import { getFeaturedPlayers, getFeaturedTeams, getLiveMatches } from '../../services/api';

const LiveBadge = () => (
  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold bg-red-500 text-white animate-pulse">
    ● LIVE
  </span>
);

const HomePage = () => {
  const [sport, setSport] = useState('cricket');

  const { data: players, loading: pLoading, error: pError, refetch: refetchPlayers } =
    useFetch(() => getFeaturedPlayers(sport), [sport]);

  const { data: teams, loading: tLoading, error: tError, refetch: refetchTeams } =
    useFetch(() => getFeaturedTeams(sport), [sport]);

  const { data: liveMatches, loading: lLoading } =
    useFetch(() => getLiveMatches(), []);

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-white mb-3">
          Sports <span className="text-red-500">Analytics</span> Hub
        </h1>
        <p className="text-gray-400 text-lg mb-6">
          Cricket & Football — Compare, Analyse, Predict
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link to="/compare/players" className="btn-primary" data-testid="hero-compare-btn">
            ⚡ Compare Players
          </Link>
          <Link to="/leaderboard" className="btn-secondary" data-testid="hero-leaderboard-btn">
            🏆 Leaderboard
          </Link>
          <Link to="/dashboard" className="btn-secondary" data-testid="hero-dashboard-btn">
            📊 Dashboard
          </Link>
        </div>
      </div>

      {/* Sport toggle */}
      <div className="max-w-xs mx-auto">
        <SportToggle value={sport} onChange={setSport} />
      </div>

      {/* Live Matches */}
      {!lLoading && liveMatches?.length > 0 && (
        <section>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <LiveBadge /> Live Matches
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {liveMatches.slice(0, 2).map((match) => (
              <div key={match.id} className="card border-red-500/30" data-testid={`live-match-${match.id}`}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-gray-400">{match.tournament}</span>
                  {match.status === 'LIVE' ? <LiveBadge /> : (
                    <span className="badge bg-gray-700 text-gray-300">UPCOMING</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-center">
                    <div className="font-bold text-white">{match.team1.shortName}</div>
                    <div className="text-sm text-gray-300">
                      {match.sport === 'cricket' ? match.team1.score : `${match.team1.goals ?? 0} goals`}
                    </div>
                  </div>
                  <div className="text-gray-500 font-bold">VS</div>
                  <div className="text-center">
                    <div className="font-bold text-white">{match.team2.shortName}</div>
                    <div className="text-sm text-gray-300">
                      {match.sport === 'cricket' ? match.team2.score : `${match.team2.goals ?? 0} goals`}
                    </div>
                  </div>
                </div>
                <div className="text-xs text-gray-500 mt-2 text-center">{match.venue}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Players */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">⭐ Featured Players</h2>
          <Link to="/compare/players" className="text-sm text-red-400 hover:text-red-300">
            Compare →
          </Link>
        </div>
        {pError ? (
          <ErrorState message={pError} onRetry={refetchPlayers} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {pLoading
              ? Array(4).fill(0).map((_, i) => <CardSkeleton key={i} />)
              : players?.map((p) => <PlayerCard key={p._id} player={p} />)
            }
          </div>
        )}
      </section>

      {/* Featured Teams */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-white">🏟️ Featured Teams</h2>
          <Link to="/teams" className="text-sm text-red-400 hover:text-red-300">
            All Teams →
          </Link>
        </div>
        {tError ? (
          <ErrorState message={tError} onRetry={refetchTeams} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {tLoading
              ? Array(3).fill(0).map((_, i) => <CardSkeleton key={i} />)
              : teams?.map((t) => <TeamCard key={t._id} team={t} />)
            }
          </div>
        )}
      </section>

      {/* Quick stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: '🏏', label: 'Cricket Players', value: '8+' },
          { icon: '⚽', label: 'Football Players', value: '6+' },
          { icon: '🏟️', label: 'Teams', value: '14+' },
          { icon: '📊', label: 'Seasons Tracked', value: '3' },
        ].map((stat) => (
          <div key={stat.label} className="card text-center">
            <div className="text-3xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-white">{stat.value}</div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default HomePage;
