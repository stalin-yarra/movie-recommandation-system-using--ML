const Movie = require("../models/Movie");

const getMovies = async (req, res, next) => {
  try {
    const { search, trending } = req.query;
    const filter = {};

    if (search) {
      filter.title = { $regex: search, $options: "i" };
    }

    const sort = trending === "true" ? { popularity: -1, rating: -1 } : { title: 1 };
    const movies = await Movie.find(filter).sort(sort).limit(50);

    res.json({
      success: true,
      count: movies.length,
      data: movies
    });
  } catch (error) {
    next(error);
  }
};

const getMovieById = async (req, res, next) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        success: false,
        message: "Movie not found"
      });
    }

    res.json({
      success: true,
      data: movie
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getMovies,
  getMovieById
};
