function SongCard({ song, playSong }) {
  return (
    <div className="bg-zinc-900 p-4 rounded-2xl hover:bg-zinc-800 transition">
      <img
        src={song.image}
        alt={song.title}
        className="w-full h-60 object-cover rounded-xl"
      />

      <h2 className="text-white text-xl font-bold mt-4">
        {song.title}
      </h2>

      <p className="text-zinc-400">
        {song.artist}
      </p>

      <button
        onClick={() => playSong(song)}
        className="mt-4 bg-green-500 text-black px-5 py-2 rounded-full font-bold"
      >
        Play
      </button>
    </div>
  )
}

export default SongCard