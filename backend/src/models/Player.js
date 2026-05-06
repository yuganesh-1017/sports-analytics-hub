/**
 * Player Mongoose Model
 * Supports both Cricket and Football players with sport-specific stats.
 */

const mongoose = require('mongoose');

// ── Cricket-specific stats sub-schema ────────────────────────────────────────
const cricketStatsSchema = new mongoose.Schema(
  {
    matches: { type: Number, default: 0 },
    innings: { type: Number, default: 0 },
    runs: { type: Number, default: 0 },
    battingAverage: { type: Number, default: 0 },
    strikeRate: { type: Number, default: 0 },
    centuries: { type: Number, default: 0 },
    halfCenturies: { type: Number, default: 0 },
    highestScore: { type: Number, default: 0 },
    wickets: { type: Number, default: 0 },
    bowlingAverage: { type: Number, default: 0 },
    economyRate: { type: Number, default: 0 },
    fiveWicketHauls: { type: Number, default: 0 },
  },
  { _id: false }
);

// ── Football-specific stats sub-schema ───────────────────────────────────────
const footballStatsSchema = new mongoose.Schema(
  {
    matches: { type: Number, default: 0 },
    goals: { type: Number, default: 0 },
    assists: { type: Number, default: 0 },
    passAccuracy: { type: Number, default: 0 },
    cleanSheets: { type: Number, default: 0 },
    tackles: { type: Number, default: 0 },
    yellowCards: { type: Number, default: 0 },
    redCards: { type: Number, default: 0 },
    minutesPlayed: { type: Number, default: 0 },
    rating: { type: Number, default: 0 },
  },
  { _id: false }
);

// ── Season performance entry ──────────────────────────────────────────────────
const seasonStatsSchema = new mongoose.Schema(
  {
    season: { type: String, required: true },          // e.g. "2023", "2022-23"
    tournament: { type: String, required: true },       // e.g. "IPL", "Premier League"
    cricketStats: cricketStatsSchema,
    footballStats: footballStatsSchema,
    homeStats: { type: mongoose.Schema.Types.Mixed },   // subset of stats for home matches
    awayStats: { type: mongoose.Schema.Types.Mixed },   // subset of stats for away matches
  },
  { _id: false }
);

// ── Main Player schema ────────────────────────────────────────────────────────
const playerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    sport: { type: String, required: true, enum: ['cricket', 'football'] },
    country: { type: String, required: true, trim: true },
    role: {
      type: String,
      required: true,
      // Cricket roles
      enum: ['batsman', 'bowler', 'all-rounder', 'wicket-keeper',
             // Football roles
             'striker', 'midfielder', 'defender', 'goalkeeper'],
    },
    team: { type: String, trim: true },
    league: { type: String, trim: true },
    age: { type: Number },
    imageUrl: { type: String, default: '' },
    // Career aggregate stats
    cricketStats: cricketStatsSchema,
    footballStats: footballStatsSchema,
    // Per-season breakdown
    seasonStats: [seasonStatsSchema],
    // Computed fields for quick leaderboard queries
    totalMatches: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// ── Indexes for common query patterns ────────────────────────────────────────
playerSchema.index({ sport: 1, country: 1 });
playerSchema.index({ sport: 1, role: 1 });
playerSchema.index({ name: 'text' });

module.exports = mongoose.model('Player', playerSchema);
