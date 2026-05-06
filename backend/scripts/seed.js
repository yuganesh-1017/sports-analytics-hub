/**
 * Database Seed Script
 * Usage: npm run seed
 * Clears existing data and inserts fresh mock data for Cricket + Football.
 */

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mongoose = require('mongoose');
const Player = require('../src/models/Player');
const Team = require('../src/models/Team');
const Match = require('../src/models/Match');

const cricketPlayers = require('../data/mockCricketPlayers');
const footballPlayers = require('../data/mockFootballPlayers');

const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://localhost:27017/sports_analytics_hub';

// ── Cricket Teams ─────────────────────────────────────────────────────────────
const cricketTeams = [
  {
    name: 'India', shortName: 'IND', sport: 'cricket', country: 'India',
    league: 'International', founded: 1932, isFeatured: true,
    totalMatches: 450, totalWins: 280, totalLosses: 140, totalDraws: 30, winPercentage: 62.2,
    seasonStats: [
      { season: '2022', tournament: 'ICC T20 World Cup', played: 6, won: 4, lost: 2, drawn: 0, winPercentage: 66.7, runsScored: 980, runsConceded: 850, homeRecord: { won: 2, lost: 1, drawn: 0 }, awayRecord: { won: 2, lost: 1, drawn: 0 } },
      { season: '2023', tournament: 'ICC ODI World Cup', played: 11, won: 10, lost: 1, drawn: 0, winPercentage: 90.9, runsScored: 2800, runsConceded: 2100, homeRecord: { won: 6, lost: 0, drawn: 0 }, awayRecord: { won: 4, lost: 1, drawn: 0 } },
      { season: '2024', tournament: 'ICC T20 World Cup', played: 8, won: 7, lost: 1, drawn: 0, winPercentage: 87.5, runsScored: 1450, runsConceded: 1100, homeRecord: { won: 3, lost: 0, drawn: 0 }, awayRecord: { won: 4, lost: 1, drawn: 0 } }
    ]
  },
  {
    name: 'Australia', shortName: 'AUS', sport: 'cricket', country: 'Australia',
    league: 'International', founded: 1877, isFeatured: true,
    totalMatches: 500, totalWins: 310, totalLosses: 160, totalDraws: 30, winPercentage: 62.0,
    seasonStats: [
      { season: '2022', tournament: 'ICC T20 World Cup', played: 6, won: 3, lost: 3, drawn: 0, winPercentage: 50.0, runsScored: 890, runsConceded: 920, homeRecord: { won: 2, lost: 1, drawn: 0 }, awayRecord: { won: 1, lost: 2, drawn: 0 } },
      { season: '2023', tournament: 'ICC ODI World Cup', played: 10, won: 7, lost: 3, drawn: 0, winPercentage: 70.0, runsScored: 2600, runsConceded: 2200, homeRecord: { won: 4, lost: 1, drawn: 0 }, awayRecord: { won: 3, lost: 2, drawn: 0 } },
      { season: '2024', tournament: 'ICC T20 World Cup', played: 7, won: 4, lost: 3, drawn: 0, winPercentage: 57.1, runsScored: 1200, runsConceded: 1150, homeRecord: { won: 2, lost: 1, drawn: 0 }, awayRecord: { won: 2, lost: 2, drawn: 0 } }
    ]
  },
  {
    name: 'England', shortName: 'ENG', sport: 'cricket', country: 'England',
    league: 'International', founded: 1877, isFeatured: false,
    totalMatches: 420, totalWins: 240, totalLosses: 155, totalDraws: 25, winPercentage: 57.1,
    seasonStats: [
      { season: '2022', tournament: 'ICC T20 World Cup', played: 6, won: 5, lost: 1, drawn: 0, winPercentage: 83.3, runsScored: 1050, runsConceded: 820, homeRecord: { won: 3, lost: 0, drawn: 0 }, awayRecord: { won: 2, lost: 1, drawn: 0 } },
      { season: '2023', tournament: 'ICC ODI World Cup', played: 9, won: 5, lost: 4, drawn: 0, winPercentage: 55.6, runsScored: 2400, runsConceded: 2350, homeRecord: { won: 3, lost: 1, drawn: 0 }, awayRecord: { won: 2, lost: 3, drawn: 0 } },
      { season: '2024', tournament: 'ICC T20 World Cup', played: 6, won: 3, lost: 3, drawn: 0, winPercentage: 50.0, runsScored: 1100, runsConceded: 1080, homeRecord: { won: 2, lost: 1, drawn: 0 }, awayRecord: { won: 1, lost: 2, drawn: 0 } }
    ]
  },
  {
    name: 'Pakistan', shortName: 'PAK', sport: 'cricket', country: 'Pakistan',
    league: 'International', founded: 1952, isFeatured: false,
    totalMatches: 400, totalWins: 230, totalLosses: 150, totalDraws: 20, winPercentage: 57.5,
    seasonStats: [
      { season: '2022', tournament: 'ICC T20 World Cup', played: 6, won: 3, lost: 3, drawn: 0, winPercentage: 50.0, runsScored: 870, runsConceded: 900, homeRecord: { won: 2, lost: 1, drawn: 0 }, awayRecord: { won: 1, lost: 2, drawn: 0 } },
      { season: '2023', tournament: 'ICC ODI World Cup', played: 9, won: 4, lost: 5, drawn: 0, winPercentage: 44.4, runsScored: 2200, runsConceded: 2400, homeRecord: { won: 2, lost: 2, drawn: 0 }, awayRecord: { won: 2, lost: 3, drawn: 0 } },
      { season: '2024', tournament: 'ICC T20 World Cup', played: 4, won: 1, lost: 3, drawn: 0, winPercentage: 25.0, runsScored: 700, runsConceded: 820, homeRecord: { won: 1, lost: 1, drawn: 0 }, awayRecord: { won: 0, lost: 2, drawn: 0 } }
    ]
  },
  {
    name: 'South Africa', shortName: 'SA', sport: 'cricket', country: 'South Africa',
    league: 'International', founded: 1889, isFeatured: false,
    totalMatches: 380, totalWins: 210, totalLosses: 145, totalDraws: 25, winPercentage: 55.3,
    seasonStats: [
      { season: '2022', tournament: 'ICC T20 World Cup', played: 5, won: 3, lost: 2, drawn: 0, winPercentage: 60.0, runsScored: 820, runsConceded: 790, homeRecord: { won: 2, lost: 1, drawn: 0 }, awayRecord: { won: 1, lost: 1, drawn: 0 } },
      { season: '2023', tournament: 'ICC ODI World Cup', played: 9, won: 7, lost: 2, drawn: 0, winPercentage: 77.8, runsScored: 2500, runsConceded: 2000, homeRecord: { won: 4, lost: 0, drawn: 0 }, awayRecord: { won: 3, lost: 2, drawn: 0 } },
      { season: '2024', tournament: 'ICC T20 World Cup', played: 8, won: 6, lost: 2, drawn: 0, winPercentage: 75.0, runsScored: 1380, runsConceded: 1100, homeRecord: { won: 3, lost: 0, drawn: 0 }, awayRecord: { won: 3, lost: 2, drawn: 0 } }
    ]
  },
  {
    name: 'Mumbai Indians', shortName: 'MI', sport: 'cricket', country: 'India',
    league: 'IPL', founded: 2008, isFeatured: true,
    totalMatches: 220, totalWins: 130, totalLosses: 88, totalDraws: 2, winPercentage: 59.1,
    seasonStats: [
      { season: '2022', tournament: 'IPL', played: 14, won: 8, lost: 6, drawn: 0, winPercentage: 57.1, runsScored: 2800, runsConceded: 2650, homeRecord: { won: 5, lost: 2, drawn: 0 }, awayRecord: { won: 3, lost: 4, drawn: 0 } },
      { season: '2023', tournament: 'IPL', played: 14, won: 9, lost: 5, drawn: 0, winPercentage: 64.3, runsScored: 2950, runsConceded: 2700, homeRecord: { won: 6, lost: 1, drawn: 0 }, awayRecord: { won: 3, lost: 4, drawn: 0 } },
      { season: '2024', tournament: 'IPL', played: 14, won: 7, lost: 7, drawn: 0, winPercentage: 50.0, runsScored: 2750, runsConceded: 2800, homeRecord: { won: 4, lost: 3, drawn: 0 }, awayRecord: { won: 3, lost: 4, drawn: 0 } }
    ]
  },
  {
    name: 'Chennai Super Kings', shortName: 'CSK', sport: 'cricket', country: 'India',
    league: 'IPL', founded: 2008, isFeatured: true,
    totalMatches: 218, totalWins: 135, totalLosses: 80, totalDraws: 3, winPercentage: 61.9,
    seasonStats: [
      { season: '2022', tournament: 'IPL', played: 14, won: 7, lost: 7, drawn: 0, winPercentage: 50.0, runsScored: 2700, runsConceded: 2720, homeRecord: { won: 4, lost: 3, drawn: 0 }, awayRecord: { won: 3, lost: 4, drawn: 0 } },
      { season: '2023', tournament: 'IPL', played: 17, won: 12, lost: 5, drawn: 0, winPercentage: 70.6, runsScored: 3400, runsConceded: 3000, homeRecord: { won: 7, lost: 1, drawn: 0 }, awayRecord: { won: 5, lost: 4, drawn: 0 } },
      { season: '2024', tournament: 'IPL', played: 14, won: 8, lost: 6, drawn: 0, winPercentage: 57.1, runsScored: 2850, runsConceded: 2750, homeRecord: { won: 5, lost: 2, drawn: 0 }, awayRecord: { won: 3, lost: 4, drawn: 0 } }
    ]
  }
];

