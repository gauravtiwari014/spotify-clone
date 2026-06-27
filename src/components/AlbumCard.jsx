import "./AlbumCard.css";

function AlbumCard({

title,

artist,

image,

}){

return(

<div className="album-card">

<div className="album-image">

<img

src={image}

alt={title}

/>

<button>

▶

</button>

</div>

<div className="album-info">

<h3>

{title}

</h3>

<p>

{artist}

</p>

</div>

</div>

);

}

export default AlbumCard;