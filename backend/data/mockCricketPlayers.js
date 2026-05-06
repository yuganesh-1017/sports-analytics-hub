/**
 * Mock Cricket Players Data
 * 15 cricket players with full career and season stats
 */

const cricketPlayers = [
  {
    name: "Virat Kohli",
    sport: "cricket",
    country: "India",
    role: "batsman",
    team: "India",
    league: "International",
    age: 35,
    isFeatured: true,
    totalMatches: 280,
    cricketStats: {
      matches: 280, innings: 265, runs: 12898, battingAverage: 53.5,
      strikeRate: 93.2, centuries: 46, halfCenturies: 65, highestScore: 183,
      wickets: 4, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0
    },
    seasonStats: [
      {
        season: "2022", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 6, innings: 6, runs: 296, battingAverage: 98.7, strikeRate: 136.4, centuries: 1, halfCenturies: 3, highestScore: 82, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 110.0, strikeRate: 140.0 },
        awayStats: { battingAverage: 88.0, strikeRate: 132.0 }
      },
      {
        season: "2023", tournament: "ICC ODI World Cup",
        cricketStats: { matches: 11, innings: 11, runs: 765, battingAverage: 95.6, strikeRate: 90.3, centuries: 3, halfCenturies: 4, highestScore: 117, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 102.0, strikeRate: 92.0 },
        awayStats: { battingAverage: 88.0, strikeRate: 88.0 }
      },
      {
        season: "2024", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 8, innings: 8, runs: 151, battingAverage: 21.6, strikeRate: 116.2, centuries: 0, halfCenturies: 1, highestScore: 76, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 25.0, strikeRate: 120.0 },
        awayStats: { battingAverage: 18.0, strikeRate: 112.0 }
      }
    ]
  },
  {
    name: "Rohit Sharma",
    sport: "cricket",
    country: "India",
    role: "batsman",
    team: "India",
    league: "International",
    age: 37,
    isFeatured: true,
    totalMatches: 260,
    cricketStats: {
      matches: 260, innings: 245, runs: 10709, battingAverage: 48.6,
      strikeRate: 89.8, centuries: 30, halfCenturies: 52, highestScore: 264,
      wickets: 8, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0
    },
    seasonStats: [
      {
        season: "2022", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 6, innings: 6, runs: 116, battingAverage: 19.3, strikeRate: 125.8, centuries: 0, halfCenturies: 1, highestScore: 53, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 22.0, strikeRate: 128.0 },
        awayStats: { battingAverage: 16.0, strikeRate: 122.0 }
      },
      {
        season: "2023", tournament: "ICC ODI World Cup",
        cricketStats: { matches: 11, innings: 11, runs: 597, battingAverage: 54.3, strikeRate: 95.1, centuries: 1, halfCenturies: 5, highestScore: 131, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 62.0, strikeRate: 98.0 },
        awayStats: { battingAverage: 46.0, strikeRate: 92.0 }
      },
      {
        season: "2024", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 8, innings: 8, runs: 257, battingAverage: 36.7, strikeRate: 156.7, centuries: 0, halfCenturies: 2, highestScore: 92, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 40.0, strikeRate: 160.0 },
        awayStats: { battingAverage: 33.0, strikeRate: 153.0 }
      }
    ]
  },
  {
    name: "Steve Smith",
    sport: "cricket",
    country: "Australia",
    role: "batsman",
    team: "Australia",
    league: "International",
    age: 35,
    isFeatured: true,
    totalMatches: 220,
    cricketStats: {
      matches: 220, innings: 205, runs: 9144, battingAverage: 59.8,
      strikeRate: 55.3, centuries: 32, halfCenturies: 38, highestScore: 239,
      wickets: 17, bowlingAverage: 38.2, economyRate: 3.1, fiveWicketHauls: 0
    },
    seasonStats: [
      {
        season: "2022", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 6, innings: 5, runs: 111, battingAverage: 22.2, strikeRate: 107.8, centuries: 0, halfCenturies: 1, highestScore: 49, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 28.0, strikeRate: 112.0 },
        awayStats: { battingAverage: 16.0, strikeRate: 103.0 }
      },
      {
        season: "2023", tournament: "ICC ODI World Cup",
        cricketStats: { matches: 10, innings: 10, runs: 397, battingAverage: 44.1, strikeRate: 82.4, centuries: 1, halfCenturies: 3, highestScore: 104, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 52.0, strikeRate: 86.0 },
        awayStats: { battingAverage: 36.0, strikeRate: 78.0 }
      },
      {
        season: "2024", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 7, innings: 6, runs: 98, battingAverage: 16.3, strikeRate: 112.6, centuries: 0, halfCenturies: 0, highestScore: 38, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 20.0, strikeRate: 115.0 },
        awayStats: { battingAverage: 12.0, strikeRate: 110.0 }
      }
    ]
  },
  {
    name: "Jasprit Bumrah",
    sport: "cricket",
    country: "India",
    role: "bowler",
    team: "India",
    league: "International",
    age: 30,
    isFeatured: true,
    totalMatches: 180,
    cricketStats: {
      matches: 180, innings: 175, runs: 420, battingAverage: 5.2,
      strikeRate: 62.1, centuries: 0, halfCenturies: 0, highestScore: 35,
      wickets: 342, bowlingAverage: 20.3, economyRate: 4.1, fiveWicketHauls: 8
    },
    seasonStats: [
      {
        season: "2022", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 6, innings: 6, runs: 8, battingAverage: 2.0, strikeRate: 50.0, centuries: 0, halfCenturies: 0, highestScore: 8, wickets: 15, bowlingAverage: 12.4, economyRate: 4.2, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 0, strikeRate: 0 },
        awayStats: { battingAverage: 0, strikeRate: 0 }
      },
      {
        season: "2023", tournament: "ICC ODI World Cup",
        cricketStats: { matches: 11, innings: 11, runs: 22, battingAverage: 3.1, strikeRate: 55.0, centuries: 0, halfCenturies: 0, highestScore: 12, wickets: 28, bowlingAverage: 18.6, economyRate: 4.0, fiveWicketHauls: 1 },
        homeStats: { battingAverage: 0, strikeRate: 0 },
        awayStats: { battingAverage: 0, strikeRate: 0 }
      },
      {
        season: "2024", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 8, innings: 8, runs: 10, battingAverage: 1.4, strikeRate: 45.0, centuries: 0, halfCenturies: 0, highestScore: 6, wickets: 15, bowlingAverage: 8.3, economyRate: 3.9, fiveWicketHauls: 1 },
        homeStats: { battingAverage: 0, strikeRate: 0 },
        awayStats: { battingAverage: 0, strikeRate: 0 }
      }
    ]
  },
  {
    name: "Ben Stokes",
    sport: "cricket",
    country: "England",
    role: "all-rounder",
    team: "England",
    league: "International",
    age: 33,
    isFeatured: true,
    totalMatches: 210,
    cricketStats: {
      matches: 210, innings: 195, runs: 6953, battingAverage: 37.2,
      strikeRate: 78.4, centuries: 13, halfCenturies: 44, highestScore: 258,
      wickets: 195, bowlingAverage: 32.6, economyRate: 5.2, fiveWicketHauls: 4
    },
    seasonStats: [
      {
        season: "2022", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 6, innings: 5, runs: 112, battingAverage: 28.0, strikeRate: 118.9, centuries: 0, halfCenturies: 1, highestScore: 52, wickets: 4, bowlingAverage: 28.5, economyRate: 7.1, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 35.0, strikeRate: 122.0 },
        awayStats: { battingAverage: 21.0, strikeRate: 115.0 }
      },
      {
        season: "2023", tournament: "ICC ODI World Cup",
        cricketStats: { matches: 9, innings: 8, runs: 235, battingAverage: 33.6, strikeRate: 88.7, centuries: 0, halfCenturies: 2, highestScore: 84, wickets: 12, bowlingAverage: 30.2, economyRate: 5.8, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 40.0, strikeRate: 92.0 },
        awayStats: { battingAverage: 27.0, strikeRate: 85.0 }
      },
      {
        season: "2024", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 6, innings: 5, runs: 88, battingAverage: 22.0, strikeRate: 132.8, centuries: 0, halfCenturies: 0, highestScore: 47, wickets: 5, bowlingAverage: 22.4, economyRate: 6.8, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 28.0, strikeRate: 138.0 },
        awayStats: { battingAverage: 16.0, strikeRate: 127.0 }
      }
    ]
  },
  {
    name: "Babar Azam",
    sport: "cricket",
    country: "Pakistan",
    role: "batsman",
    team: "Pakistan",
    league: "International",
    age: 29,
    isFeatured: true,
    totalMatches: 200,
    cricketStats: {
      matches: 200, innings: 192, runs: 8756, battingAverage: 56.8,
      strikeRate: 88.4, centuries: 30, halfCenturies: 48, highestScore: 196,
      wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0
    },
    seasonStats: [
      {
        season: "2022", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 6, innings: 6, runs: 145, battingAverage: 24.2, strikeRate: 112.4, centuries: 0, halfCenturies: 1, highestScore: 53, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 30.0, strikeRate: 115.0 },
        awayStats: { battingAverage: 18.0, strikeRate: 109.0 }
      },
      {
        season: "2023", tournament: "ICC ODI World Cup",
        cricketStats: { matches: 9, innings: 9, runs: 320, battingAverage: 40.0, strikeRate: 82.5, centuries: 1, halfCenturies: 2, highestScore: 101, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 48.0, strikeRate: 86.0 },
        awayStats: { battingAverage: 32.0, strikeRate: 79.0 }
      },
      {
        season: "2024", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 4, innings: 4, runs: 67, battingAverage: 16.8, strikeRate: 98.5, centuries: 0, halfCenturies: 0, highestScore: 32, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 20.0, strikeRate: 102.0 },
        awayStats: { battingAverage: 13.0, strikeRate: 95.0 }
      }
    ]
  },
  {
    name: "MS Dhoni",
    sport: "cricket",
    country: "India",
    role: "wicket-keeper",
    team: "Chennai Super Kings",
    league: "IPL",
    age: 43,
    isFeatured: true,
    totalMatches: 350,
    cricketStats: {
      matches: 350, innings: 320, runs: 10773, battingAverage: 50.6,
      strikeRate: 83.6, centuries: 16, halfCenturies: 73, highestScore: 183,
      wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0
    },
    seasonStats: [
      {
        season: "2022", tournament: "IPL",
        cricketStats: { matches: 14, innings: 12, runs: 232, battingAverage: 29.0, strikeRate: 116.0, centuries: 0, halfCenturies: 1, highestScore: 52, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 35.0, strikeRate: 120.0 },
        awayStats: { battingAverage: 23.0, strikeRate: 112.0 }
      },
      {
        season: "2023", tournament: "IPL",
        cricketStats: { matches: 17, innings: 14, runs: 213, battingAverage: 42.6, strikeRate: 182.9, centuries: 0, halfCenturies: 0, highestScore: 32, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 50.0, strikeRate: 190.0 },
        awayStats: { battingAverage: 35.0, strikeRate: 175.0 }
      },
      {
        season: "2024", tournament: "IPL",
        cricketStats: { matches: 14, innings: 11, runs: 161, battingAverage: 26.8, strikeRate: 220.5, centuries: 0, halfCenturies: 0, highestScore: 37, wickets: 0, bowlingAverage: 0, economyRate: 0, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 32.0, strikeRate: 228.0 },
        awayStats: { battingAverage: 21.0, strikeRate: 212.0 }
      }
    ]
  },
  {
    name: "Pat Cummins",
    sport: "cricket",
    country: "Australia",
    role: "bowler",
    team: "Australia",
    league: "International",
    age: 31,
    isFeatured: false,
    totalMatches: 190,
    cricketStats: {
      matches: 190, innings: 185, runs: 1580, battingAverage: 15.2,
      strikeRate: 68.4, centuries: 0, halfCenturies: 2, highestScore: 66,
      wickets: 358, bowlingAverage: 21.6, economyRate: 4.6, fiveWicketHauls: 9
    },
    seasonStats: [
      {
        season: "2022", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 6, innings: 6, runs: 28, battingAverage: 5.6, strikeRate: 70.0, centuries: 0, halfCenturies: 0, highestScore: 14, wickets: 11, bowlingAverage: 16.4, economyRate: 6.8, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 0, strikeRate: 0 },
        awayStats: { battingAverage: 0, strikeRate: 0 }
      },
      {
        season: "2023", tournament: "ICC ODI World Cup",
        cricketStats: { matches: 10, innings: 9, runs: 88, battingAverage: 12.6, strikeRate: 72.1, centuries: 0, halfCenturies: 0, highestScore: 34, wickets: 22, bowlingAverage: 19.8, economyRate: 5.1, fiveWicketHauls: 1 },
        homeStats: { battingAverage: 0, strikeRate: 0 },
        awayStats: { battingAverage: 0, strikeRate: 0 }
      },
      {
        season: "2024", tournament: "ICC T20 World Cup",
        cricketStats: { matches: 7, innings: 6, runs: 42, battingAverage: 8.4, strikeRate: 84.0, centuries: 0, halfCenturies: 0, highestScore: 22, wickets: 10, bowlingAverage: 22.1, economyRate: 7.2, fiveWicketHauls: 0 },
        homeStats: { battingAverage: 0, strikeRate: 0 },
        awayStats: { battingAverage: 0, strikeRate: 0 }
      }
    ]
  }
];

module.exports = cricketPlayers;
