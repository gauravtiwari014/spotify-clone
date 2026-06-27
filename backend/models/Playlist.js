const mongoose = require("mongoose");

const PlaylistSchema =
  new mongoose.Schema(
    {
      name: String,

      image: String,

      createdBy: {
        type:
          mongoose.Schema.Types.ObjectId,

        ref: "User",
      },
    },
    {
      timestamps: true,
    }
  );

module.exports =
  mongoose.model(
    "Playlist",
    PlaylistSchema
  );