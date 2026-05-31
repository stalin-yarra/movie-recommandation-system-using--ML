# Movie Recommendation System

A beginner-friendly full-stack Movie Recommendation System built for an internship assignment. Users can browse trending movies, search movie titles, view movie details, and get similar movie recommendations.

The recommendation engine uses content-based filtering with TF-IDF vectorization and cosine similarity on movie genres, keywords, and overviews.

## Features

- Search movies by title
- Browse trending movies
- View movie details, genres, rating, popularity, and poster
- Get top 5 similar movie recommendations
- Clean Netflix/IMDb-inspired dark UI
- REST API with Express.js
- MongoDB database with seed script
- Python ML scripts using Pandas and Scikit-learn

## Tech Stack

- Frontend: React.js, Vite, Tailwind CSS, Axios, React Router
- Backend: Node.js, Express.js, Mongoose
- Machine Learning: Python, Pandas, Scikit-learn
- Database: MongoDB

## Folder Structure

```text
movie-recommendation-system/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── middlewareError.js
│   ├── package.json
│   ├── seed.js
│   └── server.js
├── dataset/
│   └── movies.csv
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   └── tailwind.config.js
├── ml-model/
│   ├── preprocess.py
│   ├── recommendation.py
│   ├── movies.pkl
│   ├── similarity.pkl
│   └── requirements.txt
├── .gitignore
└── README.md
```

## Prerequisites

Install these tools first:

- Node.js
- Python 3.9+
- MongoDB Community Server or MongoDB Atlas

## 1. Set Up the ML Model

Open a terminal in the project root:

```bash
cd movie-recommendation-system/ml-model
pip install -r requirements.txt
python preprocess.py
```

This creates:

- `movies.pkl`
- `similarity.pkl`

You can test recommendations directly:

```bash
python recommendation.py "Inception"
```

## 2. Set Up the Backend

Open a new terminal:

```bash
cd movie-recommendation-system/backend
npm install
copy .env.example .env
```

For macOS/Linux, use:

```bash
cp .env.example .env
```

Make sure MongoDB is running locally. The default `.env` value is:

```text
MONGO_URI=mongodb://127.0.0.1:27017/movie_recommendation_system
```

Seed the database:

```bash
npm run seed
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

## Backend APIs

```text
GET /api/movies
GET /api/movies?search=inception
GET /api/movies?trending=true
GET /api/movies/:id
GET /api/recommend/:movie
```

Example:

```text
http://localhost:5000/api/recommend/Inception
```

## 3. Set Up the Frontend

Open another terminal:

```bash
cd movie-recommendation-system/frontend
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## How It Works

1. `dataset/movies.csv` stores sample movie data.
2. `ml-model/preprocess.py` cleans the data and combines `genres + keywords + overview`.
3. TF-IDF converts text into numeric vectors.
4. Cosine similarity calculates how close movies are to each other.
5. `ml-model/recommendation.py` returns the top 5 most similar movies.
6. Express calls the Python script from `GET /api/recommend/:movie`.
7. React displays recommendations on the movie details page.

## Recommended Run Order

```bash
# Terminal 1
cd movie-recommendation-system/ml-model
pip install -r requirements.txt
python preprocess.py

# Terminal 2
cd movie-recommendation-system/backend
npm install
copy .env.example .env
npm run seed
npm run dev

# Terminal 3
cd movie-recommendation-system/frontend
npm install
npm run dev
```

## Notes

- The included dataset is intentionally small so the project is easy to understand and run in one day.
- You can replace `dataset/movies.csv` with a larger MovieLens or TMDB dataset later.
- If your system uses `python3` instead of `python`, set this in `backend/.env`:

```text
PYTHON_COMMAND=python3
```
