
import { useEffect, useState } from "react";
import {
  Music,
  Search,
  Upload,
  Trash2,
  Disc3,
} from "lucide-react";

import {
  getMySongs,
  deleteSong,
  uploadSong,
} from "../services/songServices";

import MusicCard from "../components/MusicCard";
import { usePlayer } from "../context/PlayerContext";

const Library = () => {
  // Global audio player
  const { playSong, currentSong } = usePlayer();

  // Page states
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("");
  const [language, setLanguage] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);

  // Fetch user's songs
  const fetchSongs = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getMySongs({
        search,
        genre,
        language,
      });

      setSongs(
        Array.isArray(data) ? data : data.results || []
      );
    } catch (err) {
      console.error("Library loading error:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to load your music library."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSongs();
  }, [search, genre, language]);

  // Play selected song through global player
  const handlePlaySong = (song) => {
    const playableSongs = songs.filter(
      (item) => item.audio_file
    );

    if (!song.audio_file) {
      alert("Audio file is not available for this song.");
      return;
    }

    playSong(song, playableSongs);
  };

  // Upload song
  const handleUpload = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setError("Please select an audio file.");
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    try {
      setUploading(true);
      setError("");

      await uploadSong(formData);

      setSelectedFile(null);
      form.reset();

      await fetchSongs();
    } catch (err) {
      console.error("Song upload error:", err);

      const responseData = err.response?.data;

      setError(
        responseData?.detail ||
          responseData?.audio_file?.[0] ||
          "Song upload failed. Please check the form."
      );
    } finally {
      setUploading(false);
    }
  };

  // Delete song
  const handleDelete = async (songId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this song?"
    );

    if (!confirmed) return;

    try {
      await deleteSong(songId);

      setSongs((currentSongs) =>
        currentSongs.filter(
          (song) => song.id !== songId
        )
      );
    } catch (err) {
      console.error("Song deletion error:", err);
      setError("Unable to delete this song.");
    }
  };

  return (
    <div className="library-page">

      {/* Library Header */}
      <div className="library-header">
        <div>
          <p className="section-label">
            YOUR MUSIC COLLECTION
          </p>

          <h1>My Library</h1>

          <p>
            Manage and organize your uploaded music.
          </p>
        </div>

        <div className="library-count">
          <Disc3 size={22} />
          <span>{songs.length} Songs</span>
        </div>
      </div>

      {/* Upload Music */}
      <section className="upload-section">
        <h2>
          <Upload size={20} />
          Upload Music
        </h2>

        <form
          onSubmit={handleUpload}
          className="song-upload-form"
        >
          <div className="upload-fields">
            <input
              name="title"
              type="text"
              placeholder="Song title"
              required
            />

            <input
              name="artist"
              type="text"
              placeholder="Artist name"
              required
            />

            <input
              name="genre"
              type="text"
              placeholder="Genre"
              required
            />

            <input
              name="language"
              type="text"
              placeholder="Language"
              required
            />
          </div>

          <textarea
            name="description"
            placeholder="Song description (optional)"
            rows="3"
          />

          <label className="audio-file-label">
            <Music size={19} />

            {selectedFile
              ? selectedFile.name
              : "Choose MP3, WAV or OGG file (maximum 10 MB)"}

            <input
              type="file"
              name="audio_file"
              accept=".mp3,.wav,.ogg,audio/mpeg,audio/wav,audio/ogg"
              onChange={(event) =>
                setSelectedFile(
                  event.target.files[0] || null
                )
              }
              required
            />
          </label>

          <button
            type="submit"
            className="primary-button"
            disabled={uploading}
          >
            <Upload size={17} />

            {uploading
              ? "Uploading..."
              : "Upload Song"}
          </button>
        </form>
      </section>

      {/* Error Message */}
      {error && (
        <p className="library-error">{error}</p>
      )}

      {/* Songs Section */}
      <section className="library-content">
        <div className="library-toolbar">
          <h2>Your Songs</h2>

          <div className="library-filters">
            <div className="library-search">
              <Search size={18} />

              <input
                type="search"
                placeholder="Search title or artist..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
              />
            </div>

            <input
              type="text"
              placeholder="Filter by genre"
              value={genre}
              onChange={(event) =>
                setGenre(event.target.value)
              }
            />

            <input
              type="text"
              placeholder="Filter by language"
              value={language}
              onChange={(event) =>
                setLanguage(event.target.value)
              }
            />
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <p>Loading your songs...</p>
        ) : songs.length === 0 ? (
          /* Empty State */
          <div className="library-empty">
            <Music size={45} />

            <h3>Your library is empty</h3>

            <p>
              Upload your first song to build your collection.
            </p>
          </div>
        ) : (
          /* Song List */
          <div className="library-song-list">
            {songs.map((song) => (
              <div
                className="library-song-row"
                key={song.id}
              >
                <MusicCard
                  song={song}
                  onPlay={handlePlaySong}
                />

                <div className="library-song-actions">
                  <span>
                    {song.play_count} plays
                  </span>

                  <button
                    className="delete-song-button"
                    onClick={() =>
                      handleDelete(song.id)
                    }
                    aria-label={`Delete ${song.title}`}
                    title="Delete song"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Library;
