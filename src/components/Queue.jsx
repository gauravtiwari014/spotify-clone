function Queue({ queue }) {
  return (
    <div className="bg-zinc-900 p-5 rounded-2xl text-white">
      <h2 className="text-2xl font-bold mb-5">Queue</h2>

      {queue.map((song, index) => (
        <div
          key={index}
          className="py-2 border-b border-zinc-700"
        >
          {song.title}
        </div>
      ))}
    </div>
  )
}

export default Queue