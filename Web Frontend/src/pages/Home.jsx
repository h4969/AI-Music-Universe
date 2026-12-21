
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Headphones,
} from "lucide-react";

import MusicCard from "../components/MusicCard";

import {
  getPopularSongs,
  getFavorites,
  addFavorite,
  removeFavorite,
} from "../services/songServices";

import { usePlayer } from "../context/PlayerContext";

const Home = () => {
  const navigate = useNavigate();
  const { playSong } = usePlayer();

  const [songs, setSongs] = useState([]);
  const [favorites, setFavorites] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [favoriteLoadingId, setFavoriteLoadingId] =
    useState(null);

  // Fetch popular songs
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getPopularSongs();

        const songList = Array.isArray(data)
          ? data
          : data?.results || [];

        setSongs(songList);
      } catch (err) {
        console.error("Failed to fetch songs:", err);

        setError(
          err.response?.data?.detail ||
            "Unable to load music. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSongs();
  }, []);

  // Fetch user's favorites
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const data = await getFavorites();

        const favoriteList = Array.isArray(data)
          ? data
          : data?.results || [];

        setFavorites(favoriteList);
      } catch (err) {
        console.error("Failed to fetch favorites:", err);
      }
    };

    fetchFavorites();
  }, []);

  // Check whether a song is already favorited
  const findFavorite = (songId) => {
    return favorites.find((favorite) => {
      const favoriteSongId =
        typeof favorite.song === "object"
          ? favorite.song?.id
          : favorite.song;

      return Number(favoriteSongId) === Number(songId);
    });
  };

  // Add or remove favorite
  const handleToggleFavorite = async (song) => {
    if (!song?.id || favoriteLoadingId !== null) return;

    try {
      setFavoriteLoadingId(song.id);

      const existingFavorite = findFavorite(song.id);

      if (existingFavorite) {
        await removeFavorite(existingFavorite.id);

        setFavorites((previous) =>
          previous.filter(
            (favorite) =>
              favorite.id !== existingFavorite.id
          )
        );
      } else {
        const newFavorite = await addFavorite(song.id);

        setFavorites((previous) => [
          ...previous,
          newFavorite,
        ]);
      }
    } catch (err) {
      console.error("Favorite update failed:", err);

      const message =
        err.response?.data?.non_field_errors?.[0] ||
        err.response?.data?.song?.[0] ||
        err.response?.data?.detail ||
        "Unable to update favorites. Please try again.";

      alert(message);
    } finally {
      setFavoriteLoadingId(null);
    }
  };

  // Play selected song
  const handlePlaySong = (song) => {
    const playableSongs = songs
      .filter((item) => item.audio_file)
      .slice(0, 8);

    if (!song.audio_file) {
      alert("Audio file is not available for this song.");
      return;
    }

    playSong(song, playableSongs);
  };

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">

          <span className="eyebrow">
            <Sparkles size={15} />
            YOUR PERSONAL AI MUSIC WORLD
          </span>

          <h1>
            Music without
            <br />
            <span>limits.</span>
          </h1>

          <p>
            Discover new sounds, create original lyrics and turn
            your musical imagination into reality.
          </p>

          <div className="hero-actions">

            <button
              className="primary-button"
              onClick={() => navigate("/generate-music")}
            >
              <Sparkles size={18} />
              Create with AI
            </button>

            <button
              className="secondary-button"
              onClick={() => navigate("/explore")}
            >
              Explore Music
              <ArrowRight size={17} />
            </button>

          </div>
        </div>

        <div className="hero-art">
          <div className="hero-orb">
            <Headphones size={90} strokeWidth={1.2} />
          </div>

          <span className="floating-note note-one">♫</span>
          <span className="floating-note note-two">♪</span>
        </div>
      </section>

      {/* Popular Music Section */}
      <section className="music-section">

        <div className="section-heading">

          <div>
            <p className="section-label">
              YOUR NEXT FAVORITE
            </p>

            <h2>Popular Music</h2>
          </div>

          <button
            className="text-button"
            onClick={() => navigate("/explore")}
          >
            View all
            <ArrowRight size={16} />
          </button>

        </div>

        {/* Loading State */}
        {loading && (
          <p className="music-status">
            Loading popular songs...
          </p>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="music-status">
            <p>{error}</p>

            <button
              className="secondary-button"
              onClick={() => window.location.reload()}
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && songs.length === 0 && (
          <p className="music-status">
            No songs are available yet.
            Upload your first song to get started!
          </p>
        )}

        {/* Song Cards */}
        {!loading && !error && songs.length > 0 && (
          <div className="music-grid">

            {songs.slice(0, 8).map((song) => {
              const favorite = findFavorite(song.id);

              return (
                <MusicCard
                  key={song.id}
                  song={song}
                  onPlay={handlePlaySong}
                  isFavorite={Boolean(favorite)}
                  onToggleFavorite={handleToggleFavorite}
                  favoriteLoading={
                    favoriteLoadingId === song.id
                  }
                />
              );
            })}

          </div>
        )}

      </section>
    </div>
  );
};

export default Home;
