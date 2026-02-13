const mongoose = require('mongoose');

const strategySchema = new mongoose.Schema({
  owner_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true    // a user must own this strategy
  },
  name: {
    type: String,
    required: true
  },

  description: {
    type: String,
    default: ""
  },

  language_input: {
    type: String,
    required: true
  },

  generated_rules: {
    type: Object,  // JSON rules
    default: {}
  },

  code_blob: {
    type: String,   // Python/JS generated code
    required: true
  },

  initial_capital: {
    type: Number,
    default: 0
  },

  engine_type: {
    type: String,
    enum: ["BACKTEST", "PAPER"],
    default: "BACKTEST"
  },

  visibility: {
    type: String,
    enum: ["PRIVATE", "PUBLIC"],
    default: "PRIVATE"
  },

  created_at: {
    type: Date,
    default: Date.now
  },

  updated_at: {
    type: Date,
    default: Date.now
  }
});

const Strategy = mongoose.model("Strategy", strategySchema);
module.exports = Strategy;
