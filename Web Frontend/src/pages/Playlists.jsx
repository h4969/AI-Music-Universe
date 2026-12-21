
import { useEffect, useState } from "react";
import {
  ListMusic,
  Plus,
  Trash2,
  Pencil,
  Play,
  Music2,
  X,
} from "lucide-react";

import {
  getPlaylists,
  createPlaylist,
  updatePlaylist,
  deletePlaylist,
  getPlaylistDetails,
  addSongToPlaylist,
  removeSongFromPlaylist,
  getPublicSongs,
  getPublicSongDetails,
} from "../services/songServices";

import { usePlayer } from "../context/PlayerContext";

const Playlists = () => {
  const { playSong } = usePlayer();

  const [playlists, setPlaylists] = useState([]);
  const [selectedPlaylist, setSelectedPlaylist] = useState(null);
  const [playlistSongs, setPlaylistSongs] = useState([]);
  const [availableSongs, setAvailableSongs] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [loading, setLoading] = useState(true);
  const [songsLoading, setSongsLoading] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [addingSong, setAddingSong] = useState(false);

  const [selectedSongId, setSelectedSongId] = useState("");

  // Fetch playlists
  const fetchPlaylists = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getPlaylists();

      const list = Array.isArray(data)
        ? data
        : data?.results || [];

      setPlaylists(list);
    } catch (err) {
      console.error("Playlist loading failed:", err);
      setError("Unable to load playlists.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch songs from the public library
  const fetchAvailableSongs = async () => {
    try {
      const data = await getPublicSongs();

      setAvailableSongs(
        Array.isArray(data) ? data : data?.results || []
      );
    } catch (err) {
      console.error("Public song loading failed:", err);
    }
  };

  useEffect(() => {
    fetchPlaylists();
    fetchAvailableSongs();
  }, []);

  // Open playlist and load its songs
  const openPlaylist = async (playlist) => {
    try {
      setSelectedPlaylist(playlist);
      setSongsLoading(true);
      setPlaylistSongs([]);

      const details = await getPlaylistDetails(playlist.id);

      const songIds = details.songs || [];

      const songs = await Promise.all(
        songIds.map(async (songItem) => {
          try {
            const songId =
              typeof songItem === "object"
                ? songItem.id
                : songItem;

            return await getPublicSongDetails(songId);
          } catch (err) {
            console.error("Unable to load song:", err);
            return null;
          }
        })
      );

      setPlaylistSongs(songs.filter(Boolean));
      setSelectedPlaylist(details);
    } catch (err) {
      console.error("Playlist details failed:", err);
      alert("Unable to open this playlist.");
    } finally {
      setSongsLoading(false);
    }
  };

  // Create playlist
  const handleCreatePlaylist = async (event) => {
    event.preventDefault();

    if (!name.trim()) {
      alert("Please enter a playlist name.");
      return;
    }

    try {
      setSaving(true);

      await createPlaylist({
        name: name.trim(),
        description: description.trim(),
      });

      setName("");
      setDescription("");

      await fetchPlaylists();

      alert("Playlist created successfully!");
    } catch (err) {
      console.error("Playlist creation failed:", err);
      alert("Unable to create playlist.");
    } finally {
      setSaving(false);
    }
  };

  // Rename playlist
  const handleRename = async () => {
    if (!selectedPlaylist) return;

    const newName = window.prompt(
      "Enter the new playlist name:",
      selectedPlaylist.name
    );

    if (!newName?.trim()) return;

    try {
      await updatePlaylist(selectedPlaylist.id, {
        name: newName.trim(),
      });

      await fetchPlaylists();

      await openPlaylist({
        ...selectedPlaylist,
        name: newName.trim(),
      });
    } catch (err) {
      console.error("Rename failed:", err);
      alert("Unable to rename playlist.");
    }
  };

  // Delete playlist
  const handleDeletePlaylist = async (playlistId) => {
    if (!window.confirm("Are you sure you want to delete this playlist?")) {
      return;
    }

    try {
      await deletePlaylist(playlistId);

      setPlaylists((previous) =>
        previous.filter((item) => item.id !== playlistId)
      );

      if (selectedPlaylist?.id === playlistId) {
        setSelectedPlaylist(null);
        setPlaylistSongs([]);
      }
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Unable to delete playlist.");
    }
  };

  // Add song to playlist
  const handleAddSong = async () => {
    if (!selectedPlaylist || !selectedSongId) {
      alert("Please select a song.");
      return;
    }

    const songId = Number(selectedSongId);

    const alreadyAdded = playlistSongs.some(
      (song) => Number(song.id) === songId
    );

    if (alreadyAdded) {
      alert("This song is already in the playlist.");
      return;
    }

    try {
      setAddingSong(true);

      await addSongToPlaylist(selectedPlaylist.id, songId);

      setSelectedSongId("");

      await openPlaylist(selectedPlaylist);

      await fetchPlaylists();

      alert("Song added successfully!");
    } catch (err) {
      console.error("Add song failed:", err);

      const message =
        err.response?.data?.message ||
        err.response?.data?.detail ||
        "Unable to add song to playlist.";

      alert(message);
    } finally {
      setAddingSong(false);
    }
  };

  // Remove song from playlist
  const handleRemoveSong = async (songId) => {
    if (!selectedPlaylist) return;

    try {
      await removeSongFromPlaylist(
        selectedPlaylist.id,
        songId
      );

      setPlaylistSongs((previous) =>
        previous.filter((song) => song.id !== songId)
      );

      await fetchPlaylists();
    } catch (err) {
      console.error("Remove song failed:", err);
      alert("Unable to remove song.");
    }
  };

  // Play song
  const handlePlaySong = (song) => {
    if (!song.audio_file) {
      alert("Audio file is not available.");
      return;
    }

    playSong(song, playlistSongs);
  };

  // Exclude songs already in this playlist
  const songsToAdd = availableSongs.filter(
    (song) =>
      !playlistSongs.some(
        (playlistSong) =>
          Number(playlistSong.id) === Number(song.id)
      )
  );

  return (
    <section className="playlists-page">
      <div className="page-heading">
        <div>
          <span className="section-label">
            YOUR MUSIC COLLECTION
          </span>
          <h1>My Playlists</h1>
          <p>Create and organize your favorite music.</p>
        </div>

        <ListMusic size={34} />
      </div>

      {/* Create Playlist */}
      <form
        className="playlist-create-form"
        onSubmit={handleCreatePlaylist}
      >
        <h2>Create a playlist</h2>

        <input
          type="text"
          placeholder="Playlist name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          maxLength={150}
          required
        />

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
        />

        <button type="submit" disabled={saving}>
          <Plus size={18} />
          {saving ? "Creating..." : "Create Playlist"}
        </button>
      </form>

      {/* Playlist List */}
      {loading ? (
        <p className="history-message">Loading playlists...</p>
      ) : error ? (
        <p className="history-message error">{error}</p>
      ) : playlists.length === 0 ? (
        <div className="history-empty">
          <ListMusic size={42} />
          <h3>No playlists yet</h3>
          <p>Create your first playlist above.</p>
        </div>
      ) : (
        <div className="playlist-grid">
          {playlists.map((playlist) => (
            <article
              key={playlist.id}
              className={`playlist-card ${
                selectedPlaylist?.id === playlist.id
                  ? "selected"
                  : ""
              }`}
            >
              <button
                className="playlist-card-main"
                onClick={() => openPlaylist(playlist)}
              >
                <div className="playlist-art">
                  <ListMusic size={32} />
                </div>

                <h3>{playlist.name}</h3>

                <p>
                  {playlist.description || "Your personal playlist"}
                </p>

                <span>
                  {playlist.songs?.length || 0} songs
                </span>
              </button>

              <button
                className="playlist-delete"
                onClick={() => handleDeletePlaylist(playlist.id)}
                title="Delete playlist"
                aria-label="Delete playlist"
              >
                <Trash2 size={17} />
              </button>
            </article>
          ))}
        </div>
      )}

      {/* Selected Playlist Details */}
      {selectedPlaylist && (
        <div className="playlist-details">
          <div className="playlist-details-heading">
            <div>
              <span className="section-label">
                PLAYLIST DETAILS
              </span>
              <h2>{selectedPlaylist.name}</h2>
              <p>{selectedPlaylist.description}</p>
            </div>

            <div className="playlist-heading-actions">
              <button onClick={handleRename} title="Rename playlist">
                <Pencil size={17} />
                Rename
              </button>

              <button
                onClick={() => {
                  setSelectedPlaylist(null);
                  setPlaylistSongs([]);
                }}
                title="Close playlist"
              >
                <X size={19} />
              </button>
            </div>
          </div>

          {/* Add Songs from Public Library */}
          <div className="playlist-add-song">
            <select
              value={selectedSongId}
              onChange={(event) =>
                setSelectedSongId(event.target.value)
              }
            >
              <option value="">
                Select a song from the music library
              </option>

              {songsToAdd.map((song) => (
                <option key={song.id} value={song.id}>
                  {song.title} - {song.artist}
                </option>
              ))}
            </select>

            <button
              onClick={handleAddSong}
              disabled={!selectedSongId || addingSong}
            >
              <Plus size={17} />
              {addingSong ? "Adding..." : "Add Song"}
            </button>
          </div>

          {songsToAdd.length === 0 && (
            <p className="history-message">
              All available songs are already in this playlist.
            </p>
          )}

          {/* Playlist Songs */}
          {songsLoading ? (
            <p className="history-message">
              Loading playlist songs...
            </p>
          ) : playlistSongs.length === 0 ? (
            <div className="history-empty">
              <Music2 size={35} />
              <h3>This playlist is empty</h3>
              <p>Select a song above to add it.</p>
            </div>
          ) : (
            <div className="history-list">
              {playlistSongs.map((song) => (
                <article className="history-item" key={song.id}>
                  <div className="history-art">
                    <Music2 size={23} />
                  </div>

                  <div className="history-song-info">
                    <h3>{song.title}</h3>
                    <p>{song.artist}</p>
                  </div>

                  <div className="history-actions">
                    <button
                      onClick={() => handlePlaySong(song)}
                      title="Play song"
                      aria-label="Play song"
                    >
                      <Play size={18} />
                    </button>

                    <button
                      onClick={() => handleRemoveSong(song.id)}
                      title="Remove song"
                      aria-label="Remove song"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
};

export default Playlists;
