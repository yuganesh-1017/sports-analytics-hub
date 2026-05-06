/**
 * Mock Football Players Data
 * 14 football players with full career and season stats
 */

const footballPlayers = [
  {
    name: "Erling Haaland",
    sport: "football",
    country: "Norway",
    role: "striker",
    team: "Manchester City",
    league: "Premier League",
    age: 24,
    isFeatured: true,
    totalMatches: 180,
    footballStats: {
      matches: 180, goals: 168, assists: 42, passAccuracy: 72.4,
      cleanSheets: 0, tackles: 18, yellowCards: 8, redCards: 0,
      minutesPlayed: 14800, rating: 8.6
    },
    seasonStats: [
      {
        season: "2022-23", tournament: "Premier League",
        footballStats: { matches: 35, goals: 36, assists: 8, passAccuracy: 71.2, cleanSheets: 0, tackles: 4, yellowCards: 2, redCards: 0, minutesPlayed: 2769, rating: 8.9 },
        homeStats: { goals: 20, assists: 5, rating: 9.1 },
        awayStats: { goals: 16, assists: 3, rating: 8.7 }
      },
      {
        season: "2023-24", tournament: "Premier League",
        footballStats: { matches: 31, goals: 27, assists: 5, passAccuracy: 72.8, cleanSheets: 0, tackles: 3, yellowCards: 3, redCards: 0, minutesPlayed: 2456, rating: 8.4 },
        homeStats: { goals: 15, assists: 3, rating: 8.6 },
        awayStats: { goals: 12, assists: 2, rating: 8.2 }
      },
      {
        season: "2024-25", tournament: "Premier League",
        footballStats: { matches: 28, goals: 22, assists: 6, passAccuracy: 73.1, cleanSheets: 0, tackles: 2, yellowCards: 1, redCards: 0, minutesPlayed: 2180, rating: 8.3 },
        homeStats: { goals: 13, assists: 4, rating: 8.5 },
        awayStats: { goals: 9, assists: 2, rating: 8.1 }
      }
    ]
  },
  {
    name: "Kylian Mbappe",
    sport: "football",
    country: "France",
    role: "striker",
    team: "Real Madrid",
    league: "La Liga",
    age: 26,
    isFeatured: true,
    totalMatches: 310,
    footballStats: {
      matches: 310, goals: 256, assists: 108, passAccuracy: 80.2,
      cleanSheets: 0, tackles: 42, yellowCards: 22, redCards: 1,
      minutesPlayed: 26400, rating: 8.7
    },
    seasonStats: [
      {
        season: "2022-23", tournament: "Ligue 1",
        footballStats: { matches: 34, goals: 29, assists: 6, passAccuracy: 79.8, cleanSheets: 0, tackles: 5, yellowCards: 3, redCards: 0, minutesPlayed: 2890, rating: 8.8 },
        homeStats: { goals: 16, assists: 4, rating: 9.0 },
        awayStats: { goals: 13, assists: 2, rating: 8.6 }
      },
      {
        season: "2023-24", tournament: "Ligue 1",
        footballStats: { matches: 29, goals: 27, assists: 7, passAccuracy: 80.5, cleanSheets: 0, tackles: 4, yellowCards: 2, redCards: 0, minutesPlayed: 2420, rating: 8.9 },
        homeStats: { goals: 15, assists: 4, rating: 9.1 },
        awayStats: { goals: 12, assists: 3, rating: 8.7 }
      },
      {
        season: "2024-25", tournament: "La Liga",
        footballStats: { matches: 28, goals: 20, assists: 9, passAccuracy: 81.2, cleanSheets: 0, tackles: 6, yellowCards: 2, redCards: 0, minutesPlayed: 2310, rating: 8.5 },
        homeStats: { goals: 12, assists: 5, rating: 8.7 },
        awayStats: { goals: 8, assists: 4, rating: 8.3 }
      }
    ]
  },
  {
    name: "Mohamed Salah",
    sport: "football",
    country: "Egypt",
    role: "striker",
    team: "Liverpool",
    league: "Premier League",
    age: 32,
    isFeatured: true,
    totalMatches: 320,
    footballStats: {
      matches: 320, goals: 210, assists: 95, passAccuracy: 78.6,
      cleanSheets: 0, tackles: 55, yellowCards: 18, redCards: 0,
      minutesPlayed: 27200, rating: 8.5
    },
    seasonStats: [
      {
        season: "2022-23", tournament: "Premier League",
        footballStats: { matches: 32, goals: 19, assists: 12, passAccuracy: 77.4, cleanSheets: 0, tackles: 6, yellowCards: 2, redCards: 0, minutesPlayed: 2680, rating: 8.2 },
        homeStats: { goals: 11, assists: 7, rating: 8.4 },
        awayStats: { goals: 8, assists: 5, rating: 8.0 }
      },
      {
        season: "2023-24", tournament: "Premier League",
        footballStats: { matches: 35, goals: 18, assists: 10, passAccuracy: 78.9, cleanSheets: 0, tackles: 7, yellowCards: 1, redCards: 0, minutesPlayed: 2940, rating: 8.3 },
        homeStats: { goals: 10, assists: 6, rating: 8.5 },
        awayStats: { goals: 8, assists: 4, rating: 8.1 }
      },
      {
        season: "2024-25", tournament: "Premier League",
        footballStats: { matches: 28, goals: 22, assists: 14, passAccuracy: 79.8, cleanSheets: 0, tackles: 5, yellowCards: 1, redCards: 0, minutesPlayed: 2380, rating: 8.8 },
        homeStats: { goals: 13, assists: 8, rating: 9.0 },
        awayStats: { goals: 9, assists: 6, rating: 8.6 }
      }
    ]
  },
  {
    name: "Bukayo Saka",
    sport: "football",
    country: "England",
    role: "midfielder",
    team: "Arsenal",
    league: "Premier League",
    age: 23,
    isFeatured: true,
    totalMatches: 220,
    footballStats: {
      matches: 220, goals: 72, assists: 68, passAccuracy: 82.4,
      cleanSheets: 0, tackles: 88, yellowCards: 14, redCards: 0,
      minutesPlayed: 18200, rating: 8.2
    },
    seasonStats: [
      {
        season: "2022-23", tournament: "Premier League",
        footballStats: { matches: 38, goals: 14, assists: 11, passAccuracy: 81.6, cleanSheets: 0, tackles: 18, yellowCards: 3, redCards: 0, minutesPlayed: 3180, rating: 8.1 },
        homeStats: { goals: 8, assists: 6, rating: 8.3 },
        awayStats: { goals: 6, assists: 5, rating: 7.9 }
      },
      {
        season: "2023-24", tournament: "Premier League",
        footballStats: { matches: 35, goals: 16, assists: 9, passAccuracy: 82.8, cleanSheets: 0, tackles: 20, yellowCards: 4, redCards: 0, minutesPlayed: 2940, rating: 8.3 },
        homeStats: { goals: 9, assists: 5, rating: 8.5 },
        awayStats: { goals: 7, assists: 4, rating: 8.1 }
      },
      {
        season: "2024-25", tournament: "Premier League",
        footballStats: { matches: 28, goals: 12, assists: 10, passAccuracy: 83.2, cleanSheets: 0, tackles: 16, yellowCards: 2, redCards: 0, minutesPlayed: 2380, rating: 8.4 },
        homeStats: { goals: 7, assists: 6, rating: 8.6 },
        awayStats: { goals: 5, assists: 4, rating: 8.2 }
      }
    ]
  },
  {
    name: "Vinicius Jr",
    sport: "football",
    country: "Brazil",
    role: "striker",
    team: "Real Madrid",
    league: "La Liga",
    age: 24,
    isFeatured: true,
    totalMatches: 240,
    footballStats: {
      matches: 240, goals: 98, assists: 82, passAccuracy: 76.8,
      cleanSheets: 0, tackles: 62, yellowCards: 28, redCards: 2,
      minutesPlayed: 19800, rating: 8.3
    },
    seasonStats: [
      {
        season: "2022-23", tournament: "La Liga",
        footballStats: { matches: 32, goals: 17, assists: 9, passAccuracy: 75.4, cleanSheets: 0, tackles: 8, yellowCards: 5, redCards: 0, minutesPlayed: 2640, rating: 8.2 },
        homeStats: { goals: 10, assists: 5, rating: 8.4 },
        awayStats: { goals: 7, assists: 4, rating: 8.0 }
      },
      {
        season: "2023-24", tournament: "La Liga",
        footballStats: { matches: 33, goals: 24, assists: 11, passAccuracy: 77.2, cleanSheets: 0, tackles: 9, yellowCards: 6, redCards: 1, minutesPlayed: 2760, rating: 8.6 },
        homeStats: { goals: 14, assists: 6, rating: 8.8 },
        awayStats: { goals: 10, assists: 5, rating: 8.4 }
      },
      {
        season: "2024-25", tournament: "La Liga",
        footballStats: { matches: 26, goals: 14, assists: 8, passAccuracy: 77.8, cleanSheets: 0, tackles: 7, yellowCards: 4, redCards: 0, minutesPlayed: 2120, rating: 8.2 },
        homeStats: { goals: 8, assists: 5, rating: 8.4 },
        awayStats: { goals: 6, assists: 3, rating: 8.0 }
      }
    ]
  },
  {
    name: "Kevin De Bruyne",
    sport: "football",
    country: "Belgium",
    role: "midfielder",
    team: "Manchester City",
    league: "Premier League",
    age: 33,
    isFeatured: false,
    totalMatches: 280,
    footballStats: {
      matches: 280, goals: 88, assists: 148, passAccuracy: 87.6,
      cleanSheets: 0, tackles: 92, yellowCards: 32, redCards: 1,
      minutesPlayed: 23400, rating: 8.6
    },
    seasonStats: [
      {
        season: "2022-23", tournament: "Premier League",
        footballStats: { matches: 32, goals: 7, assists: 16, passAccuracy: 87.2, cleanSheets: 0, tackles: 10, yellowCards: 3, redCards: 0, minutesPlayed: 2680, rating: 8.5 },
        homeStats: { goals: 4, assists: 9, rating: 8.7 },
        awayStats: { goals: 3, assists: 7, rating: 8.3 }
      },
      {
        season: "2023-24", tournament: "Premier League",
        footballStats: { matches: 18, goals: 3, assists: 10, passAccuracy: 88.1, cleanSheets: 0, tackles: 5, yellowCards: 2, redCards: 0, minutesPlayed: 1420, rating: 8.3 },
        homeStats: { goals: 2, assists: 6, rating: 8.5 },
        awayStats: { goals: 1, assists: 4, rating: 8.1 }
      },
      {
        season: "2024-25", tournament: "Premier League",
        footballStats: { matches: 22, goals: 4, assists: 8, passAccuracy: 88.4, cleanSheets: 0, tackles: 8, yellowCards: 2, redCards: 0, minutesPlayed: 1780, rating: 8.1 },
        homeStats: { goals: 2, assists: 5, rating: 8.3 },
        awayStats: { goals: 2, assists: 3, rating: 7.9 }
      }
    ]
  }
];

module.exports = footballPlayers;
