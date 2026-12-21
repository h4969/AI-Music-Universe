
import { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import { usePlayer } from "../context/PlayerContext";

const AudioPlayer = () => {
  const audioRef = useRef(null);

  const {
    currentSong,
    isPlaying,
    setIsPlaying,
    playNext,
    playPrevious,
    togglePlayback,
  } = usePlayer();

  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);

  const formatTime = (time) => {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
  };

  // Load and play the selected song.
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !currentSong) return;

    audio.pause();
    audio.src = currentSong.audio_file || "";
    audio.load();

    setCurrentTime(0);
    setDuration(0);

    if (!currentSong.audio_file) {
      setIsPlaying(false);
      return;
    }

    if (isPlaying) {
      audio.play().catch((error) => {
        console.error("Audio playback failed:", error);
        setIsPlaying(false);
      });
    }
  }, [currentSong]);

  // Synchronize play and pause.
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !currentSong) return;

    if (isPlaying) {
      audio.play().catch((error) => {
        console.error("Audio playback failed:", error);
        setIsPlaying(false);
      });
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSong, setIsPlaying]);

  // Update playback progress.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => {
      setCurrentTime(audio.currentTime);
    };

    const updateDuration = () => {
      setDuration(audio.duration || 0);
    };

    const handleEnded = () => {
      playNext();
    };

    const handleError = () => {
      setIsPlaying(false);
      console.error("Unable to load the selected audio file.");
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", updateDuration);
    audio.addEventListener("ended", handleEnded);
    audio.addEventListener("error", handleError);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", updateDuration);
      audio.removeEventListener("ended", handleEnded);
      audio.removeEventListener("error", handleError);
    };
  }, [playNext, setIsPlaying]);

  // Update volume.
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const handleSeek = (event) => {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;

    const nextTime = Number(event.target.value);
    audio.currentTime = nextTime;
    setCurrentTime(nextTime);
  };

  return (
    <footer className="audio-player">
      <audio ref={audioRef} preload="metadata" />

      <div className="player-song">
        <div className="player-art">
          <span>♪</span>
        </div>

        <div>
          <h4>{currentSong?.title || "No song selected"}</h4>
          <p>{currentSong?.artist || "Select a song to start listening"}</p>
        </div>
      </div>

      <div className="player-controls">
        <div className="control-buttons">
          <button
            onClick={playPrevious}
            aria-label="Previous song"
            disabled={!currentSong}
          >
            <SkipBack size={19} />
          </button>

          <button
            className="play-button"
            onClick={currentSong ? togglePlayback : undefined}
            aria-label={isPlaying ? "Pause" : "Play"}
            disabled={!currentSong?.audio_file}
          >
            {isPlaying ? (
              <Pause size={19} />
            ) : (
              <Play size={19} />
            )}
          </button>

          <button
            onClick={playNext}
            aria-label="Next song"
            disabled={!currentSong}
          >
            <SkipForward size={19} />
          </button>
        </div>

        <div className="progress-row">
          <span>{formatTime(currentTime)}</span>

          <input
            type="range"
            min="0"
            max={duration || 0}
            step="0.1"
            value={Math.min(currentTime, duration || 0)}
            onChange={handleSeek}
            disabled={!currentSong?.audio_file || !duration}
            aria-label="Playback progress"
          />

          <span>{formatTime(duration)}</span>
        </div>
      </div>

      <div className="player-volume">
        <Volume2 size={19} />

        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
          aria-label="Volume"
        />
      </div>
    </footer>
  );
};

export default AudioPlayer;
