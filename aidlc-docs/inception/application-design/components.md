# Application Components — Sports Analytics Hub

## Frontend Components

### Pages
| Component | Responsibility |
|---|---|
| `HomePage` | Landing page — trending players/teams, featured stats, quick navigation |
| `PlayerComparisonPage` | Side-by-side player comparison with charts and highlighted better stats |
| `TeamAnalysisPage` | Team profile, squad list, performance trends, head-to-head |
| `DashboardPage` | Performance analytics with filters, trend charts, summary cards |
| `LeaderboardPage` | Rankings with sport/season/tournament filters, top performers |
| `AboutPage` | Project info, tech stack, data sources |

### Layout Components
| Component | Responsibility |
|---|---|
| `Navbar` | Top navigation bar with sport switcher and favorites link |
| `Sidebar` | Collapsible sidebar navigation (desktop) |
| `Footer` | Footer with links and attribution |
| `Layout` | Wrapper providing consistent page structure |

### Chart Components
| Component | Responsibility |
|---|---|
| `BarChartComponent` | Recharts bar chart for stat comparisons |
| `RadarChartComponent` | Recharts radar chart for multi-stat player profiles |
| `LineChartComponent` | Recharts line chart for performance trends over time |
| `AreaChartComponent` | Recharts area chart for cumulative stats |

### Card Components
| Component | Responsibility |
|---|---|
| `PlayerCard` | Player summary card with avatar, sport, key stats, favorite toggle |
| `TeamCard` | Team summary card with logo, sport, win record, favorite toggle |
| `StatCard` | Single metric display card (matches, avg, goals, etc.) |
| `InsightCard` | AI insight callout card with icon and insight text |
| `PredictionCard` | Match prediction result with probability bars |
| `LiveMatchCard` | Mock live match display with score and status badge |
| `LeaderboardRow` | Ranked leaderboard entry with position badge |

### Comparison Components
| Component | Responsibility |
|---|---|
| `ComparisonTable` | Side-by-side stat table with highlighted better values |
| `ComparisonSelector` | Search + select UI for adding players/teams to comparison |
| `ComparisonHighlight` | Visual indicator (green/red) for better/worse stat |

### Common Components
| Component | Responsibility |
|---|---|
| `SearchBar` | Debounced search input with sport/role/country filters |
| `FilterPanel` | Collapsible filter panel (year, tournament, opponent, home/away) |
| `LoadingSkeleton` | Animated skeleton placeholder for async loading states |
| `ErrorState` | User-friendly error display with retry option |
| `EmptyState` | Empty data state with helpful message |
| `SportToggle` | Cricket / Football sport switcher |
| `FavoriteButton` | Heart icon toggle for saving to local storage |
| `ShareButton` | Share comparison via URL query params |
| `Badge` | Position badge, Live badge, MVP badge |

## Backend Components

### Routes
| Route Module | Responsibility |
|---|---|
| `playerRoutes` | `/api/players` — CRUD + search + compare endpoints |
| `teamRoutes` | `/api/teams` — CRUD + search + compare endpoints |
| `leaderboardRoutes` | `/api/leaderboard` — rankings by sport/category/season |
| `predictionRoutes` | `/api/prediction` — win probability calculation |
| `liveRoutes` | `/api/live` — mock live match data |
| `insightRoutes` | `/api/insights/:type/:id` — rule-based insights |

### Controllers
| Controller | Responsibility |
|---|---|
| `PlayerController` | Handle player HTTP requests, delegate to PlayerService |
| `TeamController` | Handle team HTTP requests, delegate to TeamService |
| `LeaderboardController` | Handle leaderboard requests, delegate to LeaderboardService |
| `PredictionController` | Handle prediction requests, delegate to PredictionService |
| `LiveController` | Handle live match requests, return mock data |
| `InsightController` | Handle insight requests, delegate to InsightService |

### Services
| Service | Responsibility |
|---|---|
| `PlayerService` | Player data retrieval, filtering, comparison logic, API integration |
| `TeamService` | Team data retrieval, filtering, comparison logic, API integration |
| `LeaderboardService` | Ranking computation, sorting, filtering |
| `PredictionService` | Rule-based win probability calculation |
| `InsightService` | Rule-based insight generation for players and teams |
| `CacheService` | MongoDB TTL-based caching for external API responses |
| `SportsApiService` | External API integration (CricAPI + API-Football) with fallback |

### Models (Mongoose)
| Model | Responsibility |
|---|---|
| `Player` | Player schema — name, sport, country, role, stats array |
| `Team` | Team schema — name, sport, country, league, stats array |
| `Match` | Match schema — teams, sport, date, venue, result, player performances |
| `CacheEntry` | API response cache with TTL index |
| `LiveMatch` | Mock live match data schema |
