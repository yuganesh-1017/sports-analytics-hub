/**
 * Insight Service
 * Generates rule-based AI insights for players and teams.
 * Rules are derived from: home/away splits, opponent strength, recent form, tournament performance.
 */

const Player = require('../models/Player');
const Team = require('../models/Team');
const AppError = require('../utils/AppError');

/**
 * Generate insights for a player.
 * @param {string} playerId
 * @returns {Promise<string[]>} Array of insight strings
 */
const getPlayerInsights = async (playerId) => {
  const player = await Player.findById(playerId).lean();
  if (!player) throw new AppError('Player not found', 404);

  const insights = [];
  const seasons = player.seasonStats || [];

  if (seasons.length === 0) {
    return ['Not enough data to generate insights for this player.'];
  }

  // ── Rule 1: Home vs Away performance ─────────────────────────────────────
  const homeSeasons = seasons.filter((s) => s.homeStats);
  const awaySeasons = seasons.filter((s) => s.awayStats);

  if (homeSeasons.length > 0 && awaySeasons.length > 0) {
    const isCricket = player.sport === 'cricket';
    const homeAvg = homeSeasons.reduce((sum, s) => {
      const val = isCricket ? s.homeStats?.battingAverage : s.homeStats?.goals;
      return sum + (val || 0);
    }, 0) / homeSeasons.length;

    const awayAvg = awaySeasons.reduce((sum, s) => {
      const val = isCricket ? s.awayStats?.battingAverage : s.awayStats?.goals;
      return sum + (val || 0);
    }, 0) / awaySeasons.length;

    if (homeAvg > awayAvg * 1.15) {
      insights.push(`${player.name} performs significantly better in home matches (avg ${homeAvg.toFixed(1)} vs ${awayAvg.toFixed(1)} away).`);
    } else if (awayAvg > homeAvg * 1.15) {
      insights.push(`${player.name} is a strong away performer (avg ${awayAvg.toFixed(1)} away vs ${homeAvg.toFixed(1)} at home).`);
    }
  }

  // ── Rule 2: Consistency — low variance across seasons ─────────────────────
  if (seasons.length >= 3) {
    const isCricket = player.sport === 'cricket';
    const values = seasons.map((s) =>
      isCricket ? s.cricketStats?.battingAverage || 0 : s.footballStats?.goals || 0
    );
    const mean = values.reduce((a, b) => a + b, 0) / values.length;
    const variance = values.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / values.length;
    const stdDev = Math.sqrt(variance);

    if (stdDev < mean * 0.2 && mean > 0) {
      insights.push(`${player.name} is highly consistent — low performance variance across ${seasons.length} seasons.`);
    } else if (stdDev > mean * 0.5 && mean > 0) {
      insights.push(`${player.name} shows inconsistent form — performance varies significantly between seasons.`);
    }
  }

  // ── Rule 3: Best tournament ───────────────────────────────────────────────
  if (seasons.length >= 2) {
    const isCricket = player.sport === 'cricket';
    const byTournament = {};
    seasons.forEach((s) => {
      const val = isCricket ? s.cricketStats?.runs || 0 : s.footballStats?.goals || 0;
      if (!byTournament[s.tournament]) byTournament[s.tournament] = [];
      byTournament[s.tournament].push(val);
    });

    let bestTournament = null;
    let bestAvg = 0;
    Object.entries(byTournament).forEach(([tournament, vals]) => {
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      if (avg > bestAvg) {
        bestAvg = avg;
        bestTournament = tournament;
      }
    });

    if (bestTournament) {
      const metric = isCricket ? 'runs' : 'goals';
      insights.push(`${player.name} performs best in ${bestTournament} (avg ${bestAvg.toFixed(0)} ${metric} per season).`);
    }
  }

  // ── Rule 4: Career milestone ──────────────────────────────────────────────
  if (player.sport === 'cricket' && player.cricketStats) {
    if (player.cricketStats.centuries >= 10) {
      insights.push(`${player.name} has scored ${player.cricketStats.centuries} international centuries — an elite milestone.`);
    }
    if (player.cricketStats.wickets >= 100) {
      insights.push(`${player.name} has taken ${player.cricketStats.wickets} wickets — a proven match-winner with the ball.`);
    }
  }

  if (player.sport === 'football' && player.footballStats) {
    if (player.footballStats.goals >= 50) {
      insights.push(`${player.name} has scored ${player.footballStats.goals} career goals — a prolific striker.`);
    }
    if (player.footballStats.assists >= 30) {
      insights.push(`${player.name} has ${player.footballStats.assists} career assists — an exceptional creator.`);
    }
  }

  return insights.length > 0 ? insights : [`${player.name} has a solid career record. More data needed for deeper insights.`];
};

