
import { useEffect, useMemo, useState } from "react";
import {
  Clock,
  Play,
  Trash2,
  Search,
  Music2,
  RefreshCw,
} from "lucide-react";

import {
  getListeningHistory,
  deleteListeningHistory,
  getSongDetails,
} from "../services/songServices";

import { usePlayer } from "../context/PlayerContext";

const RecentlyPlayed = () => {
  const { playSong } = usePlayer();

  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [playingId, setPlayingId] = useState(null);

  // Fetch listening history
  const fetchHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getListeningHistory();

      setHistory(
        Array.isArray(data) ? data : data?.results || []
      );
    } catch (err) {
      console.error("History loading failed:", err);
      setError("Unable to load listening history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Remove duplicate songs and keep the latest play.
  const filteredHistory = useMemo(() => {
    const sortedHistory = [...history].sort(
      (a, b) =>
        new Date(b.played_at) - new Date(a.played_at)
    );

    const uniqueSongs = [];
    const seenSongIds = new Set();

    sortedHistory.forEach((item) => {
      const songId =
        typeof item.song === "object"
          ? item.song?.id
          : item.song;

      if (!songId || seenSongIds.has(songId)) return;

      seenSongIds.add(songId);
      uniqueSongs.push(item);
    });

    return uniqueSongs.filter((item) => {
      const title = item.song_title || "";
      const artist = item.song_artist || "";

      return `${title} ${artist}`
        .toLowerCase()
        .includes(search.toLowerCase());
    });
  }, [history, search]);

  // Play song
  const handlePlay = async (item) => {
    try {
      setPlayingId(item.id);

      const songId =
        typeof item.song === "object"
          ? item.song?.id
          : item.song;

      if (!songId) {
        alert("Song information is unavailable.");
        return;
      }

      const song = await getSongDetails(songId);

      if (!song?.audio_file) {
        alert("Audio file is not available.");
        return;
      }

      playSong(song, [song]);
    } catch (err) {
      console.error("Song playback failed:", err);
      alert("Unable to play this song. Please try again.");
    } finally {
      setPlayingId(null);
    }
  };

  // Delete history record
  const handleDelete = async (historyId) => {
    try {
      await deleteListeningHistory(historyId);

      setHistory((previous) =>
        previous.filter((item) => item.id !== historyId)
      );
    } catch (err) {
      console.error("History deletion failed:", err);
      alert("Unable to delete this history record.");
    }
  };

  // Format played date
  const formatDate = (date) => {
    if (!date) return "Unknown date";

    return new Date(date).toLocaleString();
  };

  return (
    <section className="recently-played-page">

      {/* Page heading */}
      <div className="page-heading">
        <div>
          <span className="section-label">
            YOUR MUSIC ACTIVITY
          </span>

          <h1>Recently Played</h1>

          <p>
            Rediscover the music you've been listening to.
          </p>
        </div>

        <button
          onClick={fetchHistory}
          className="refresh-button"
          disabled={loading}
        >
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {/* Search */}
      <div className="history-search">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search songs or artists..."
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
        />
      </div>

      {/* Content */}
      {loading ? (
        <p className="history-message">
          Loading listening history...
        </p>
      ) : error ? (
        <p className="history-message error">
          {error}
        </p>
      ) : filteredHistory.length === 0 ? (
        <div className="history-empty">
          <Music2 size={42} />

          <h3>No listening history found</h3>

          <p>
            Play some songs to see them here.
          </p>
        </div>
      ) : (
        <div className="history-list">

          {filteredHistory.map((item) => (
            <article
              className="history-item"
              key={item.id}
            >
              <div className="history-art">
                <Music2 size={24} />
              </div>

              <div className="history-song-info">
                <h3>
                  {item.song_title || "Unknown song"}
                </h3>

                <p>
                  {item.song_artist || "Unknown artist"}
                </p>

                <span>
                  <Clock size={13} />
                  {formatDate(item.played_at)}
                </span>
              </div>

              <div className="history-actions">

                <button
                  onClick={() => handlePlay(item)}
                  disabled={playingId === item.id}
                  title="Play song"
                  aria-label="Play song"
                >
                  {playingId === item.id ? (
                    <RefreshCw size={18} />
                  ) : (
                    <Play size={18} />
                  )}
                </button>

                <button
                  onClick={() => handleDelete(item.id)}
                  title="Remove from history"
                  aria-label="Remove from history"
                >
                  <Trash2 size={18} />
                </button>

              </div>
            </article>
          ))}

        </div>
      )}

    </section>
  );
};

export default RecentlyPlayed;
