
import { useEffect, useState } from "react";
import { Search, Compass, Music2 } from "lucide-react";

import {
  getPublicSongs,
  getFavorites,
  addFavorite,
  removeFavorite,
} from "../services/songServices";

import { usePlayer } from "../context/PlayerContext";
import MusicCard from "../components/MusicCard";

const Explore = () => {
  const [songs, setSongs] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [language, setLanguage] = useState("");
  const [loading, setLoading] = useState(true);
  const [favoriteLoadingId, setFavoriteLoadingId] = useState(null);
  const [error, setError] = useState("");

  const { playSong } = usePlayer();

  // Fetch public songs
  useEffect(() => {
    const fetchSongs = async () => {
      try {
        setLoading(true);
        setError("");

        const params = {};

        if (search.trim()) params.search = search.trim();
        if (genre) params.genre = genre;
        if (language) params.language = language;

        const response = await getPublicSongs(params);

        setSongs(
          Array.isArray(response)
            ? response
            : response.results || []
        );
      } catch (err) {
        console.error("Failed to load songs:", err);
        setError("Unable to load songs. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchSongs, 300);

    return () => clearTimeout(timer);
  }, [search, genre, language]);

  // Fetch user's favorites
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const response = await getFavorites();

        setFavorites(
          Array.isArray(response)
            ? response
            : response.results || []
        );
      } catch (err) {
        console.error("Failed to load favorites:", err);
      }
    };

    fetchFavorites();
  }, []);

  // Add or remove favorite
  const handleToggleFavorite = async (song) => {
    if (favoriteLoadingId === song.id) return;

    const existingFavorite = favorites.find(
      (favorite) => Number(favorite.song) === Number(song.id)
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
      console.error("Favorite operation failed:", err);
      alert(
        err.response?.data?.detail ||
        err.response?.data?.message ||
        "Unable to update favorite. Please try again."
      );
    } finally {
      setFavoriteLoadingId(null);
    }
  };

  return (
    <div className="page-container explore-page">

      <div className="page-heading">
        <div>
          <span className="section-eyebrow">
            <Compass size={15} />
            DISCOVER MUSIC
          </span>

          <h1>Explore Music</h1>
          <p>Discover songs shared by the music community.</p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="explore-filters">

        <div className="explore-search">
          <Search size={19} />

          <input
            type="text"
            placeholder="Search songs or artists..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="">All Genres</option>
          <option value="Pop">Pop</option>
          <option value="Rock">Rock</option>
          <option value="Hip Hop">Hip Hop</option>
          <option value="Classical">Classical</option>
          <option value="Jazz">Jazz</option>
          <option value="Romantic">Romantic</option>
          <option value="Melody">Melody</option>
        </select>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="">All Languages</option>
          <option value="English">English</option>
          <option value="Telugu">Telugu</option>
          <option value="Hindi">Hindi</option>
          <option value="Tamil">Tamil</option>
          <option value="Kannada">Kannada</option>
          <option value="Malayalam">Malayalam</option>
        </select>

      </div>

      {/* Song Results */}
      <div className="explore-results-heading">
        <h2>All Songs</h2>
        <span>{songs.length} songs</span>
      </div>

      {loading ? (
        <p className="explore-message">Loading songs...</p>
      ) : error ? (
        <p className="explore-message error">{error}</p>
      ) : songs.length === 0 ? (
        <div className="explore-empty">
          <Music2 size={38} />
          <h3>No songs found</h3>
          <p>Try another search or change your filters.</p>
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

    </div>
  );
};

export default Explore;
