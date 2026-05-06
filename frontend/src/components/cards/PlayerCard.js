import React from 'react';
import { useFavorites } from '../../hooks/useFavorites';

const roleColors = {
  batsman: 'bg-blue-900 text-blue-300',
  bowler: 'bg-green-900 text-green-300',
  'all-rounder': 'bg-purple-900 text-purple-300',
  'wicket-keeper': 'bg-yellow-900 text-yellow-300',
  striker: 'bg-red-900 text-red-300',
  midfielder: 'bg-orange-900 text-orange-300',
  defender: 'bg-teal-900 text-teal-300',
  goalkeeper: 'bg-gray-700 text-gray-300',
};

const PlayerCard = ({ player, onClick, selected = false }) => {
  const { isFavorite, toggleFavorite } = useFavorites();
  const isCricket = player.sport === 'cricket';
  const stats = isCricket ? player.cricketStats : player.footballStats;

  return (
    <div
      className={`card cursor-pointer transition-all hover:border-gray-600 ${
        selected ? 'border-red-500 bg-gray-800' : ''
      }`}
      onClick={() => onClick && onClick(player)}
      data-testid={`player-card-${player._id}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-white text-sm">{player.name}</h3>
          <p className="text-xs text-gray-400">{player.country} · {player.team}</p>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite({ ...player, type: 'player' }); }}
          className="text-lg"
          data-testid={`player-card-favorite-${player._id}`}
        >
          {isFavorite(player._id) ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">{isCricket ? '🏏' : '⚽'}</span>
        <span className={`badge ${roleColors[player.role] || 'bg-gray-700 text-gray-300'}`}>
          {player.role}
        </span>
      </div>

      {stats && (
        <div className="grid grid-cols-2 gap-2 text-xs">
          {isCricket ? (
            <>
              <div><span className="text-gray-400">Runs </span><span className="text-white font-medium">{stats.runs?.toLocaleString()}</span></div>
              <div><span className="text-gray-400">Avg </span><span className="text-white font-medium">{stats.battingAverage}</span></div>
              <div><span className="text-gray-400">SR </span><span className="text-white font-medium">{stats.strikeRate}</span></div>
              <div><span className="text-gray-400">100s </span><span className="text-white font-medium">{stats.centuries}</span></div>
            </>
          ) : (
            <>
              <div><span className="text-gray-400">Goals </span><span className="text-white font-medium">{stats.goals}</span></div>
              <div><span className="text-gray-400">Assists </span><span className="text-white font-medium">{stats.assists}</span></div>
              <div><span className="text-gray-400">Rating </span><span className="text-white font-medium">{stats.rating}</span></div>
              <div><span className="text-gray-400">Matches </span><span className="text-white font-medium">{stats.matches}</span></div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default PlayerCard;
