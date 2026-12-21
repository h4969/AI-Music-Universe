
import { useEffect, useState } from "react";
import { Heart, Play, Music2 } from "lucide-react";

import {
  getFavorites,
  removeFavorite,
  getSongDetails,
} from "../services/songServices";

import { usePlayer } from "../context/PlayerContext";

const Favorites = () => {
  const { playSong } = usePlayer();

  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [removingId, setRemovingId] = useState(null);

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getFavorites();

      setFavorites(
        Array.isArray(data) ? data : data?.results || []
      );
    } catch (err) {
      console.error("Favorites loading failed:", err);
      setError("Unable to load your favorite songs.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const handlePlay = async (favorite) => {
    try {
      const songId =
        typeof favorite.song === "object"
          ? favorite.song?.id
          : favorite.song;

      const song = await getSongDetails(songId);

      if (!song?.audio_file) {
        alert("Audio file is not available.");
        return;
      }

      playSong(song, [song]);
    } catch (err) {
      console.error("Playback failed:", err);
      alert("Unable to play this song.");
    }
  };

  const handleRemove = async (favoriteId) => {
    try {
      setRemovingId(favoriteId);

      await removeFavorite(favoriteId);

      setFavorites((previous) =>
        previous.filter((item) => item.id !== favoriteId)
      );
    } catch (err) {
      console.error("Remove favorite failed:", err);
      alert("Unable to remove this favorite.");
    } finally {
      setRemovingId(null);
    }
  };

  return (
    <section className="favorites-page">
      <div className="page-heading">
        <div>
          <span className="section-label">YOUR COLLECTION</span>
          <h1>My Favorites</h1>
          <p>Your personally loved music, all in one place.</p>
        </div>
        <Heart size={32} />
      </div>

      {loading ? (
        <p className="history-message">Loading favorites...</p>
      ) : error ? (
        <p className="history-message error">{error}</p>
      ) : favorites.length === 0 ? (
        <div className="history-empty">
          <Heart size={42} />
          <h3>No favorite songs yet</h3>
          <p>Go to Home and tap the heart on a song to add it here.</p>
        </div>
      ) : (
        <div className="history-list">
          {favorites.map((favorite) => (
            <article className="history-item" key={favorite.id}>
              <div className="history-art">
                <Music2 size={24} />
              </div>

              <div className="history-song-info">
                <h3>{favorite.song_title || "Unknown song"}</h3>
                <p>{favorite.song_artist || "Unknown artist"}</p>
              </div>

              <div className="history-actions">
                <button
                  onClick={() => handlePlay(favorite)}
                  title="Play song"
                  aria-label="Play song"
                >
                  <Play size={18} />
                </button>

                <button
                  onClick={() => handleRemove(favorite.id)}
                  disabled={removingId === favorite.id}
                  title="Remove from favorites"
                  aria-label="Remove from favorites"
                >
                  <Heart size={18} fill="currentColor" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default Favorites;
