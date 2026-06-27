import {
  FaHome,
  FaSearch,
  FaBook,
  FaHeart,
  FaPlus,
} from "react-icons/fa";

import "./Sidebar.css";

function Sidebar() {
  return (
    <div className="sidebar">

      <div className="logo">
        Spotify
      </div>

      <div className="menu">

        <p>
          <FaHome />
          <span>Home</span>
        </p>

        <p>
          <FaSearch />
          <span>Search</span>
        </p>

        <p>
          <FaBook />
          <span>Your Library</span>
        </p>

      </div>

      <div className="playlistMenu">

        <h4>PLAYLISTS</h4>

        <p>
          <FaPlus />
          <span>Create Playlist</span>
        </p>

        <p>
          <FaHeart />
          <span>Liked Songs</span>
        </p>

        <hr />

        <p>Daily Mix 1</p>
        <p>Daily Mix 2</p>
        <p>Top Hits India</p>
        <p>Workout Mix</p>
        <p>Chill Vibes</p>
        <p>Discover Weekly</p>
        <p>Punjabi Hits</p>
        <p>Bollywood 2026</p>

      </div>

    </div>
  );
}

export default Sidebar;