import "./ArtistCard.css";

function ArtistCard({ name, image }) {
  return (
    <div className="artist-card">

      <div className="artist-image">

        <img
          src={image}
          alt={name}
        />

      </div>

      <div className="artist-info">

        <h3>{name}</h3>

        <p>Artist</p>

      </div>

      <button className="artist-play">
        ▶
      </button>

    </div>
  );
}

export default ArtistCard;