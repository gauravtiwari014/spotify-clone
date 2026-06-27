import { useEffect, useState } from "react";
import axios from "axios";
import AlbumCard from "../components/AlbumCard";

export default function Library() {

const [playlists,setPlaylists]=useState([]);

const [name,setName]=useState("");

useEffect(()=>{

fetchPlaylists();

},[]);

const fetchPlaylists=async()=>{

const res=await axios.get(
"http://localhost:5000/api/playlists"
);

setPlaylists(res.data);

};

const createPlaylist=async()=>{

if(!name)return;

await axios.post(
"http://localhost:5000/api/playlists",
{
name,
image:"",
}
);

setName("");

fetchPlaylists();

};

const deletePlaylist=async(id)=>{

await axios.delete(
`http://localhost:5000/api/playlists/${id}`
);

fetchPlaylists();

};

return(

<div className="content">

<h1>Your Library</h1>

<div
style={{
display:"flex",
gap:"15px",
margin:"20px 0",
}}
>

<input
className="search"
placeholder="Playlist Name"

value={name}

onChange={(e)=>
setName(e.target.value)
}
/>

<button
className="createBtn"
onClick={createPlaylist}
>

Create Playlist

</button>

</div>

<div className="albumGrid">

{playlists.map((playlist)=>(

<div
key={playlist._id}
style={{
position:"relative",
}}
>

<AlbumCard

title={playlist.name}

artist="Playlist"

image={
playlist.image ||
"https://picsum.photos/300"
}

/>

<button

className="deleteBtn"

onClick={()=>
deletePlaylist(
playlist._id
)
}

>

✕

</button>

</div>

))}

</div>

</div>

);

}