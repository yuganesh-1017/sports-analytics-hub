/**
 * Match Mongoose Model
 * Stores historical match data for both Cricket and Football.
 */

const mongoose = require('mongoose');

const playerPerformanceSchema = new mongoose.Schema(
  {
    player: { type: mongoose.Schema.Types.ObjectId, ref: 'Player' },
    playerName: { type: String },
    // Cricket
    runs: { type: Number },
    wickets: { type: Number },
    strikeRate: { type: Number },
    economy: { type: Number },
    // Football
    goals: { type: Number },
    assists: { type: Number },
    rating: { type: Number },
  },
  { _id: false }
);

const matchSchema = new mongoose.Schema(
  {
    sport: { type: String, required: true, enum: ['cricket', 'football'] },
    tournament: { type: String, required: true },
    season: { type: String, required: true },
    date: { type: Date, required: true },
    venue: { type: String },
    isHome: { type: Boolean, default: false },   // from team1's perspective
    team1: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
    team2: { type: mongoose.Schema.Types.ObjectId, ref: 'Team', required: true },
    team1Name: { type: String },
    team2Name: { type: String },
    winner: { type: mongoose.Schema.Types.ObjectId, ref: 'Team' },
    winnerName: { type: String },
    isDraw: { type: Boolean, default: false },
    // Cricket result
    team1Score: { type: String },   // e.g. "245/6"
    team2Score: { type: String },
    // Football result
    team1Goals: { type: Number },
    team2Goals: { type: Number },
    playerPerformances: [playerPerformanceSchema],
  },
  { timestamps: true }
);

matchSchema.index({ sport: 1, season: 1 });
matchSchema.index({ team1: 1, team2: 1 });

module.exports = mongoose.model('Match', matchSchema);
