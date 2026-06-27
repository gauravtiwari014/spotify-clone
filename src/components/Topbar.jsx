import "./Topbar.css";

function Topbar(){

return(

<div className="topbar">

<div className="navigation">

<button>❮</button>

<button>❯</button>

</div>

<input

className="search"

placeholder="What do you want to play?"

/>

<div className="profile">

<img

src="https://ui-avatars.com/api/?name=Bibek&background=1db954&color=fff"

alt="profile"

/>

<span>Bibek</span>

</div>

</div>

);

}

export default Topbar;