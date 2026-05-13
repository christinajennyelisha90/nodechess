const mongoose = require("mongoose");

const gameSchema = new mongoose.Schema({
  username: String,
  opponent: String,
  result: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Game", gameSchema);