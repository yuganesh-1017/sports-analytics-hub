/**
 * Live Match Controller
 * Returns mock live match data. Designed to be swapped with a real live API.
 */

const MOCK_LIVE_MATCHES = [
  {
    id: 'live-1',
    sport: 'cricket',
    status: 'LIVE',
    tournament: 'IPL 2024',
    team1: { name: 'Mumbai Indians', shortName: 'MI', score: '187/4', overs: '18.2' },
    team2: { name: 'Chennai Super Kings', shortName: 'CSK', score: '145/6', overs: '16.0' },
    currentBatsmen: ['Rohit Sharma', 'Suryakumar Yadav'],
    currentBowler: 'Ravindra Jadeja',
    venue: 'Wankhede Stadium, Mumbai',
    startTime: new Date().toISOString(),
  },
  {
    id: 'live-2',
    sport: 'football',
    status: 'LIVE',
    tournament: 'Premier League 2024-25',
    team1: { name: 'Manchester City', shortName: 'MCI', goals: 2 },
    team2: { name: 'Arsenal', shortName: 'ARS', goals: 1 },
    minute: 67,
    venue: 'Etihad Stadium, Manchester',
    startTime: new Date().toISOString(),
  },
  {
    id: 'live-3',
    sport: 'cricket',
    status: 'UPCOMING',
    tournament: 'Test Series 2024',
    team1: { name: 'India', shortName: 'IND', score: '-', overs: '-' },
    team2: { name: 'Australia', shortName: 'AUS', score: '-', overs: '-' },
    venue: 'MCG, Melbourne',
    startTime: new Date(Date.now() + 3600000).toISOString(),
  },
];

/** GET /api/live */
const getLiveMatches = (_req, res) => {
  res.json({ success: true, data: MOCK_LIVE_MATCHES });
};

/** GET /api/live/:id */
const getLiveMatchById = (req, res) => {
  const match = MOCK_LIVE_MATCHES.find((m) => m.id === req.params.id);
  if (!match) {
    return res.status(404).json({ success: false, error: 'Live match not found' });
  }
  res.json({ success: true, data: match });
};

module.exports = { getLiveMatches, getLiveMatchById };
