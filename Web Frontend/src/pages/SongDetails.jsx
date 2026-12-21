
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Play,
  Music2,
  FileMusic,
  Languages,
} from "lucide-react";

import {
  getPublicSongDetails,
  getSongSavedLyrics,
} from "../services/songServices";

import { usePlayer } from "../context/PlayerContext";

const fallbackCover =
  "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=700";

const SongDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { playSong } = usePlayer();

  const [song, setSong] = useState(null);
  const [savedLyrics, setSavedLyrics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lyricsLoading, setLyricsLoading] = useState(true);
  const [error, setError] = useState("");
  const [lyricsError, setLyricsError] = useState("");

  useEffect(() => {
    const fetchSong = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await getPublicSongDetails(id);
        setSong(data);
      } catch (err) {
        console.error("Failed to fetch song details:", err);
        setError("Unable to load song details. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchSong();
  }, [id]);

  useEffect(() => {
    const fetchLyrics = async () => {
      try {
        setLyricsLoading(true);
        setLyricsError("");

        const data = await getSongSavedLyrics(id);

        setSavedLyrics(
          Array.isArray(data) ? data : data.results || []
        );
      } catch (err) {
        console.error("Failed to fetch saved lyrics:", err);
        setLyricsError("Unable to load saved lyrics.");
      } finally {
        setLyricsLoading(false);
      }
    };

    fetchLyrics();
  }, [id]);

  const handlePlay = () => {
    if (song?.audio_file) {
      playSong(song, [song]);
    }
  };

  if (loading) {
    return (
      <section className="song-details-page">
        <p>Loading song details...</p>
      </section>
    );
  }

  if (error || !song) {
    return (
      <section className="song-details-page">
        <button className="back-button" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} />
          Back
        </button>
        <p>{error || "Song not found."}</p>
      </section>
    );
  }

  return (
    <section className="song-details-page">
      <button className="back-button" onClick={() => navigate(-1)}>
        <ArrowLeft size={18} />
        Back
      </button>

      {/* Song Information */}
      <div className="song-details-content">
        <div className="song-details-cover">
          <img
            src={song.cover || fallbackCover}
            alt={`${song.title} artwork`}
            onError={(event) => {
              event.currentTarget.onerror = null;
              event.currentTarget.src = fallbackCover;
            }}
          />
        </div>

        <div className="song-details-info">
          <span className="details-label">SONG DETAILS</span>

          <h1>{song.title}</h1>
          <h2>{song.artist}</h2>

          <div className="song-details-tags">
            {song.genre && <span>{song.genre}</span>}
            {song.language && <span>{song.language}</span>}
          </div>

          <button
            className="details-play-button"
            onClick={handlePlay}
            disabled={!song.audio_file}
          >
            <Play size={20} fill="currentColor" />
            {song.audio_file ? "Play Song" : "Audio Not Available"}
          </button>

          <div className="song-details-stats">
            <div>
              <strong>{song.likes_count ?? 0}</strong>
              <span>Likes</span>
            </div>

            <div>
              <strong>{song.play_count ?? 0}</strong>
              <span>Plays</span>
            </div>
          </div>
        </div>
      </div>

      {/* Song Description */}
      <div className="song-description">
        <h3>
          <Music2 size={20} />
          About this song
        </h3>

        <p>
          {song.description || "No description available for this song."}
        </p>
      </div>

      {/* Saved Song Lyrics */}
      <div className="song-lyrics-section">
        <div className="lyrics-section-heading">
          <h3>
            <FileMusic size={21} />
            Song Lyrics
          </h3>

          <span>{savedLyrics.length} saved</span>
        </div>

        {lyricsLoading ? (
          <p className="lyrics-message">Loading lyrics...</p>
        ) : lyricsError ? (
          <p className="lyrics-message">{lyricsError}</p>
        ) : savedLyrics.length === 0 ? (
          <div className="lyrics-empty">
            <FileMusic size={35} />
            <h4>No saved lyrics available</h4>
            <p>
              Lyrics associated with this song will appear here
              after they are saved in AI Lyrics Studio.
            </p>
          </div>
        ) : (
          <div className="saved-lyrics-list">
            {savedLyrics.map((item) => (
              <article className="saved-lyrics-card" key={item.id}>
                <div className="saved-lyrics-title">
                  <div>
                    <h4>{item.title}</h4>

                    {item.language && (
                      <span>
                        <Languages size={14} />
                        {item.language}
                      </span>
                    )}
                  </div>
                </div>

                <div className="saved-lyrics-text">
                  {item.lyrics}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default SongDetails;
