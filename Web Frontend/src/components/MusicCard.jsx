
import { Play, Heart } from "lucide-react";
import { useNavigate } from "react-router-dom";

const fallbackCover =
  "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500";

const MusicCard = ({
  song,
  onPlay,
  isFavorite = false,
  onToggleFavorite,
  favoriteLoading = false,
}) => {
  const navigate = useNavigate();

  const handleFavoriteClick = (event) => {
    event.stopPropagation();

    if (onToggleFavorite) {
      onToggleFavorite(song);
    }
  };

  const openSongDetails = () => {
    navigate(`/song/${song.id}`);
  };

  return (
    <article className="music-card">
      <div
        className="music-cover"
        onClick={openSongDetails}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter") openSongDetails();
        }}
        style={{ cursor: "pointer" }}
      >
        <img
          src={song.cover || fallbackCover}
          alt={`${song.title} album artwork`}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackCover;
          }}
        />

        <button
          className="cover-play"
          onClick={(event) => {
            event.stopPropagation();
            onPlay(song);
          }}
          aria-label={`Play ${song.title}`}
          disabled={!song.audio_file}
          title={
            song.audio_file
              ? "Play song"
              : "Audio file not available"
          }
        >
          <Play size={21} fill="currentColor" />
        </button>
      </div>

      <div className="music-info">
        <div>
          <h3
            onClick={openSongDetails}
            style={{ cursor: "pointer" }}
            title="View song details"
          >
            {song.title}
          </h3>

          <p>{song.artist}</p>

          {song.genre && <span>{song.genre}</span>}
        </div>

        <button
          className={`card-heart ${
            isFavorite ? "active" : ""
          }`}
          onClick={handleFavoriteClick}
          disabled={!onToggleFavorite || favoriteLoading}
          aria-label={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
          title={
            isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
        >
          <Heart
            size={19}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>
      </div>
    </article>
  );
};

export default MusicCard;
