
import api from "./api";

// Get logged-in user's songs
export const getMySongs = async (params = {}) => {
  const response = await api.get("songs/", { params });
  return response.data;
};

// Get public songs
export const getPublicSongs = async (params = {}) => {
  const response = await api.get("songs/public/", { params });
  return response.data;
};

// Get popular songs
export const getPopularSongs = async () => {
  const response = await api.get("songs/popular/");
  return response.data;
};

// Get most played songs
export const getMostPlayedSongs = async () => {
  const response = await api.get("songs/most-played/");
  return response.data;
};

// Get recommended songs
export const getRecommendedSongs = async () => {
  const response = await api.get("songs/recommended/");
  return response.data;
};

// Record song play
export const recordSongPlay = async (songId) => {
  const response = await api.post(`songs/${songId}/play/`);
  return response.data;
};

// Upload song
export const uploadSong = async (songData) => {
  const response = await api.post("songs/", songData);
  return response.data;
};

// Get song details
export const getSongDetails = async (songId) => {
  const response = await api.get(`songs/${songId}/`);
  return response.data;
};

// Get details of any song in the public library
export const getPublicSongDetails = async (songId) => {
  const response = await api.get(`songs/public/${songId}/`);
  return response.data;
};
// Delete song
export const deleteSong = async (songId) => {
  const response = await api.delete(`songs/${songId}/`);
  return response.data;
};

// Get listening history
export const getListeningHistory = async () => {
  const response = await api.get("history/");
  return response.data;
};

// Delete listening history
export const deleteListeningHistory = async (historyId) => {
  const response = await api.delete(`history/${historyId}/`);
  return response.data;
};

// Get favorites
export const getFavorites = async () => {
  const response = await api.get("favorites/");
  return response.data;
};

// Add favorite
export const addFavorite = async (songId) => {
  const response = await api.post("favorites/", {
    song: songId,
  });
  return response.data;
};

// Remove favorite
export const removeFavorite = async (favoriteId) => {
  const response = await api.delete(`favorites/${favoriteId}/`);
  return response.data;
};

// ===============================
// PLAYLIST SERVICES
// ===============================

// Get all playlists
export const getPlaylists = async () => {
  const response = await api.get("playlists/");
  return response.data;
};

// Create a playlist
export const createPlaylist = async (playlistData) => {
  const response = await api.post("playlists/", playlistData);
  return response.data;
};

// Get playlist details
export const getPlaylistDetails = async (playlistId) => {
  const response = await api.get(`playlists/${playlistId}/`);
  return response.data;
};

// Update playlist
export const updatePlaylist = async (playlistId, playlistData) => {
  const response = await api.patch(
    `playlists/${playlistId}/`,
    playlistData
  );
  return response.data;
};

// Delete playlist
export const deletePlaylist = async (playlistId) => {
  const response = await api.delete(`playlists/${playlistId}/`);
  return response.data;
};

// Add song to playlist
export const addSongToPlaylist = async (playlistId, songId) => {
  const response = await api.post(
    `playlists/${playlistId}/add-song/`,
    { song_id: songId }
  );
  return response.data;
};

// Remove song from playlist
export const removeSongFromPlaylist = async (playlistId, songId) => {
  const response = await api.delete(
    `playlists/${playlistId}/remove-song/${songId}/`
  );
  return response.data;
};



// Get saved lyrics associated with a particular song
export const getSongSavedLyrics = async (songId) => {
  const response = await api.get(`lyrics/song/${songId}/saved/`);
  return response.data;
};



// ===============================
// AI LYRICS SERVICES
// ===============================

export const generateSongLyrics = async (lyricsData) => {
  const response = await api.post("lyrics/generate/", lyricsData);
  return response.data;
};

export const improveSongLyrics = async (lyricsData) => {
  const response = await api.post("lyrics/improve/", lyricsData);
  return response.data;
};

export const saveLyrics = async (lyricsData) => {
  const response = await api.post("lyrics/saved/", lyricsData);
  return response.data;
};

export const getSavedLyrics = async () => {
  const response = await api.get("lyrics/saved/");
  return response.data;
};

export const updateSavedLyrics = async (lyricsId, lyricsData) => {
  const response = await api.patch(
    `lyrics/saved/${lyricsId}/`,
    lyricsData
  );
  return response.data;
};

export const deleteSavedLyrics = async (lyricsId) => {
  const response = await api.delete(`lyrics/saved/${lyricsId}/`);
  return response.data;
};
// ===============================
// AI MUSIC GENERATION SERVICES
// ===============================

export const generateMusic = async (musicData) => {
  const response = await api.post(
    "music-generation/generate/",
    musicData
  );
  return response.data;
};

export const getGeneratedMusicHistory = async () => {
  const response = await api.get("music-generation/history/");
  return response.data;
};

export const getGeneratedMusicDetails = async (musicId) => {
  const response = await api.get(
    `music-generation/${musicId}/`
  );
  return response.data;
};