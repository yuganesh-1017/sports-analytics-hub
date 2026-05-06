/**
 * Prediction Service
 * Rule-based win probability calculation using:
 *  1. Head-to-head record
 *  2. Home advantage
 *  3. Recent form (last 5 matches from seasonStats)
 *  4. Overall win percentage
 */

const Team = require('../models/Team');
const Match = require('../models/Match');
const AppError = require('../utils/AppError');

/**
 * Calculate win probability for a match between two teams.
 * @param {string} team1Id
 * @param {string} team2Id
 * @param {boolean} team1IsHome - Whether team1 is playing at home
 * @returns {Promise<object>} Prediction result with probabilities and factors
 */
const predictMatch = async (team1Id, team2Id, team1IsHome = true) => {
  const [team1, team2] = await Promise.all([
    Team.findById(team1Id).lean(),
    Team.findById(team2Id).lean(),
  ]);

  if (!team1) throw new AppError('Team 1 not found', 404);
  if (!team2) throw new AppError('Team 2 not found', 404);
  if (team1.sport !== team2.sport) {
    throw new AppError('Cannot predict a match between teams from different sports', 400);
  }

  // ── Factor 1: Overall win percentage (weight: 40%) ────────────────────────
  const t1WinPct = team1.winPercentage || 50;
  const t2WinPct = team2.winPercentage || 50;

  // ── Factor 2: Home advantage (weight: 20%) ────────────────────────────────
  // Home team gets a +10 point boost
  const homeBoost = 10;
  const t1HomeBonus = team1IsHome ? homeBoost : 0;
  const t2HomeBonus = team1IsHome ? 0 : homeBoost;

  // ── Factor 3: Head-to-head record (weight: 25%) ───────────────────────────
  const h2hMatches = await Match.find({
    $or: [
      { team1: team1Id, team2: team2Id },
      { team1: team2Id, team2: team1Id },
    ],
  })
    .sort({ date: -1 })
    .limit(10)
    .lean();

  let t1H2HWins = 0;
  let t2H2HWins = 0;
  h2hMatches.forEach((m) => {
    if (m.winner) {
      if (m.winner.toString() === team1Id) t1H2HWins++;
      else if (m.winner.toString() === team2Id) t2H2HWins++;
    }
  });

  const totalH2H = t1H2HWins + t2H2HWins;
  const t1H2HPct = totalH2H > 0 ? (t1H2HWins / totalH2H) * 100 : 50;
  const t2H2HPct = totalH2H > 0 ? (t2H2HWins / totalH2H) * 100 : 50;

  // ── Factor 4: Recent form — last 5 matches from seasonStats (weight: 15%) ─
  const getRecentForm = (team) => {
    const allSeasons = team.seasonStats || [];
    // Flatten and take last 5 matches worth of win data
    let wins = 0;
    let total = 0;
    for (let i = allSeasons.length - 1; i >= 0 && total < 5; i--) {
      const s = allSeasons[i];
      const played = Math.min(s.played || 0, 5 - total);
      const wonRatio = s.played > 0 ? s.won / s.played : 0.5;
      wins += wonRatio * played;
      total += played;
    }
    return total > 0 ? (wins / total) * 100 : 50;
  };

  const t1RecentForm = getRecentForm(team1);
  const t2RecentForm = getRecentForm(team2);

  // ── Weighted score calculation ────────────────────────────────────────────
  const t1Score =
    t1WinPct * 0.40 +
    (t1WinPct + t1HomeBonus) * 0.20 +
    t1H2HPct * 0.25 +
    t1RecentForm * 0.15;

  const t2Score =
    t2WinPct * 0.40 +
    (t2WinPct + t2HomeBonus) * 0.20 +
    t2H2HPct * 0.25 +
    t2RecentForm * 0.15;

  const total = t1Score + t2Score;
  const t1Probability = Math.round((t1Score / total) * 100);
  const t2Probability = 100 - t1Probability;

  return {
    team1: { id: team1._id, name: team1.name, probability: t1Probability },
    team2: { id: team2._id, name: team2.name, probability: t2Probability },
    sport: team1.sport,
    factors: {
      overallWinPct: { team1: Math.round(t1WinPct), team2: Math.round(t2WinPct) },
      homeAdvantage: { team1IsHome, boost: homeBoost },
      headToHead: {
        team1Wins: t1H2HWins,
        team2Wins: t2H2HWins,
        totalMatches: totalH2H,
      },
      recentForm: {
        team1: Math.round(t1RecentForm),
        team2: Math.round(t2RecentForm),
      },
    },
    prediction: t1Probability > t2Probability ? team1.name : team2.name,
  };
};

module.exports = { predictMatch };
