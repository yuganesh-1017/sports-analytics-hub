/**
 * Team Mongoose Model
 * Supports both Cricket and Football teams with sport-specific stats.
 */

const mongoose = require('mongoose');

// ── Season record sub-schema ──────────────────────────────────────────────────
const teamSeasonSchema = new mongoose.Schema(
  {
    season: { type: String, required: true },
    tournament: { type: String, required: true },
    played: { type: Number, default: 0 },
    won: { type: Number, default: 0 },
    lost: { type: Number, default: 0 },
    drawn: { type: Number, default: 0 },
    winPercentage: { type: Number, default: 0 },
    // Cricket-specific
    runsScored: { type: Number, default: 0 },
    runsConceded: { type: Number, default: 0 },
    // Football-specific
    goalsScored: { type: Number, default: 0 },
    goalsConceded: { type: Number, default: 0 },
    points: { type: Number, default: 0 },
    position: { type: Number, default: 0 },
    homeRecord: {
      won: { type: Number, default: 0 },
      lost: { type: Number, default: 0 },
      drawn: { type: Number, default: 0 },
    },
    awayRecord: {
      won: { type: Number, default: 0 },
      lost: { type: Number, default: 0 },
      drawn: { type: Number, default: 0 },
    },
  },
  { _id: false }
);

// ── Main Team schema ──────────────────────────────────────────────────────────
const teamSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    shortName: { type: String, trim: true },
    sport: { type: String, required: true, enum: ['cricket', 'football'] },
    country: { type: String, required: true, trim: true },
    league: { type: String, trim: true },
    logoUrl: { type: String, default: '' },
    founded: { type: Number },
    // Career aggregate
    totalMatches: { type: Number, default: 0 },
    totalWins: { type: Number, default: 0 },
    totalLosses: { type: Number, default: 0 },
    totalDraws: { type: Number, default: 0 },
    winPercentage: { type: Number, default: 0 },
    // Per-season breakdown
    seasonStats: [teamSeasonSchema],
    // Squad (player IDs)
    squad: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Player' }],
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

teamSchema.index({ sport: 1, country: 1 });
teamSchema.index({ name: 'text' });

module.exports = mongoose.model('Team', teamSchema);
