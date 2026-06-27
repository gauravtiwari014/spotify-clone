function Lyrics({ lyrics }) {
  return (
    <div className="bg-zinc-900 p-5 rounded-2xl text-white mt-8 whitespace-pre-wrap">
      <h2 className="text-2xl font-bold mb-5">Lyrics</h2>

      <p>{lyrics}</p>
    </div>
  )
}

export default Lyrics