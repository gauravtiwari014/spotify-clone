const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const playlistRoutes =
  require("./routes/playlists");

const app = express();

app.use(cors());

app.use(express.json());

app.use(
  "/api/playlists",
  playlistRoutes
);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() =>
    console.log(
      "MongoDB Connected"
    )
  )
  .catch(console.log);

app.get("/", (req, res) => {
  res.send(
    "Spotify Backend Running"
  );
});

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(
    `Server running on ${PORT}`
  )
);