const mongoose = require("mongoose");

const LikedSongSchema = new mongoose.Schema({
  userId: String,
  songId: String,
  title: String,
  artist: String,
});

module.exports = mongoose.model(
  "LikedSong",
  LikedSongSchema
);