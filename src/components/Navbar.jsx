function Navbar() {
  return (
    <div className="p-5 bg-zinc-900 flex justify-between items-center">
      <input
        type="text"
        placeholder="Search songs..."
        className="bg-zinc-800 px-5 py-2 rounded-full w-96 outline-none text-white"
      />

      <button className="bg-white text-black px-5 py-2 rounded-full font-bold">
        Login
      </button>
    </div>
  )
}

export default Navbar