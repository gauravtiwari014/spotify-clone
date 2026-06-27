import ArtistCard from "../components/ArtistCard";
import AlbumCard from "../components/AlbumCard";

import arijit from "../assets/artists/arijit.jpg";
import atif from "../assets/artists/atif.jpg";
import shreya from "../assets/artists/shreya.jpg";
import jubin from "../assets/artists/jubin.jpg";
import neha from "../assets/artists/neha.jpg";
import diljit from "../assets/artists/diljit.jpg";

function Home() {
  const artists = [
    {
      name: "Arijit Singh",
      image: arijit,
    },
    {
      name: "Atif Aslam",
      image: atif,
    },
    {
      name: "Shreya Ghoshal",
      image: shreya,
    },
    {
      name: "Jubin Nautiyal",
      image: jubin,
    },
    {
      name: "Neha Kakkar",
      image: neha,
    },
    {
      name: "Diljit Dosanjh",
      image: diljit,
    },
  ];

  const recentlyPlayed = [
    {
      title: "Kesariya",
      artist: "Arijit Singh",
      image: arijit,
    },
    {
      title: "Apna Bana Le",
      artist: "Arijit Singh",
      image: arijit,
    },
    {
      title: "Raataan Lambiyan",
      artist: "Jubin Nautiyal",
      image: jubin,
    },
    {
      title: "Jeene Laga Hoon",
      artist: "Atif Aslam",
      image: atif,
    },
    {
      title: "Heeriye",
      artist: "Arijit Singh",
      image: arijit,
    },
    {
      title: "Tum Hi Ho",
      artist: "Arijit Singh",
      image: arijit,
    },
  ];

  const madeForYou = [
    {
      title: "Daily Mix 1",
      artist: "Arijit Singh",
      image: arijit,
    },
    {
      title: "Daily Mix 2",
      artist: "Atif Aslam",
      image: atif,
    },
    {
      title: "Daily Mix 3",
      artist: "Shreya Ghoshal",
      image: shreya,
    },
    {
      title: "Daily Mix 4",
      artist: "Jubin Nautiyal",
      image: jubin,
    },
  ];

  return (
    <div className="home">

      <h1 className="heading">
        Good Evening
      </h1>

      <div className="artistGrid">
        {artists.map((artist) => (
          <ArtistCard
            key={artist.name}
            name={artist.name}
            image={artist.image}
          />
        ))}
      </div>

      <h2 className="sectionTitle">
        Recently Played
      </h2>

      <div className="albumGrid">
        {recentlyPlayed.map((album) => (
          <AlbumCard
            key={album.title}
            title={album.title}
            artist={album.artist}
            image={album.image}
          />
        ))}
      </div>

      <h2 className="sectionTitle">
        Made For You
      </h2>

      <div className="albumGrid">
        {madeForYou.map((album) => (
          <AlbumCard
            key={album.title}
            title={album.title}
            artist={album.artist}
            image={album.image}
          />
        ))}
      </div>

      <h2 className="sectionTitle">
        Popular Artists
      </h2>

      <div className="artistGrid">
        {artists.map((artist) => (
          <ArtistCard
            key={artist.name + "-popular"}
            name={artist.name}
            image={artist.image}
          />
        ))}
      </div>

      <h2 className="sectionTitle">
        Trending Now
      </h2>

      <div className="albumGrid">
        {recentlyPlayed.map((album) => (
          <AlbumCard
            key={album.title + "-trend"}
            title={album.title}
            artist={album.artist}
            image={album.image}
          />
        ))}
      </div>

    </div>
  );
}

export default Home;