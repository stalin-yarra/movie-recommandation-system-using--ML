import MovieCard from "./MovieCard";

function MovieGrid({ movies }) {
  if (!movies.length) {
    return (
      <div className="rounded border border-white/10 bg-white/5 p-8 text-center text-slate-300">
        No movies found. Try searching another title.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
      {movies.map((movie) => (
        <MovieCard key={movie._id} movie={movie} />
      ))}
    </div>
  );
}

export default MovieGrid;
