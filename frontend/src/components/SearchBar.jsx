function SearchBar({ value, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} className="mx-auto mt-8 flex w-full max-w-2xl overflow-hidden rounded border border-white/15 bg-white/10 shadow-2xl backdrop-blur">
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        type="text"
        placeholder="Search movies like Inception, Dune, Avatar..."
        className="min-w-0 flex-1 bg-transparent px-4 py-4 text-white outline-none placeholder:text-slate-400"
      />
      <button
        type="submit"
        className="bg-red-600 px-5 py-4 text-sm font-bold text-white transition hover:bg-red-500 sm:px-8"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;
