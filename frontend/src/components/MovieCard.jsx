import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <Link
      to={`/movies/${movie._id}`}
      className="group overflow-hidden rounded border border-white/10 bg-zinc-950/70 transition duration-300 hover:-translate-y-1 hover:border-red-500/60 hover:shadow-glow"
    >
      <div className="aspect-[2/3] overflow-hidden bg-zinc-900">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="line-clamp-2 text-base font-bold text-white">{movie.title}</h3>
          <span className="rounded bg-amber-400 px-2 py-1 text-xs font-black text-black">
            {movie.rating}
          </span>
        </div>
        <p className="mt-2 text-sm text-slate-400">{movie.releaseYear}</p>
        <p className="line-clamp-3 mt-3 text-sm leading-6 text-slate-300">{movie.overview}</p>
      </div>
    </Link>
  );
}

export default MovieCard;
