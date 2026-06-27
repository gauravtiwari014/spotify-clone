import { useState } from "react";
import AlbumCard from "../components/AlbumCard";

import arijit from "../assets/artists/arijit.jpg";
import atif from "../assets/artists/atif.jpg";
import shreya from "../assets/artists/shreya.jpg";
import jubin from "../assets/artists/jubin.jpg";
import neha from "../assets/artists/neha.jpg";
import diljit from "../assets/artists/diljit.jpg";

function Search() {
  const [query, setQuery] = useState("");

  const songs = [
    {
      title: "Kesariya",
      artist: "Arijit Singh",
      image: arijit,
      type: "Song",
    },
    {
      title: "Tum Hi Ho",
      artist: "Arijit Singh",
      image: arijit,
      type: "Song",
    },
    {
      title: "Heeriye",
      artist: "Arijit Singh",
      image: arijit,
      type: "Song",
    },
    {
      title: "Jeene Laga Hoon",
      artist: "Atif Aslam",
      image: atif,
      type: "Song",
    },
    {
      title: "Tera Hone Laga Hoon",
      artist: "Atif Aslam",
      image: atif,
      type: "Song",
    },
    {
      title: "Raataan Lambiyan",
      artist: "Jubin Nautiyal",
      image: jubin,
      type: "Song",
    },
    {
      title: "Apna Bana Le",
      artist: "Arijit Singh",
      image: arijit,
      type: "Song",
    },
    {
      title: "Agar Tum Saath Ho",
      artist: "Shreya Ghoshal",
      image: shreya,
      type: "Song",
    },
    {
      title: "Dil Diyan Gallan",
      artist: "Atif Aslam",
      image: atif,
      type: "Song",
    },
    {
      title: "Kala Chashma",
      artist: "Neha Kakkar",
      image: neha,
      type: "Song",
    },
    {
      title: "Born To Shine",
      artist: "Diljit Dosanjh",
      image: diljit,
      type: "Song",
    },
  ];

  const filteredSongs = songs.filter(
    (song) =>
      song.title
        .toLowerCase()
        .includes(query.toLowerCase()) ||
      song.artist
        .toLowerCase()
        .includes(query.toLowerCase())
  );

  return (
    <div className="content">

      <h1 className="heading">
        Search
      </h1>

      <input
        className="search"
        placeholder="What do you want to listen to?"
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
      />

      <h2
        className="sectionTitle"
        style={{ marginTop: "35px" }}
      >
        Browse All
      </h2>

      <div className="albumGrid">
        {filteredSongs.length === 0 ? (
          <h3>No Results Found</h3>
        ) : (
          filteredSongs.map((song) => (
            <AlbumCard
              key={song.title}
              title={song.title}
              artist={song.artist}
              image={song.image}
            />
          ))
        )}
      </div>

    </div>
  );
}

export default Search;