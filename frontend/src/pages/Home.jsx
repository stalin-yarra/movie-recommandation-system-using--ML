import { useEffect, useState } from "react";
import ErrorMessage from "../components/ErrorMessage";
import LoadingSpinner from "../components/LoadingSpinner";
import MovieGrid from "../components/MovieGrid";
import SearchBar from "../components/SearchBar";
import { getMovies } from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [trending, setTrending] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [heading, setHeading] = useState("Browse Movies");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMovies = async (params = {}) => {
    try {
      setLoading(true);
      setError("");
      const response = await getMovies(params);
      setMovies(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Could not load movies. Please check the backend server.");
    } finally {
      setLoading(false);
    }
  };

  const fetchTrending = async () => {
    try {
      const response = await getMovies({ trending: true });
      setTrending(response.data.data.slice(0, 10));
    } catch (err) {
      setError(err.response?.data?.message || "Could not load trending movies.");
    }
  };

  useEffect(() => {
    fetchMovies();
    fetchTrending();
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmedSearch = searchTerm.trim();

    if (!trimmedSearch) {
      setHeading("Browse Movies");
      fetchMovies();
      return;
    }

    setHeading(`Search results for "${trimmedSearch}"`);
    fetchMovies({ search: trimmedSearch });
  };

  return (
    <main>
      <section className="mx-auto max-w-7xl px-4 pb-14 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-red-400">Content-based ML recommender</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-white sm:text-6xl">
            Find movies that match your taste.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Search a movie, open details, and get recommendations powered by TF-IDF vectorization and cosine similarity.
          </p>
        </div>

        <SearchBar value={searchTerm} onChange={setSearchTerm} onSubmit={handleSearch} />
      </section>

      <section id="trending" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-red-400">Popular now</p>
            <h2 className="text-2xl font-black text-white">Trending Movies</h2>
          </div>
        </div>
        <MovieGrid movies={trending} />
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-red-400">Explore collection</p>
            <h2 className="text-2xl font-black text-white">{heading}</h2>
          </div>
        </div>

        <ErrorMessage message={error} />
        {loading ? <LoadingSpinner /> : <MovieGrid movies={movies} />}
      </section>
    </main>
  );
}

export default Home;