// ── Football Teams ────────────────────────────────────────────────────────────
const footballTeams = [
  {
    name: 'Manchester City', shortName: 'MCI', sport: 'football', country: 'England',
    league: 'Premier League', founded: 1880, isFeatured: true,
    totalMatches: 380, totalWins: 260, totalLosses: 60, totalDraws: 60, winPercentage: 68.4,
    seasonStats: [
      { season: '2022-23', tournament: 'Premier League', played: 38, won: 28, lost: 5, drawn: 5, winPercentage: 73.7, goalsScored: 94, goalsConceded: 33, points: 89, position: 1, homeRecord: { won: 15, lost: 2, drawn: 2 }, awayRecord: { won: 13, lost: 3, drawn: 3 } },
      { season: '2023-24', tournament: 'Premier League', played: 38, won: 28, lost: 4, drawn: 6, winPercentage: 73.7, goalsScored: 96, goalsConceded: 34, points: 91, position: 1, homeRecord: { won: 15, lost: 1, drawn: 3 }, awayRecord: { won: 13, lost: 3, drawn: 3 } },
      { season: '2024-25', tournament: 'Premier League', played: 30, won: 16, lost: 8, drawn: 6, winPercentage: 53.3, goalsScored: 62, goalsConceded: 45, points: 54, position: 4, homeRecord: { won: 9, lost: 3, drawn: 3 }, awayRecord: { won: 7, lost: 5, drawn: 3 } }
    ]
  },
  {
    name: 'Arsenal', shortName: 'ARS', sport: 'football', country: 'England',
    league: 'Premier League', founded: 1886, isFeatured: true,
    totalMatches: 380, totalWins: 230, totalLosses: 80, totalDraws: 70, winPercentage: 60.5,
    seasonStats: [
      { season: '2022-23', tournament: 'Premier League', played: 38, won: 26, lost: 6, drawn: 6, winPercentage: 68.4, goalsScored: 88, goalsConceded: 43, points: 84, position: 2, homeRecord: { won: 14, lost: 2, drawn: 3 }, awayRecord: { won: 12, lost: 4, drawn: 3 } },
      { season: '2023-24', tournament: 'Premier League', played: 38, won: 28, lost: 5, drawn: 5, winPercentage: 73.7, goalsScored: 91, goalsConceded: 29, points: 89, position: 2, homeRecord: { won: 15, lost: 1, drawn: 3 }, awayRecord: { won: 13, lost: 4, drawn: 2 } },
      { season: '2024-25', tournament: 'Premier League', played: 30, won: 18, lost: 5, drawn: 7, winPercentage: 60.0, goalsScored: 68, goalsConceded: 32, points: 61, position: 2, homeRecord: { won: 10, lost: 2, drawn: 3 }, awayRecord: { won: 8, lost: 3, drawn: 4 } }
    ]
  },
  {
    name: 'Real Madrid', shortName: 'RMA', sport: 'football', country: 'Spain',
    league: 'La Liga', founded: 1902, isFeatured: true,
    totalMatches: 380, totalWins: 270, totalLosses: 55, totalDraws: 55, winPercentage: 71.1,
    seasonStats: [
      { season: '2022-23', tournament: 'La Liga', played: 38, won: 24, lost: 6, drawn: 8, winPercentage: 63.2, goalsScored: 75, goalsConceded: 36, points: 78, position: 2, homeRecord: { won: 14, lost: 2, drawn: 3 }, awayRecord: { won: 10, lost: 4, drawn: 5 } },
      { season: '2023-24', tournament: 'La Liga', played: 38, won: 29, lost: 4, drawn: 5, winPercentage: 76.3, goalsScored: 87, goalsConceded: 26, points: 95, position: 1, homeRecord: { won: 16, lost: 1, drawn: 2 }, awayRecord: { won: 13, lost: 3, drawn: 3 } },
      { season: '2024-25', tournament: 'La Liga', played: 30, won: 20, lost: 5, drawn: 5, winPercentage: 66.7, goalsScored: 72, goalsConceded: 30, points: 65, position: 2, homeRecord: { won: 11, lost: 2, drawn: 2 }, awayRecord: { won: 9, lost: 3, drawn: 3 } }
    ]
  },
  {
    name: 'Liverpool', shortName: 'LIV', sport: 'football', country: 'England',
    league: 'Premier League', founded: 1892, isFeatured: true,
    totalMatches: 380, totalWins: 240, totalLosses: 75, totalDraws: 65, winPercentage: 63.2,
    seasonStats: [
      { season: '2022-23', tournament: 'Premier League', played: 38, won: 19, lost: 10, drawn: 9, winPercentage: 50.0, goalsScored: 75, goalsConceded: 47, points: 67, position: 5, homeRecord: { won: 11, lost: 4, drawn: 4 }, awayRecord: { won: 8, lost: 6, drawn: 5 } },
      { season: '2023-24', tournament: 'Premier League', played: 38, won: 24, lost: 7, drawn: 7, winPercentage: 63.2, goalsScored: 86, goalsConceded: 41, points: 82, position: 3, homeRecord: { won: 14, lost: 2, drawn: 3 }, awayRecord: { won: 10, lost: 5, drawn: 4 } },
      { season: '2024-25', tournament: 'Premier League', played: 30, won: 22, lost: 3, drawn: 5, winPercentage: 73.3, goalsScored: 72, goalsConceded: 26, points: 71, position: 1, homeRecord: { won: 12, lost: 1, drawn: 2 }, awayRecord: { won: 10, lost: 2, drawn: 3 } }
    ]
  },
  {
    name: 'Barcelona', shortName: 'BAR', sport: 'football', country: 'Spain',
    league: 'La Liga', founded: 1899, isFeatured: false,
    totalMatches: 380, totalWins: 255, totalLosses: 65, totalDraws: 60, winPercentage: 67.1,
    seasonStats: [
      { season: '2022-23', tournament: 'La Liga', played: 38, won: 28, lost: 4, drawn: 6, winPercentage: 73.7, goalsScored: 70, goalsConceded: 20, points: 88, position: 1, homeRecord: { won: 15, lost: 1, drawn: 3 }, awayRecord: { won: 13, lost: 3, drawn: 3 } },
      { season: '2023-24', tournament: 'La Liga', played: 38, won: 22, lost: 8, drawn: 8, winPercentage: 57.9, goalsScored: 79, goalsConceded: 44, points: 74, position: 2, homeRecord: { won: 13, lost: 3, drawn: 3 }, awayRecord: { won: 9, lost: 5, drawn: 5 } },
      { season: '2024-25', tournament: 'La Liga', played: 30, won: 22, lost: 4, drawn: 4, winPercentage: 73.3, goalsScored: 80, goalsConceded: 28, points: 70, position: 1, homeRecord: { won: 12, lost: 1, drawn: 2 }, awayRecord: { won: 10, lost: 3, drawn: 2 } }
    ]
  },
  {
    name: 'Bayern Munich', shortName: 'BAY', sport: 'football', country: 'Germany',
    league: 'Bundesliga', founded: 1900, isFeatured: false,
    totalMatches: 380, totalWins: 275, totalLosses: 50, totalDraws: 55, winPercentage: 72.4,
    seasonStats: [
      { season: '2022-23', tournament: 'Bundesliga', played: 34, won: 24, lost: 6, drawn: 4, winPercentage: 70.6, goalsScored: 92, goalsConceded: 38, points: 71, position: 1, homeRecord: { won: 13, lost: 2, drawn: 2 }, awayRecord: { won: 11, lost: 4, drawn: 2 } },
      { season: '2023-24', tournament: 'Bundesliga', played: 34, won: 22, lost: 7, drawn: 5, winPercentage: 64.7, goalsScored: 94, goalsConceded: 45, points: 68, position: 3, homeRecord: { won: 12, lost: 3, drawn: 2 }, awayRecord: { won: 10, lost: 4, drawn: 3 } },
      { season: '2024-25', tournament: 'Bundesliga', played: 28, won: 20, lost: 4, drawn: 4, winPercentage: 71.4, goalsScored: 78, goalsConceded: 28, points: 64, position: 1, homeRecord: { won: 11, lost: 1, drawn: 2 }, awayRecord: { won: 9, lost: 3, drawn: 2 } }
    ]
  },
  {
    name: 'PSG', shortName: 'PSG', sport: 'football', country: 'France',
    league: 'Ligue 1', founded: 1970, isFeatured: false,
    totalMatches: 380, totalWins: 265, totalLosses: 55, totalDraws: 60, winPercentage: 69.7,
    seasonStats: [
      { season: '2022-23', tournament: 'Ligue 1', played: 38, won: 29, lost: 5, drawn: 4, winPercentage: 76.3, goalsScored: 89, goalsConceded: 40, points: 85, position: 1, homeRecord: { won: 16, lost: 1, drawn: 2 }, awayRecord: { won: 13, lost: 4, drawn: 2 } },
      { season: '2023-24', tournament: 'Ligue 1', played: 34, won: 26, lost: 4, drawn: 4, winPercentage: 76.5, goalsScored: 86, goalsConceded: 25, points: 82, position: 1, homeRecord: { won: 14, lost: 1, drawn: 2 }, awayRecord: { won: 12, lost: 3, drawn: 2 } },
      { season: '2024-25', tournament: 'Ligue 1', played: 28, won: 20, lost: 4, drawn: 4, winPercentage: 71.4, goalsScored: 68, goalsConceded: 22, points: 64, position: 1, homeRecord: { won: 11, lost: 1, drawn: 2 }, awayRecord: { won: 9, lost: 3, drawn: 2 } }
    ]
  }
];

