import { useState } from "react";
import axios from "axios";

export default function CreatePlaylist() {
  const [name, setName] = useState("");

  const createPlaylist = async () => {
    const token = localStorage.getItem("token");

    await axios.post(
      "http://localhost:5000/api/playlists",
      { name },
      {
        headers: {
          Authorization: token,
        },
      }
    );

    alert("Playlist Created");
  };

  return (
    <div>
      <input
        placeholder="Playlist Name"
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={createPlaylist}>
        Create Playlist
      </button>
    </div>
  );
}