
import { useEffect, useState } from "react";
import { Sparkles, Music2, RefreshCw } from "lucide-react";

import {
  getRecommendedSongs,
  getFavorites,
  addFavorite,
  removeFavorite,
} from "../services/songServices";

import { usePlayer } from "../context/PlayerContext";
import MusicCard from "../components/MusicCard";

const Recommended = () => {
  const { playSong } = usePlayer();

  const [songs, setSongs] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favoriteLoadingId, setFavoriteLoadingId] = useState(null);
  const [error, setError] = useState("");

  const fetchRecommendedSongs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getRecommendedSongs();

      setSongs(
        Array.isArray(response)
          ? response
          : response.results || []
      );
    } catch (err) {
      console.error("Recommended songs loading failed:", err);
      setError("Unable to load recommended songs.");
    } finally {
      setLoading(false);
    }
  };

  const fetchFavorites = async () => {
    try {
      const response = await getFavorites();

      setFavorites(
        Array.isArray(response)
          ? response
          : response.results || []
      );
    } catch (err) {
      console.error("Favorites loading failed:", err);
    }
  };

  useEffect(() => {
    fetchRecommendedSongs();
    fetchFavorites();
  }, []);

  const handleToggleFavorite = async (song) => {
    if (favoriteLoadingId === song.id) return;

    const existingFavorite = favorites.find(
      (favorite) =>
        Number(favorite.song) === Number(song.id)
    );

    try {
      setFavoriteLoadingId(song.id);

      if (existingFavorite) {
        await removeFavorite(existingFavorite.id);

        setFavorites((previous) =>
          previous.filter(
            (favorite) => favorite.id !== existingFavorite.id
          )
        );
      } else {
        const response = await addFavorite(song.id);

        setFavorites((previous) => [
          ...previous,
          response,
        ]);
      }
    } catch (err) {
      console.error("Favorite update failed:", err);

      alert(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Unable to update favorite."
      );
    } finally {
      setFavoriteLoadingId(null);
    }
  };

  return (
    <section className="page-container recommended-page">
      <div className="page-heading">
        <div>
          <span className="section-eyebrow">
            <Sparkles size={15} />
            PERSONALIZED MUSIC
          </span>

          <h1>Recommended for You</h1>

          <p>
            Discover new music based on the genres you enjoy.
          </p>
        </div>
      </div>

      <div className="explore-results-heading">
        <h2>Made for You</h2>

        <button
          onClick={() => {
            fetchRecommendedSongs();
            fetchFavorites();
          }}
          title="Refresh recommendations"
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {loading ? (
        <p className="explore-message">
          Finding music for you...
        </p>
      ) : error ? (
        <p className="explore-message error">{error}</p>
      ) : songs.length === 0 ? (
        <div className="explore-empty">
          <Music2 size={40} />

          <h3>No recommendations yet</h3>

          <p>
            Like some songs to help us discover your music preferences.
          </p>
        </div>
      ) : (
        <div className="music-grid">
          {songs.map((song) => {
            const isFavorite = favorites.some(
              (favorite) =>
                Number(favorite.song) === Number(song.id)
            );

            return (
              <MusicCard
                key={song.id}
                song={song}
                onPlay={() => playSong(song, songs)}
                isFavorite={isFavorite}
                onToggleFavorite={handleToggleFavorite}
                favoriteLoading={favoriteLoadingId === song.id}
              />
            );
          })}
        </div>
      )}
    </section>
  );
};

export default Recommended;
