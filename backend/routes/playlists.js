const express = require("express");

const Playlist =
  require("../models/Playlist");

const auth =
  require("../middleware/authMiddleware");

const router = express.Router();

/*
GET
*/

router.get("/", auth, async (req, res) => {
  const playlists =
    await Playlist.find({
      createdBy: req.user.id,
    });

  res.json(playlists);
});

/*
POST
*/

router.post("/", auth, async (req, res) => {
  const playlist =
    await Playlist.create({
      name: req.body.name,
      image: req.body.image,
      createdBy: req.user.id,
    });

  res.json(playlist);
});

/*
DELETE
*/

router.delete(
  "/:id",
  auth,
  async (req, res) => {
    await Playlist.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Deleted",
    });
  }
);

module.exports = router;