/**
 * Generate insights for a team.
 * @param {string} teamId
 * @returns {Promise<string[]>}
 */
const getTeamInsights = async (teamId) => {
  const team = await Team.findById(teamId).lean();
  if (!team) throw new AppError('Team not found', 404);

  const insights = [];
  const seasons = team.seasonStats || [];

  if (seasons.length === 0) {
    return ['Not enough data to generate insights for this team.'];
  }

  // ── Rule 1: Home vs Away record ───────────────────────────────────────────
  const totalHomeWins = seasons.reduce((sum, s) => sum + (s.homeRecord?.won || 0), 0);
  const totalHomePlayed = seasons.reduce((sum, s) => {
    const r = s.homeRecord || {};
    return sum + (r.won || 0) + (r.lost || 0) + (r.drawn || 0);
  }, 0);
  const totalAwayWins = seasons.reduce((sum, s) => sum + (s.awayRecord?.won || 0), 0);
  const totalAwayPlayed = seasons.reduce((sum, s) => {
    const r = s.awayRecord || {};
    return sum + (r.won || 0) + (r.lost || 0) + (r.drawn || 0);
  }, 0);

  if (totalHomePlayed > 0 && totalAwayPlayed > 0) {
    const homeWinPct = (totalHomeWins / totalHomePlayed) * 100;
    const awayWinPct = (totalAwayWins / totalAwayPlayed) * 100;

    if (homeWinPct > awayWinPct + 20) {
      insights.push(`${team.name} has a strong home record (${homeWinPct.toFixed(0)}% win rate at home vs ${awayWinPct.toFixed(0)}% away).`);
    } else if (awayWinPct > homeWinPct + 20) {
      insights.push(`${team.name} performs surprisingly well away from home (${awayWinPct.toFixed(0)}% away win rate).`);
    }
  }

  // ── Rule 2: Consistency across seasons ───────────────────────────────────
  if (seasons.length >= 3) {
    const winPcts = seasons.map((s) => s.winPercentage || 0);
    const mean = winPcts.reduce((a, b) => a + b, 0) / winPcts.length;
    const variance = winPcts.reduce((sum, v) => sum + Math.pow(v - mean, 2), 0) / winPcts.length;
    const stdDev = Math.sqrt(variance);

    if (stdDev < 10 && mean > 50) {
      insights.push(`${team.name} is consistently strong — maintained above 50% win rate across ${seasons.length} seasons.`);
    } else if (stdDev > 20) {
      insights.push(`${team.name} shows inconsistent form — results vary significantly between seasons.`);
    }
  }

  // ── Rule 3: Best season ───────────────────────────────────────────────────
  if (seasons.length >= 2) {
    const best = seasons.reduce((prev, curr) =>
      (curr.winPercentage || 0) > (prev.winPercentage || 0) ? curr : prev
    );
    insights.push(`${team.name}'s best season was ${best.season} in ${best.tournament} with a ${best.winPercentage?.toFixed(0)}% win rate.`);
  }

  // ── Rule 4: Overall win percentage assessment ─────────────────────────────
  if (team.winPercentage >= 65) {
    insights.push(`${team.name} is an elite team with an overall ${team.winPercentage.toFixed(0)}% win rate.`);
  } else if (team.winPercentage < 40) {
    insights.push(`${team.name} has struggled historically with only a ${team.winPercentage.toFixed(0)}% overall win rate.`);
  }

  return insights.length > 0 ? insights : [`${team.name} has a competitive record. More match data needed for deeper insights.`];
};

module.exports = { getPlayerInsights, getTeamInsights };
