
import { createContext, useContext, useState } from "react";
import { recordSongPlay } from "../services/songServices";

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null);
  const [queue, setQueue] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);

  // Record the play in the backend.
  const trackSongPlay = (song) => {
    if (!song?.id || !song?.audio_file) return;

    recordSongPlay(song.id).catch((error) => {
      console.error("Failed to record song play:", error);
    });
  };

  const playSong = (song, songList = []) => {
    if (!song) return;

    const songs = songList.length ? songList : [song];
    const index = songs.findIndex((item) => item.id === song.id);

    setQueue(songs);
    setCurrentIndex(index >= 0 ? index : 0);
    setCurrentSong(song);
    setIsPlaying(true);

    trackSongPlay(song);
  };

  const playNext = () => {
    if (!queue.length) return;

    const nextIndex = (currentIndex + 1) % queue.length;
    const nextSong = queue[nextIndex];

    setCurrentIndex(nextIndex);
    setCurrentSong(nextSong);
    setIsPlaying(true);

    trackSongPlay(nextSong);
  };

  const playPrevious = () => {
    if (!queue.length) return;

    const previousIndex =
      (currentIndex - 1 + queue.length) % queue.length;

    const previousSong = queue[previousIndex];

    setCurrentIndex(previousIndex);
    setCurrentSong(previousSong);
    setIsPlaying(true);

    trackSongPlay(previousSong);
  };

  const togglePlayback = () => {
    setIsPlaying((previous) => !previous);
  };

  return (
    <PlayerContext.Provider
      value={{
        currentSong,
        queue,
        currentIndex,
        isPlaying,
        setIsPlaying,
        playSong,
        playNext,
        playPrevious,
        togglePlayback,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
}

export function usePlayer() {
  const context = useContext(PlayerContext);

  if (!context) {
    throw new Error("usePlayer must be used inside PlayerProvider");
  }

  return context;
}
