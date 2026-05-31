import json
import os
import pickle
import sys

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MOVIES_PICKLE_PATH = os.path.join(BASE_DIR, "movies.pkl")
SIMILARITY_PICKLE_PATH = os.path.join(BASE_DIR, "similarity.pkl")


def ensure_model_files():
    if os.path.exists(MOVIES_PICKLE_PATH) and os.path.exists(SIMILARITY_PICKLE_PATH):
        return

    from preprocess import build_model

    build_model()


def load_model():
    ensure_model_files()

    with open(MOVIES_PICKLE_PATH, "rb") as movies_file:
        movies = pickle.load(movies_file)

    with open(SIMILARITY_PICKLE_PATH, "rb") as similarity_file:
        similarity = pickle.load(similarity_file)

    if hasattr(movies, "to_dict"):
        movies = movies.to_dict("records")

    return movies, similarity


def find_movie_index(movies, movie_name):
    normalized_query = movie_name.lower().strip()

    for index, movie in enumerate(movies):
        if movie["title"].lower().strip() == normalized_query:
            return index

    for index, movie in enumerate(movies):
        if normalized_query in movie["title"].lower():
            return index

    return None


def recommend(movie_name, total=5):
    movies, similarity = load_model()
    movie_index = find_movie_index(movies, movie_name)

    if movie_index is None:
        return {
            "success": False,
            "message": f"No movie found for '{movie_name}'",
            "recommendations": []
        }

    distances = list(enumerate(similarity[movie_index]))
    sorted_movies = sorted(distances, reverse=True, key=lambda item: item[1])

    recommendations = []

    for index, score in sorted_movies:
      if index == movie_index:
          continue

      movie = movies[index]
      recommendations.append(
          {
              "id": int(movie["id"]),
              "title": movie["title"],
              "score": round(float(score), 4)
          }
      )

      if len(recommendations) == total:
          break

    return {
        "success": True,
        "movie": movies[movie_index]["title"],
        "recommendations": recommendations
    }


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(
            json.dumps(
                {
                    "success": False,
                    "message": "Please provide a movie name",
                    "recommendations": []
                }
            )
        )
        sys.exit(1)

    movie_name = " ".join(sys.argv[1:])
    result = recommend(movie_name)
    print(json.dumps(result))
