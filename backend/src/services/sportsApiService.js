/**
 * Sports API Service
 * Integrates with CricAPI (cricket) and API-Football (football).
 * Falls back to local mock data when API keys are missing or requests fail.
 */

const axios = require('axios');
const cache = require('./cacheService');
const mockPlayers = require('../../data/mockPlayers.json');
const mockTeams = require('../../data/mockTeams.json');

const CRIC_API_BASE = 'https://api.cricapi.com/v1';
const FOOTBALL_API_BASE = 'https://v3.football.api-sports.io';

/**
 * Generic cached API fetch helper.
 * @param {string} cacheKey
 * @param {Function} fetchFn - Async function that performs the actual API call
 * @param {any} fallback - Value to return if fetch fails
 */
const cachedFetch = async (cacheKey, fetchFn, fallback) => {
  const cached = await cache.get(cacheKey);
  if (cached) return cached;

  try {
    const data = await fetchFn();
    await cache.set(cacheKey, data);
    return data;
  } catch (err) {
    console.warn(`[SportsAPI] Falling back to mock data for key "${cacheKey}": ${err.message}`);
    return fallback;
  }
};

/**
 * Fetch cricket players from CricAPI.
 * Falls back to mock cricket players if API key is missing or request fails.
 * @returns {Promise<Array>}
 */
const getCricketPlayers = async () => {
  const apiKey = process.env.CRIC_API_KEY;
  if (!apiKey || apiKey === 'your_cricapi_key_here' || apiKey === 'mock') {
    return mockPlayers.filter((p) => p.sport === 'cricket');
  }

  return cachedFetch(
    'cricapi:players',
    async () => {
      const res = await axios.get(`${CRIC_API_BASE}/players`, {
        params: { apikey: apiKey, offset: 0 },
        timeout: 8000,
      });
      return res.data?.data || [];
    },
    mockPlayers.filter((p) => p.sport === 'cricket')
  );
};

/**
 * Fetch football players from API-Football.
 * Falls back to mock football players if API key is missing or request fails.
 * @param {number} leagueId - API-Football league ID (default 39 = Premier League)
 * @param {number} season - Season year (default current year)
 * @returns {Promise<Array>}
 */
const getFootballPlayers = async (leagueId = 39, season = new Date().getFullYear()) => {
  const apiKey = process.env.FOOTBALL_API_KEY;
  if (!apiKey || apiKey === 'your_football_api_key_here' || apiKey === 'mock') {
    return mockPlayers.filter((p) => p.sport === 'football');
  }

  return cachedFetch(
    `football:players:${leagueId}:${season}`,
    async () => {
      const res = await axios.get(`${FOOTBALL_API_BASE}/players`, {
        headers: { 'x-apisports-key': apiKey },
        params: { league: leagueId, season },
        timeout: 8000,
      });
      return res.data?.response || [];
    },
    mockPlayers.filter((p) => p.sport === 'football')
  );
};

/**
 * Fetch football teams from API-Football.
 * @param {number} leagueId
 * @param {number} season
 * @returns {Promise<Array>}
 */
const getFootballTeams = async (leagueId = 39, season = new Date().getFullYear()) => {
  const apiKey = process.env.FOOTBALL_API_KEY;
  if (!apiKey || apiKey === 'your_football_api_key_here' || apiKey === 'mock') {
    return mockTeams.filter((t) => t.sport === 'football');
  }

  return cachedFetch(
    `football:teams:${leagueId}:${season}`,
    async () => {
      const res = await axios.get(`${FOOTBALL_API_BASE}/teams`, {
        headers: { 'x-apisports-key': apiKey },
        params: { league: leagueId, season },
        timeout: 8000,
      });
      return res.data?.response || [];
    },
    mockTeams.filter((t) => t.sport === 'football')
  );
};

module.exports = { getCricketPlayers, getFootballPlayers, getFootballTeams };
