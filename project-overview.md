# Sports Analytics Hub — Project Overview

A full-stack web application for exploring, comparing, and analysing Cricket and Football player/team statistics. Built with React on the frontend and Node.js/Express/MongoDB on the backend, with no external API keys required — all data is seeded from local mock datasets.

---

## Tech Stack

| Layer      | Technology                                      |
|------------|-------------------------------------------------|
| Frontend   | React 18, React Router v6, Tailwind CSS, Recharts |
| Backend    | Node.js, Express 4, Mongoose 8                  |
| Database   | MongoDB (local Community edition)               |
| HTTP       | Axios (frontend → backend proxy)                |
| Dev tools  | nodemon, Create React App                       |

---

## Project Structure

```
sports-analytics-hub/
│
├── backend/
│   ├── data/
│   │   ├── mockCricketPlayers.js   # 8 cricket players with 3 seasons each
│   │   ├── mockFootballPlayers.js  # 6 football players with 3 seasons each
│   │   ├── mockPlayers.json
│   │   └── seedData.js             # Teams seed data (7 cricket + 7 football)
│   ├── scripts/
│   │   └── seed.js                 # DB seeder — run once before first use
│   ├── src/
│   │   ├── controllers/            # Route handler logic
│   │   │   ├── playerController.js
│   │   │   ├── teamController.js
│   │   │   ├── leaderboardController.js
│   │   │   ├── predictionController.js
│   │   │   ├── liveController.js
│   │   │   └── insightController.js
│   │   ├── middleware/
│   │   │   └── errorHandler.js     # Global Express error handler
│   │   ├── models/
│   │   │   ├── Player.js           # Mongoose schema — cricket + football stats
│   │   │   ├── Team.js             # Mongoose schema — season records + squad
│   │   │   ├── Match.js            # Historical match data
│   │   │   └── CacheEntry.js       # TTL-based response cache
│   │   ├── routes/                 # Express routers (one per resource)
│   │   ├── services/               # Business logic layer
│   │   │   ├── playerService.js
│   │   │   ├── teamService.js
│   │   │   ├── leaderboardService.js
│   │   │   ├── predictionService.js
│   │   │   ├── insightService.js
│   │   │   ├── cacheService.js
│   │   │   └── sportsApiService.js # Mock API adapter (no real keys needed)
│   │   ├── utils/
│   │   │   └── AppError.js         # Custom error class
│   │   └── server.js               # Entry point — Express + MongoDB init
│   ├── .env                        # Local environment config
│   └── package.json
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── cards/              # PlayerCard, TeamCard, StatCard, InsightCard
│   │   │   ├── charts/             # BarChart, LineChart, RadarChart (Recharts)
│   │   │   ├── common/             # SearchBar, SportToggle, LoadingSkeleton,
│   │   │   │                       #   ErrorState, EmptyState
│   │   │   └── layout/             # Layout wrapper + Navbar
│   │   ├── hooks/
│   │   │   ├── useFetch.js         # Generic data-fetching hook
│   │   │   └── useFavorites.js     # localStorage-backed favourites
│   │   ├── pages/
│   │   │   ├── Home/               # Landing page with featured players/teams
│   │   │   ├── PlayerComparison/   # Side-by-side player stat comparison
│   │   │   ├── TeamAnalysis/       # Team stats + season breakdown
│   │   │   ├── Dashboard/          # Personal dashboard with favourites
│   │   │   ├── Leaderboard/        # Ranked player tables by sport/metric
│   │   │   └── About/              # Project info page
│   │   ├── services/
│   │   │   └── api.js              # Axios wrapper — all backend calls
│   │   ├── App.js                  # Router + route definitions
│   │   └── index.js / index.css    # React entry + Tailwind base styles
│   ├── tailwind.config.js
│   └── package.json                # proxy → http://localhost:5000
│
└── aidlc-docs/                     # Project planning & requirements docs
```

---

## API Endpoints

All endpoints are prefixed with `/api`.

### Players
| Method | Endpoint                  | Description                              |
|--------|---------------------------|------------------------------------------|
| GET    | `/players`                | List players (filter by sport, role, country) |
| GET    | `/players/:id`            | Single player by ID                      |
| GET    | `/players/compare`        | Compare multiple players (`?ids=a,b,c`)  |
| GET    | `/players/featured`       | Featured players (`?sport=cricket`)      |

### Teams
| Method | Endpoint                  | Description                              |
|--------|---------------------------|------------------------------------------|
| GET    | `/teams`                  | List teams (filter by sport, country)    |
| GET    | `/teams/:id`              | Single team by ID                        |
| GET    | `/teams/compare`          | Compare multiple teams (`?ids=a,b`)      |
| GET    | `/teams/featured`         | Featured teams (`?sport=football`)       |

### Leaderboard
| Method | Endpoint                        | Description                        |
|--------|---------------------------------|------------------------------------|
| GET    | `/leaderboard`                  | Ranked players by sport + metric   |
| GET    | `/leaderboard/top-performers`   | Top performers per sport           |

