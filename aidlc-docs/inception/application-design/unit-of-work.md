# Units of Work — Sports Analytics Hub

## Unit 1: Backend

**Name**: `backend`
**Type**: Node.js + Express REST API
**Location**: `backend/`

### Responsibilities
- Serve all REST API endpoints
- Integrate with CricAPI and API-Football
- Cache API responses in MongoDB
- Fall back to mock JSON data when API unavailable
- Compute rule-based insights and predictions
- Seed database with mock data

### Key Deliverables
- Express app with all routes, controllers, services
- Mongoose models: Player, Team, Match, CacheEntry, LiveMatch
- Seed script with 20-30 players, 10-15 teams, multiple seasons
- `.env.example` with all required keys
- `package.json` with all scripts

---

## Unit 2: Frontend

**Name**: `frontend`
**Type**: React.js SPA
**Location**: `frontend/`

### Responsibilities
- Render all 6 pages with dark mode Tailwind CSS
- Fetch data from backend API via Axios
- Display Recharts visualizations (bar, radar, line, area)
- Implement player/team comparison with highlighted stats
- Implement search with debounce and filters
- Manage favorites via local storage
- Implement share via URL query params
- Display rule-based insights and prediction results
- Show live match placeholder UI

### Key Deliverables
- React app with React Router v6 routing
- All page components, layout, charts, cards, common components
- Tailwind CSS dark theme configuration
- Axios service layer
- Local storage hooks for favorites
- `package.json` with all scripts

---

## Build Order
1. **Backend first** — establishes API contracts
2. **Frontend second** — consumes backend APIs
