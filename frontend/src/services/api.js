/**
 * Axios API service — all backend calls go through here.
 * The proxy in package.json forwards /api/* to http://localhost:5000
 */

import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Players ───────────────────────────────────────────────────────────────────
export const getPlayers = (filters = {}) =>
  api.get('/players', { params: filters }).then((r) => r.data.data);

export const getPlayerById = (id) =>
  api.get(`/players/${id}`).then((r) => r.data.data);

export const comparePlayers = (ids) =>
  api.get('/players/compare', { params: { ids: ids.join(',') } }).then((r) => r.data.data);

export const getFeaturedPlayers = (sport) =>
  api.get('/players/featured', { params: { sport } }).then((r) => r.data.data);

// ── Teams ─────────────────────────────────────────────────────────────────────
export const getTeams = (filters = {}) =>
  api.get('/teams', { params: filters }).then((r) => r.data.data);

export const getTeamById = (id) =>
  api.get(`/teams/${id}`).then((r) => r.data.data);

export const compareTeams = (ids) =>
  api.get('/teams/compare', { params: { ids: ids.join(',') } }).then((r) => r.data.data);

export const getFeaturedTeams = (sport) =>
  api.get('/teams/featured', { params: { sport } }).then((r) => r.data.data);

// ── Leaderboard ───────────────────────────────────────────────────────────────
export const getLeaderboard = (params) =>
  api.get('/leaderboard', { params }).then((r) => r.data.data);

export const getTopPerformers = (sport) =>
  api.get('/leaderboard/top-performers', { params: { sport } }).then((r) => r.data.data);

// ── Prediction ────────────────────────────────────────────────────────────────
export const predictMatch = (team1, team2, team1IsHome = true) =>
  api.get('/prediction', { params: { team1, team2, team1IsHome } }).then((r) => r.data.data);

// ── Live ──────────────────────────────────────────────────────────────────────
export const getLiveMatches = () =>
  api.get('/live').then((r) => r.data.data);

// ── Insights ──────────────────────────────────────────────────────────────────
export const getPlayerInsights = (id) =>
  api.get(`/insights/player/${id}`).then((r) => r.data.data);

export const getTeamInsights = (id) =>
  api.get(`/insights/team/${id}`).then((r) => r.data.data);

export default api;
