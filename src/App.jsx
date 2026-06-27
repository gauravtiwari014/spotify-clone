import "./App.css";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Player from "./components/Player";

import arijit from "./assets/artists/arijit.jpg";
import atif from "./assets/artists/atif.jpg";
import shreya from "./assets/artists/shreya.jpg";
import jubin from "./assets/artists/jubin.jpg";
import neha from "./assets/artists/neha.jpg";
import diljit from "./assets/artists/diljit.jpg";

function App() {

const artists=[
{name:"Arijit Singh",image:arijit},
{name:"Atif Aslam",image:atif},
{name:"Shreya Ghoshal",image:shreya},
{name:"Jubin Nautiyal",image:jubin},
{name:"Neha Kakkar",image:neha},
{name:"Diljit Dosanjh",image:diljit},
];

const albums=[
{
title:"Kesariya",
artist:"Arijit Singh",
image:arijit,
},
{
title:"Raataan Lambiyan",
artist:"Jubin Nautiyal",
image:jubin,
},
{
title:"Jeene Laga Hoon",
artist:"Atif Aslam",
image:atif,
},
{
title:"Apna Bana Le",
artist:"Arijit Singh",
image:arijit,
},
{
title:"Heeriye",
artist:"Arijit Singh",
image:arijit,
},
{
title:"Tum Hi Ho",
artist:"Arijit Singh",
image:arijit,
},
];

return(

<div className="app">

<Sidebar/>

<div className="content">

<Topbar/>

<h1 className="heading">
Good Evening
</h1>

<div className="artistGrid">

{artists.map((artist)=>(
<div className="artistCard" key={artist.name}>

<img
src={artist.image}
alt={artist.name}
/>

<div>

<h3>{artist.name}</h3>

<p>Artist</p>

</div>

</div>
))}

</div>

<h2 className="sectionTitle">
Recently Played
</h2>

<div className="albumGrid">

{albums.map((album,index)=>(

<div
className="albumCard"
key={index}
>

<img
src={album.image}
alt={album.title}
/>

<h3>{album.title}</h3>

<p>{album.artist}</p>

<button>
▶
</button>

</div>

))}

</div>

<h2 className="sectionTitle">
Made For You
</h2>

<div className="albumGrid">

{albums.map((album,index)=>(

<div
className="albumCard"
key={index}
>

<img
src={album.image}
alt={album.title}
/>

<h3>{album.title}</h3>

<p>{album.artist}</p>

<button>
▶
</button>

</div>

))}

</div>

</div>

<Player/>

</div>

);

}

export default App;