### Prediction
| Method | Endpoint       | Description                                          |
|--------|----------------|------------------------------------------------------|
| GET    | `/prediction`  | Rule-based match outcome prediction (`?team1=&team2=`) |

### Live
| Method | Endpoint  | Description                          |
|--------|-----------|--------------------------------------|
| GET    | `/live`   | Simulated live match data            |

### Insights
| Method | Endpoint                  | Description                          |
|--------|---------------------------|--------------------------------------|
| GET    | `/insights/player/:id`    | AI-style insights for a player       |
| GET    | `/insights/team/:id`      | AI-style insights for a team         |

### Health
| Method | Endpoint       | Description        |
|--------|----------------|--------------------|
| GET    | `/health`      | Server health check |

---

## Data Models

### Player
- `name`, `sport` (cricket | football), `country`, `role`, `team`, `league`, `age`
- `cricketStats` — runs, batting average, strike rate, centuries, wickets, economy, etc.
- `footballStats` — goals, assists, pass accuracy, tackles, rating, etc.
- `seasonStats[]` — per-season breakdown with tournament name and home/away splits
- `totalMatches`, `isFeatured`

### Team
- `name`, `shortName`, `sport`, `country`, `league`, `founded`
- `totalMatches`, `totalWins`, `totalLosses`, `totalDraws`, `winPercentage`
- `seasonStats[]` — per-season records with home/away splits
- `squad[]` — array of Player ObjectId references

### Match
- `sport`, `tournament`, `season`, `date`, `venue`
- `team1`, `team2` (refs), `winner`, `isDraw`
- Cricket: `team1Score`, `team2Score` (e.g. "245/6")
- Football: `team1Goals`, `team2Goals`
- `playerPerformances[]` — individual player stats for that match

### CacheEntry
- TTL-based cache for expensive queries (leaderboard, insights)

---

## Dataset

| Category         | Count |
|------------------|-------|
| Cricket players  | 8     |
| Football players | 6     |
| Cricket teams    | 7     |
| Football teams   | 7     |
| Seasons per player | 3 (2022, 2023, 2024) |
| Sample matches   | 4     |

Notable players included: Virat Kohli, Rohit Sharma, Steve Smith, Jasprit Bumrah, Ben Stokes, Babar Azam, MS Dhoni, Pat Cummins, Erling Haaland, Kylian Mbappé, Mohamed Salah, Bukayo Saka, Vinicius Jr, Kevin De Bruyne.

---

## Features

- **Sport toggle** — switch between Cricket and Football across all pages
- **Player comparison** — select 2–3 players and compare stats side-by-side with radar/bar charts
- **Team analysis** — season-by-season win/loss breakdown with home vs away splits
- **Leaderboard** — sortable ranked tables by any stat metric
- **Match prediction** — rule-based win probability using historical win percentage
- **Live matches** — simulated live match feed (mock data, no real-time API)
- **AI insights** — rule-based narrative insights for players and teams
- **Favourites** — save players/teams to a personal dashboard (localStorage, no login needed)
- **Search** — filter players and teams by name
- **Charts** — bar, line, and radar charts via Recharts

---

## Setup & Running Locally

### Prerequisites
- Node.js 18+
- MongoDB Community (local, running on default port 27017)

### 1. Start MongoDB
```
mongod
```
Or start it via Windows Services if installed as a service.

### 2. Backend
```powershell
cd backend
npm install
npm run seed      # seed the database (run once)
npm run dev       # starts on http://localhost:5000
```

### 3. Frontend
```powershell
cd frontend
npm install
npm start         # starts on http://localhost:3000
```

The frontend proxies all `/api/*` requests to `http://localhost:5000` automatically.

### Environment Variables (`backend/.env`)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sports_analytics_hub
CRIC_API_KEY=mock
FOOTBALL_API_KEY=mock
NODE_ENV=development
```

No real API keys are needed — the `sportsApiService` returns mock data when keys are set to `mock`.

---

## Key Design Decisions

| Decision | Rationale |
|----------|-----------|
| Mock data only | No external API dependencies — works fully offline |
| No authentication | Keeps the stack simple; favourites use localStorage |
| Local MongoDB | Avoids Atlas setup complexity for local development |
| Rule-based insights | Deterministic, no ML/AI service required |
| React proxy | Frontend dev server forwards `/api` to Express — no CORS config needed in dev |
| Separate sport schemas | Cricket and football stats are structurally different; merged into one Player model with optional sub-schemas |
| Service layer | Controllers stay thin; all business logic lives in `services/` |

---

## Known Limitations & Future Improvements

- **Dataset size** — 14 players and 14 teams; could be expanded to 50+ with more mock data
- **Live matches** — fully simulated; could integrate a real sports API (e.g. CricAPI, API-Football)
- **Prediction model** — simple win-percentage rule; could be replaced with a proper ML model
- **No pagination** — leaderboard and player list return all results; add limit/offset for scale
- **No auth** — favourites are device-local; adding JWT auth would enable cross-device sync
- **No tests** — unit and integration tests not yet written
- **Images** — player/team image URLs are empty strings; could add real image assets or an avatar service