// ── Main seed function ────────────────────────────────────────────────────────
const seed = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      Player.deleteMany({}),
      Team.deleteMany({}),
      Match.deleteMany({})
    ]);
    console.log('🗑️  Cleared existing data');

    // Insert teams first (we need their IDs for players)
    const insertedCricketTeams = await Team.insertMany(cricketTeams);
    const insertedFootballTeams = await Team.insertMany(footballTeams);
    console.log(`✅ Inserted ${insertedCricketTeams.length} cricket teams`);
    console.log(`✅ Inserted ${insertedFootballTeams.length} football teams`);

    // Map team names to IDs for player assignment
    const teamMap = {};
    [...insertedCricketTeams, ...insertedFootballTeams].forEach((t) => {
      teamMap[t.name] = t._id;
    });

    // Insert players
    const insertedCricketPlayers = await Player.insertMany(cricketPlayers);
    const insertedFootballPlayers = await Player.insertMany(footballPlayers);
    console.log(`✅ Inserted ${insertedCricketPlayers.length} cricket players`);
    console.log(`✅ Inserted ${insertedFootballPlayers.length} football players`);

    // Assign some players to their teams' squad arrays
    const assignSquad = async (players, teams) => {
      for (const team of teams) {
        const squadPlayers = players
          .filter((p) => p.team === team.name)
          .map((p) => p._id);
        if (squadPlayers.length > 0) {
          await Team.findByIdAndUpdate(team._id, { $push: { squad: { $each: squadPlayers } } });
        }
      }
    };
    await assignSquad(insertedCricketPlayers, insertedCricketTeams);
    await assignSquad(insertedFootballPlayers, insertedFootballTeams);
    console.log('✅ Assigned players to team squads');

    // Insert sample matches
    const indiaId = insertedCricketTeams.find((t) => t.shortName === 'IND')?._id;
    const ausId = insertedCricketTeams.find((t) => t.shortName === 'AUS')?._id;
    const mciId = insertedFootballTeams.find((t) => t.shortName === 'MCI')?._id;
    const arsId = insertedFootballTeams.find((t) => t.shortName === 'ARS')?._id;

    const sampleMatches = [
      { sport: 'cricket', tournament: 'ICC ODI World Cup', season: '2023', date: new Date('2023-11-19'), venue: 'Narendra Modi Stadium', isHome: true, team1: indiaId, team2: ausId, team1Name: 'India', team2Name: 'Australia', winner: ausId, winnerName: 'Australia', team1Score: '240/10', team2Score: '241/4' },
      { sport: 'cricket', tournament: 'ICC T20 World Cup', season: '2024', date: new Date('2024-06-09'), venue: 'Nassau County International Cricket Stadium', isHome: false, team1: indiaId, team2: ausId, team1Name: 'India', team2Name: 'Australia', winner: indiaId, winnerName: 'India', team1Score: '205/5', team2Score: '181/7' },
      { sport: 'football', tournament: 'Premier League', season: '2023-24', date: new Date('2024-03-31'), venue: 'Etihad Stadium', isHome: true, team1: mciId, team2: arsId, team1Name: 'Manchester City', team2Name: 'Arsenal', winner: mciId, winnerName: 'Manchester City', team1Goals: 0, team2Goals: 0, isDraw: true },
      { sport: 'football', tournament: 'Premier League', season: '2022-23', date: new Date('2023-01-15'), venue: 'Etihad Stadium', isHome: true, team1: mciId, team2: arsId, team1Name: 'Manchester City', team2Name: 'Arsenal', winner: mciId, winnerName: 'Manchester City', team1Goals: 3, team2Goals: 1 }
    ].filter((m) => m.team1 && m.team2); // only insert if IDs resolved

    if (sampleMatches.length > 0) {
      await Match.insertMany(sampleMatches);
      console.log(`✅ Inserted ${sampleMatches.length} sample matches`);
    }

    const totalPlayers = insertedCricketPlayers.length + insertedFootballPlayers.length;
    const totalTeams = insertedCricketTeams.length + insertedFootballTeams.length;
    console.log(`\n🎉 Seed complete! ${totalPlayers} players, ${totalTeams} teams inserted.`);
  } catch (err) {
    console.error('❌ Seed failed:', err.message);
    process.exit(1);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
};

seed();
