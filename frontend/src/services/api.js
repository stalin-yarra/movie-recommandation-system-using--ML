import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL
});

export const getMovies = (params = {}) => api.get("/movies", { params });

export const getMovieById = (id) => api.get(`/movies/${id}`);

export const getRecommendations = (movieTitle) =>
  api.get(`/recommend/${encodeURIComponent(movieTitle)}`);

export default api;
