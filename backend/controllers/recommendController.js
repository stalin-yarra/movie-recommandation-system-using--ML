const { spawn } = require("child_process");
const path = require("path");
const Movie = require("../models/Movie");

const getRecommendations = async (req, res, next) => {
  try {
    const movieName = req.params.movie;
    const pythonCommand = process.env.PYTHON_COMMAND || "python";
    const scriptPath = path.resolve(__dirname, "..", process.env.ML_SCRIPT_PATH || "../ml-model/recommendation.py");

    const pythonProcess = spawn(pythonCommand, [scriptPath, movieName]);
    let output = "";
    let errorOutput = "";
    let responseSent = false;

    pythonProcess.stdout.on("data", (data) => {
      output += data.toString();
    });

    pythonProcess.stderr.on("data", (data) => {
      errorOutput += data.toString();
    });

    pythonProcess.on("error", (error) => {
      responseSent = true;
      res.status(500).json({
        success: false,
        message: "Could not start Python recommendation script",
        error: error.message
      });
    });

    pythonProcess.on("close", async (code) => {
      if (responseSent) {
        return;
      }

      if (code !== 0) {
        return res.status(500).json({
          success: false,
          message: "Recommendation script failed",
          error: errorOutput.trim()
        });
      }

      let parsed;

      try {
        parsed = JSON.parse(output);
      } catch (error) {
        return res.status(500).json({
          success: false,
          message: "Invalid recommendation response",
          error: error.message
        });
      }

      if (!parsed.success) {
        return res.status(404).json(parsed);
      }

      const titles = parsed.recommendations.map((item) => item.title);
      const movies = await Movie.find({ title: { $in: titles } });
      const orderedMovies = titles
        .map((title) => movies.find((movie) => movie.title === title))
        .filter(Boolean);

      res.json({
        success: true,
        source: parsed.movie,
        count: orderedMovies.length,
        data: orderedMovies
      });
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRecommendations
};
