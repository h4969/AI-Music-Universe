
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Music2,
  Edit,
  Trash2,
  Save,
  X,
  FileMusic,
} from "lucide-react";

import {
  getSavedLyrics,
  updateSavedLyrics,
  deleteSavedLyrics,
} from "../services/songServices";

const MySavedLyrics = () => {
  const navigate = useNavigate();

  const [lyricsList, setLyricsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedLyrics, setSelectedLyrics] = useState(null);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editLyrics, setEditLyrics] = useState("");
  const [saving, setSaving] = useState(false);

  const fetchLyrics = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getSavedLyrics();
      const data = Array.isArray(response)
        ? response
        : response.results || [];

      setLyricsList(data);
    } catch (err) {
      console.error("Failed to fetch saved lyrics:", err);
      setError("Unable to load saved lyrics. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLyrics();
  }, []);

  const openLyrics = (item) => {
    setSelectedLyrics(item);
    setEditTitle(item.title);
    setEditLyrics(item.lyrics);
    setEditing(false);
  };

  const handleUpdate = async () => {
    if (!editTitle.trim() || !editLyrics.trim()) {
      setError("Title and lyrics cannot be empty.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      const updated = await updateSavedLyrics(selectedLyrics.id, {
        title: editTitle.trim(),
        lyrics: editLyrics.trim(),
      });

      setLyricsList((previous) =>
        previous.map((item) =>
          item.id === selectedLyrics.id ? updated : item
        )
      );

      setSelectedLyrics(updated);
      setEditing(false);
    } catch (err) {
      console.error("Failed to update lyrics:", err);
      setError("Unable to update lyrics. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${item.title}"?`
    );

    if (!confirmed) return;

    try {
      await deleteSavedLyrics(item.id);

      setLyricsList((previous) =>
        previous.filter((lyrics) => lyrics.id !== item.id)
      );

      if (selectedLyrics?.id === item.id) {
        setSelectedLyrics(null);
      }
    } catch (err) {
      console.error("Failed to delete lyrics:", err);
      setError("Unable to delete lyrics. Please try again.");
    }
  };

  if (loading) {
    return <div className="saved-lyrics-page">Loading your lyrics...</div>;
  }

  return (
    <section className="saved-lyrics-page">
      <header className="saved-lyrics-header">
        <div>
          <span className="ai-lyrics-eyebrow">
            <Music2 size={16} /> YOUR COLLECTION
          </span>

          <h1>My Saved Lyrics</h1>
          <p>All your original lyrics in one place.</p>
        </div>

        <span className="saved-lyrics-count">
          {lyricsList.length} Saved
        </span>
      </header>

      {error && <p className="ai-lyrics-error">{error}</p>}

      {lyricsList.length === 0 ? (
        <div className="saved-lyrics-empty">
          <FileMusic size={48} />
          <h2>No saved lyrics yet</h2>
          <p>Generate lyrics in AI Lyrics Studio and save them here.</p>
        </div>
      ) : (
        <div className="saved-lyrics-grid">
          {lyricsList.map((item) => (
            <article className="saved-lyrics-card" key={item.id}>
              <div className="saved-lyrics-card-icon">
                <Music2 size={24} />
              </div>

              <h3>{item.title}</h3>

              <p>{item.language || "Language not specified"}</p>

              <div className="saved-lyrics-card-actions">
                <button onClick={() => openLyrics(item)}>
                  Read Lyrics
                </button>

                <button
                  onClick={() =>
                    navigate("/generate-music", {
                      state: { lyrics: item },
                    })
                  }
                >
                  <Music2 size={16} />
                  Generate Music
                </button>

                <button
                  className="delete-lyrics-icon"
                  onClick={() => handleDelete(item)}
                  aria-label={`Delete ${item.title}`}
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedLyrics && (
        <div className="saved-lyrics-modal-overlay">
          <div className="saved-lyrics-modal">
            <div className="saved-lyrics-modal-header">
              <h2>{editing ? "Edit Lyrics" : selectedLyrics.title}</h2>

              <button
                onClick={() => {
                  setSelectedLyrics(null);
                  setEditing(false);
                }}
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            {editing ? (
              <>
                <label>Title</label>

                <input
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />

                <label>Lyrics</label>

                <textarea
                  rows={16}
                  value={editLyrics}
                  onChange={(e) => setEditLyrics(e.target.value)}
                />

                <button
                  className="save-lyrics-button"
                  onClick={handleUpdate}
                  disabled={saving}
                >
                  <Save size={17} />
                  {saving ? "Saving..." : "Save Changes"}
                </button>
              </>
            ) : (
              <>
                <p className="saved-lyrics-language">
                  {selectedLyrics.language || "Language not specified"}
                </p>

                <div className="saved-lyrics-content">
                  {selectedLyrics.lyrics}
                </div>

                <button
                  className="save-lyrics-button"
                  onClick={() => setEditing(true)}
                >
                  <Edit size={17} /> Edit Lyrics
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default MySavedLyrics;
