const mongoose = require("mongoose");

const movieSchema = new mongoose.Schema(
  {
    tmdbId: {
      type: Number,
      required: true,
      unique: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    genres: {
      type: [String],
      default: []
    },
    keywords: {
      type: [String],
      default: []
    },
    overview: {
      type: String,
      required: true
    },
    releaseYear: {
      type: Number,
      required: true
    },
    rating: {
      type: Number,
      required: true
    },
    popularity: {
      type: Number,
      required: true
    },
    posterUrl: {
      type: String,
      required: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", movieSchema);
