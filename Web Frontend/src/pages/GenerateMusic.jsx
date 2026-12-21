
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Music2, ArrowLeft, Play, LoaderCircle } from "lucide-react";

import { generateMusic } from "../services/songServices";

const languages = [
  "English",
  "Telugu",
  "Hindi",
  "Tamil",
  "Kannada",
  "Malayalam",
  "Bengali",
  "Marathi",
  "Gujarati",
  "Punjabi",
  "Urdu",
];

const GenerateMusic = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const selectedLyrics = location.state?.lyrics;

  const [genre, setGenre] = useState("");
  const [mood, setMood] = useState("");
  const [language, setLanguage] = useState(
    languages.includes(selectedLyrics?.language)
      ? selectedLyrics.language
      : "English"
  );
  const [vocalStyle, setVocalStyle] = useState("Female");
  const [tempo, setTempo] = useState("Medium");

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");
  const [generatedMusic, setGeneratedMusic] = useState(null);

  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!selectedLyrics?.lyrics?.trim()) {
      setError("Please select saved lyrics before generating music.");
      return;
    }

    if (!genre.trim() || !mood.trim()) {
      setError("Please enter both genre and mood.");
      return;
    }

    try {
      setGenerating(true);
      setError("");
      setGeneratedMusic(null);

      const response = await generateMusic({
        lyrics: selectedLyrics.lyrics,
        language,
        genre: genre.trim(),
        mood: mood.trim(),
        vocal_style: vocalStyle,
        tempo,
      });

      setGeneratedMusic(response.music);
    } catch (err) {
      console.error("Music generation failed:", err);

      const message =
        err.response?.data?.music?.error_message ||
        err.response?.data?.message ||
        "Music generation failed. Please try again.";

      setError(message);
    } finally {
      setGenerating(false);
    }
  };

  if (!selectedLyrics) {
    return (
      <section className="generate-music-page">
        <h2>No lyrics selected</h2>
        <p>Please select lyrics from My Saved Lyrics first.</p>
        <button onClick={() => navigate("/my-saved-lyrics")}>
          Go to My Saved Lyrics
        </button>
      </section>
    );
  }

  const audioUrl = generatedMusic?.audio_file
    ? generatedMusic.audio_file.startsWith("http")
      ? generatedMusic.audio_file
      : `http://127.0.0.1:8000${generatedMusic.audio_file}`
    : null;

  return (
    <section className="generate-music-page">
      <header className="generate-music-header">
        <button
          type="button"
          onClick={() => navigate("/my-saved-lyrics")}
          className="generate-back-button"
        >
          <ArrowLeft size={18} /> Back to Saved Lyrics
        </button>

        <span className="ai-lyrics-eyebrow">
          <Music2 size={16} /> AI MUSIC STUDIO
        </span>

        <h1>Generate Music</h1>
        <p>Turn your saved lyrics into an original song.</p>
      </header>

      <div className="generate-music-content">
        <div className="generate-selected-lyrics">
          <h2>{selectedLyrics.title}</h2>

          <span>{selectedLyrics.language || language}</span>

          <div className="generate-lyrics-preview">
            {selectedLyrics.lyrics}
          </div>
        </div>

        <form onSubmit={handleGenerate} className="generate-music-form">
          <h2>Customize Your Music</h2>

          <label htmlFor="music-language">Language</label>
          <select
            id="music-language"
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
          >
            {languages.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <label htmlFor="music-genre">Genre</label>
          <input
            id="music-genre"
            type="text"
            placeholder="Example: Pop, Melody, Classical"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            required
          />

          <label htmlFor="music-mood">Mood</label>
          <input
            id="music-mood"
            type="text"
            placeholder="Example: Happy, Romantic, Sad"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            required
          />

          <label htmlFor="vocal-style">Vocal Style</label>
          <select
            id="vocal-style"
            value={vocalStyle}
            onChange={(e) => setVocalStyle(e.target.value)}
          >
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Duet">Duet</option>
            <option value="Instrumental">Instrumental</option>
          </select>

          <label htmlFor="music-tempo">Tempo</label>
          <select
            id="music-tempo"
            value={tempo}
            onChange={(e) => setTempo(e.target.value)}
          >
            <option value="Slow">Slow</option>
            <option value="Medium">Medium</option>
            <option value="Fast">Fast</option>
          </select>

          {error && <p className="ai-lyrics-error">{error}</p>}

          <button
            type="submit"
            className="generate-music-button"
            disabled={generating}
          >
            {generating ? (
              <>
                <LoaderCircle size={18} />
                Generating Music...
              </>
            ) : (
              <>
                <Music2 size={18} />
                Generate Music
              </>
            )}
          </button>

          {generating && (
            <p className="generate-progress-message">
              Music generation may take several minutes. Please keep this
              page open.
            </p>
          )}
        </form>

        {generatedMusic && (
          <div className="generated-music-result">
            <h2>
              <Play size={20} /> Your Generated Song
            </h2>

            <p>Status: {generatedMusic.status}</p>

            {audioUrl ? (
              <audio controls src={audioUrl}>
                Your browser does not support audio playback.
              </audio>
            ) : (
              <p>Audio file is not available yet.</p>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default GenerateMusic;
