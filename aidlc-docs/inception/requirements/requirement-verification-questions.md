# Sports Analytics Hub — Requirements Clarification Questions

Please answer the following questions by filling in the letter choice after each `[Answer]:` tag.
If none of the options match your needs, choose the last option (Other) and describe your preference.
Let me know when you're done.

---

## Question 1
Which sports domain should the application primarily focus on?

A) Cricket only (with cricket-specific stats: runs, wickets, strike rate, economy rate, etc.)
B) Football/Soccer only (with football-specific stats: goals, assists, passes, clean sheets, etc.)
C) Both Cricket and Football (multi-sport platform with sport-specific stat sets)
D) Generic multi-sport (configurable for any sport with flexible stat definitions)
E) Other (please describe after [Answer]: tag below)

[Answer]: C) Both Cricket and Football (multi-sport platform with sport-specific stat sets)

---

## Question 2
For the sports data source, which approach should be used?

A) Use a real sports API (e.g., CricAPI, API-Football, SportRadar) — requires API key setup
B) Use mock/demo JSON dataset only (no external API dependency, fully self-contained)
C) Start with mock data but design the backend to easily swap in a real API later
D) Other (please describe after [Answer]: tag below)

[Answer]: A) Use a real sports API (e.g., CricAPI, API-Football, SportRadar) — requires API key setup

---

## Question 3
For user authentication, what level of implementation is needed?

A) Full JWT-based auth (register, login, logout, protected routes, token refresh)
B) Simple session-based auth (basic login/register, no token refresh complexity)
C) Social login only (Google OAuth or similar)
D) No authentication needed (skip auth, focus on analytics features)
E) Other (please describe after [Answer]: tag below)

[Answer]: D) No authentication needed (skip auth, focus on analytics features)

---

## Question 4
For the Match Prediction System, what approach should be used?

A) Rule-based logic only (e.g., head-to-head record, home advantage, recent form — no ML)
B) Simple statistical model (win rate calculations, weighted averages)
C) Basic ML model using a library like scikit-learn (Python microservice) integrated with Node.js backend
D) Placeholder UI with mock prediction output (implement logic later)
E) Other (please describe after [Answer]: tag below)

[Answer]: A) Rule-based logic only (e.g., head-to-head record, home advantage, recent form — no ML)

---

## Question 5
For the charting/visualization library, which should be used?

A) Chart.js (simpler API, good for standard charts — bar, line, radar, doughnut)
B) D3.js (more powerful and customizable, steeper learning curve)
C) Recharts (React-native charting library, easiest integration with React)
D) ApexCharts (feature-rich, good defaults, React wrapper available)
E) Other (please describe after [Answer]: tag below)

[Answer]: C) Recharts (React-native charting library, easiest integration with React)

---

## Question 6
For CSS styling, which approach should be used?

A) Tailwind CSS (utility-first, highly customizable, dark mode built-in)
B) CSS Modules with custom dark theme (scoped styles, no framework dependency)
C) Styled Components (CSS-in-JS, component-scoped styles)
D) Material UI (MUI) with dark theme (pre-built components, faster development)
E) Other (please describe after [Answer]: tag below)

[Answer]: A) Tailwind CSS (utility-first, highly customizable, dark mode built-in)

---

## Question 7
For the "Save Favorites" and "Share Comparison" features, what persistence approach should be used?

A) Full database persistence (MongoDB) — favorites saved per user account, shareable via unique URL
B) Local storage only — favorites saved in browser, share via URL query params (no backend needed)
C) Database for favorites + URL-based sharing (hybrid approach)
D) Skip these features for now, focus on core analytics
E) Other (please describe after [Answer]: tag below)

[Answer]: B) Local storage only — favorites saved in browser, share via URL query params (no backend needed)

---

## Question 8
For the Live Match Tracking feature (marked Optional), what should be done?

A) Implement it if a free API is available, otherwise skip entirely
B) Include a placeholder UI section with mock live data (always include the UI)
C) Skip it completely — focus on historical analytics only
D) Other (please describe after [Answer]: tag below)

[Answer]: B) Include a placeholder UI section with mock live data (always include the UI)

---

## Question 9
How much sample/demo data should be included?

A) Minimal — 5-10 players, 3-5 teams, enough to demonstrate all features
B) Moderate — 20-30 players, 10-15 teams, multiple seasons of data
C) Comprehensive — 50+ players, 20+ teams, rich historical data for realistic demos
D) Other (please describe after [Answer]: tag below)

[Answer]: B) Moderate — 20-30 players, 10-15 teams, multiple seasons of data

---

## Question 10
For deployment and environment setup, what is the target?

A) Local development only (Docker Compose for easy local setup)
B) Cloud-ready (include Dockerfile + docker-compose, environment variable configuration)
C) Simple local setup (just npm scripts, no Docker)
D) Other (please describe after [Answer]: tag below)

[Answer]: C) Simple local setup (just npm scripts, no Docker)

---

## Question 11: Security Extension
Should security extension rules be enforced for this project?

A) Yes — enforce all SECURITY rules as blocking constraints (recommended for production-grade applications)
B) No — skip all SECURITY rules (suitable for PoCs, prototypes, and experimental projects)
X) Other (please describe after [Answer]: tag below)

[Answer]: B) No — skip all SECURITY rules (suitable for PoCs, prototypes, and experimental projects)

---

## Question 12: Property-Based Testing Extension
Should property-based testing (PBT) rules be enforced for this project?

A) Yes — enforce all PBT rules as blocking constraints (recommended for projects with business logic, data transformations, serialization, or stateful components)
B) Partial — enforce PBT rules only for pure functions and serialization round-trips
C) No — skip all PBT rules (suitable for simple CRUD applications, UI-only projects, or thin integration layers)
X) Other (please describe after [Answer]: tag below)

[Answer]: C) No — skip all PBT rules (suitable for simple CRUD applications, UI-only projects, or thin integration layers)
