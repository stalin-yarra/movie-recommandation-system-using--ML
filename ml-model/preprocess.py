import os
import pickle

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(BASE_DIR, "..", "dataset", "movies.csv")
MOVIES_PICKLE_PATH = os.path.join(BASE_DIR, "movies.pkl")
SIMILARITY_PICKLE_PATH = os.path.join(BASE_DIR, "similarity.pkl")


def clean_text(value):
    if pd.isna(value):
        return ""
    return str(value).lower().strip()


def build_model(verbose=False):
    movies = pd.read_csv(DATASET_PATH)

    required_columns = ["id", "title", "genres", "keywords", "overview"]
    missing_columns = [column for column in required_columns if column not in movies.columns]

    if missing_columns:
        raise ValueError(f"Dataset is missing required columns: {missing_columns}")

    movies["genres"] = movies["genres"].apply(clean_text)
    movies["keywords"] = movies["keywords"].apply(clean_text)
    movies["overview"] = movies["overview"].apply(clean_text)

    movies["tags"] = movies["genres"] + " " + movies["keywords"] + " " + movies["overview"]

    vectorizer = TfidfVectorizer(stop_words="english", max_features=5000)
    vectors = vectorizer.fit_transform(movies["tags"])
    similarity = cosine_similarity(vectors)

    model_movies = movies[
        [
            "id",
            "title",
            "genres",
            "keywords",
            "overview",
            "release_year",
            "rating",
            "popularity",
            "poster_url",
            "tags"
        ]
    ].copy()

    with open(MOVIES_PICKLE_PATH, "wb") as movies_file:
        pickle.dump(model_movies, movies_file)

    with open(SIMILARITY_PICKLE_PATH, "wb") as similarity_file:
        pickle.dump(similarity, similarity_file)

    if verbose:
        print("ML model files created successfully")
        print(f"Movies saved to: {MOVIES_PICKLE_PATH}")
        print(f"Similarity saved to: {SIMILARITY_PICKLE_PATH}")


if __name__ == "__main__":
    build_model(verbose=True)
