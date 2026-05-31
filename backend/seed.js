const path = require("path");
const dotenv = require("dotenv");
const csv = require("csvtojson");
const connectDB = require("./config/db");
const Movie = require("./models/Movie");

dotenv.config();

const seedMovies = async () => {
  await connectDB();

  const datasetPath = path.resolve(__dirname, "../dataset/movies.csv");
  const rows = await csv().fromFile(datasetPath);

  const movies = rows.map((row) => ({
    tmdbId: Number(row.id),
    title: row.title,
    genres: row.genres.split(" ").filter(Boolean),
    keywords: row.keywords.split(" ").filter(Boolean),
    overview: row.overview,
    releaseYear: Number(row.release_year),
    rating: Number(row.rating),
    popularity: Number(row.popularity),
    posterUrl: row.poster_url
  }));

  await Movie.deleteMany({});
  await Movie.insertMany(movies);

  console.log(`Seeded ${movies.length} movies`);
  process.exit(0);
};

seedMovies().catch((error) => {
  console.error(error);
  process.exit(1);
});
