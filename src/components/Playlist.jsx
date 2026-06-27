function Playlist({ playlists }) {
  return (
    <div className="bg-zinc-900 p-5 rounded-2xl text-white mt-8">
      <h2 className="text-2xl font-bold mb-5">
        Playlists
      </h2>

      {playlists.map((playlist, index) => (
        <div
          key={index}
          className="py-2 border-b border-zinc-700"
        >
          {playlist.name}
        </div>
      ))}
    </div>
  )
}

export default Playlist