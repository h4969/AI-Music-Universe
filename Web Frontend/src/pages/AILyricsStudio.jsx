
import { useEffect, useState } from "react";
import { Music2, Sparkles, Save, WandSparkles } from "lucide-react";

import {
  generateSongLyrics,
  saveLyrics,
  getPublicSongs,
} from "../services/songServices";

const languages = [
  "English", "Telugu", "Hindi", "Tamil", "Kannada",
  "Malayalam", "Bengali", "Marathi", "Gujarati", "Punjabi", "Urdu",
];

const genres = [
  "Pop", "Melody", "Romantic", "Classical", "Rock",
  "Hip Hop", "Folk", "Devotional", "Jazz", "Lo-fi",
];

const moods = [
  "Happy", "Romantic", "Sad", "Motivational",
  "Peaceful", "Emotional", "Energetic", "Inspirational",
];

const AILyricsStudio = () => {
  const [topic, setTopic] = useState("");
  const [language, setLanguage] = useState("English");
  const [genre, setGenre] = useState("Melody");
  const [mood, setMood] = useState("Romantic");

  const [lyrics, setLyrics] = useState("");
  const [title, setTitle] = useState("");

  const [songs, setSongs] = useState([]);
  const [selectedSong, setSelectedSong] = useState("");

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSongs = async () => {
      try {
        const response = await getPublicSongs();
        const songList = Array.isArray(response)
          ? response
          : response.results || [];

        setSongs(songList);
      } catch (err) {
        console.error("Failed to load songs:", err);
      }
    };

    fetchSongs();
  }, []);

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError("Please enter a topic for your lyrics.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");
    setLyrics("");

    try {
      const response = await generateSongLyrics({
        topic: topic.trim(),
        language,
        genre,
        mood,
      });

      if (!response.lyrics) {
        throw new Error("The AI did not return any lyrics.");
      }

      setLyrics(response.lyrics);
      setTitle("");
      setSelectedSong("");
      setMessage("Lyrics generated successfully!");
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          err.message ||
          "Lyrics generation failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!lyrics.trim()) {
      setError("Generate or enter lyrics before saving.");
      return;
    }

    if (!title.trim()) {
      setError("Please enter a title for your lyrics.");
      return;
    }

    setSaving(true);
    setError("");
    setMessage("");

    try {
      const lyricsData = {
        title: title.trim(),
        lyrics: lyrics.trim(),
        language,
      };

      // Link to an existing song only when one is selected.
      if (selectedSong) {
        lyricsData.song = Number(selectedSong);
      }

      await saveLyrics(lyricsData);

      setMessage(
        selectedSong
          ? "Lyrics saved and linked to your selected song!"
          : "Lyrics saved successfully in My Saved Lyrics!"
      );
    } catch (err) {
      console.error("Failed to save lyrics:", err);

      const errorData = err.response?.data;

      setError(
        errorData
          ? JSON.stringify(errorData)
          : "Unable to save lyrics. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="ai-lyrics-page">
      <div className="ai-lyrics-header">
        <div>
          <span className="ai-lyrics-eyebrow">
            <Sparkles size={16} /> AI POWERED
          </span>
          <h1>AI Lyrics Studio</h1>
          <p>Create original song lyrics with artificial intelligence.</p>
        </div>
      </div>

      <div className="ai-lyrics-form">
        <div className="ai-lyrics-field">
          <label>What should your song be about?</label>
          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="Example: A beautiful journey of love and friendship..."
            rows={3}
          />
        </div>

        <div className="ai-lyrics-options">
          <div className="ai-lyrics-field">
            <label>Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {languages.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="ai-lyrics-field">
            <label>Genre</label>
            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
            >
              {genres.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="ai-lyrics-field">
            <label>Mood</label>
            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
            >
              {moods.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          className="generate-lyrics-button"
          onClick={handleGenerate}
          disabled={loading}
        >
          <WandSparkles size={18} />
          {loading ? "Generating..." : "Generate Lyrics"}
        </button>
      </div>

      {error && <p className="ai-lyrics-error">{error}</p>}
      {message && <p className="ai-lyrics-success">{message}</p>}

      {lyrics && (
        <div className="generated-lyrics-section">
          <h2>
            <Music2 size={21} /> Generated Lyrics
          </h2>

          <div className="ai-lyrics-field">
            <label>Lyrics Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter a title for your lyrics"
            />
          </div>

          <div className="ai-lyrics-field">
            <label>Edit Your Lyrics</label>
            <textarea
              className="generated-lyrics-editor"
              value={lyrics}
              onChange={(e) => setLyrics(e.target.value)}
              rows={14}
            />
          </div>

          <div className="ai-lyrics-field">
            <label>Link to an existing song (optional)</label>
            <select
              value={selectedSong}
              onChange={(e) => setSelectedSong(e.target.value)}
            >
              <option value="">Save as new lyrics (no audio song)</option>

              {songs.map((song) => (
                <option key={song.id} value={song.id}>
                  {song.title} - {song.artist}
                </option>
              ))}
            </select>
            <small>
              Leave this empty if these lyrics are for a new song.
            </small>
          </div>

          <button
            className="save-lyrics-button"
            onClick={handleSave}
            disabled={saving}
          >
            <Save size={18} />
            {saving ? "Saving..." : "Save Lyrics"}
          </button>
        </div>
      )}
    </section>
  );
};

export default AILyricsStudio;
