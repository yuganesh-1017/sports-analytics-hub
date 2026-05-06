import React from 'react';
import { useFavorites } from '../../hooks/useFavorites';

const TeamCard = ({ team, onClick, selected = false }) => {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <div
      className={`card cursor-pointer transition-all hover:border-gray-600 ${
        selected ? 'border-red-500 bg-gray-800' : ''
      }`}
      onClick={() => onClick && onClick(team)}
      data-testid={`team-card-${team._id}`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-white text-sm">{team.name}</h3>
          <p className="text-xs text-gray-400">{team.country} · {team.league}</p>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); toggleFavorite({ ...team, type: 'team' }); }}
          className="text-lg"
          data-testid={`team-card-favorite-${team._id}`}
        >
          {isFavorite(team._id) ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <span className="text-lg">{team.sport === 'cricket' ? '🏏' : '⚽'}</span>
        <span className="badge bg-gray-700 text-gray-300 capitalize">{team.sport}</span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-xs">
        <div className="text-center">
          <div className="text-white font-semibold">{team.totalWins}</div>
          <div className="text-gray-400">Wins</div>
        </div>
        <div className="text-center">
          <div className="text-white font-semibold">{team.totalLosses}</div>
          <div className="text-gray-400">Losses</div>
        </div>
        <div className="text-center">
          <div className="text-green-400 font-semibold">{team.winPercentage?.toFixed(1)}%</div>
          <div className="text-gray-400">Win %</div>
        </div>
      </div>
    </div>
  );
};

export default TeamCard;
