import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import MovieGrid from "../components/MovieGrid";
import { getMovieById, getRecommendations } from "../services/api";

function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadMovie = async () => {
      try {
        setLoading(true);
        setError("");

        const movieResponse = await getMovieById(id);
        const selectedMovie = movieResponse.data.data;
        setMovie(selectedMovie);

        const recommendationResponse = await getRecommendations(selectedMovie.title);
        setRecommendations(recommendationResponse.data.data);
      } catch (err) {
        setError(err.response?.data?.message || "Could not load movie details.");
      } finally {
        setLoading(false);
      }
    };

    loadMovie();
  }, [id]);

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !movie) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <ErrorMessage message={error || "Movie not found"} />
        <Link to="/" className="mt-6 inline-block text-red-300 hover:text-red-200">
          Back to home
        </Link>
      </main>
    );
  }

  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[320px_1fr] lg:px-8">
        <div className="overflow-hidden rounded border border-white/10 bg-zinc-950 shadow-2xl">
          <img src={movie.posterUrl} alt={movie.title} className="h-full w-full object-cover" />
        </div>

        <div className="flex flex-col justify-center">
          <Link to="/" className="mb-6 text-sm font-semibold text-red-300 hover:text-red-200">
            Back to movies
          </Link>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-400">{movie.releaseYear}</p>
          <h1 className="mt-3 text-4xl font-black text-white sm:text-6xl">{movie.title}</h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300">{movie.overview}</p>

          <div className="mt-7 flex flex-wrap gap-3">
            {movie.genres.map((genre) => (
              <span key={genre} className="rounded bg-white/10 px-3 py-2 text-sm font-semibold text-slate-100">
                {genre}
              </span>
            ))}
          </div>

          <div className="mt-8 grid max-w-xl grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400">Rating</p>
              <p className="mt-1 text-2xl font-black text-amber-300">{movie.rating}</p>
            </div>
            <div className="rounded border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400">Popularity</p>
              <p className="mt-1 text-2xl font-black text-white">{movie.popularity}</p>
            </div>
            <div className="rounded border border-white/10 bg-white/5 p-4">
              <p className="text-sm text-slate-400">ML Method</p>
              <p className="mt-1 text-sm font-bold text-white">TF-IDF + Cosine</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-14 pt-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <p className="text-sm font-semibold text-red-400">Recommended for you</p>
          <h2 className="text-2xl font-black text-white">Similar Movies</h2>
        </div>
        <MovieGrid movies={recommendations} />
      </section>
    </main>
  );
}

export default MovieDetails;
