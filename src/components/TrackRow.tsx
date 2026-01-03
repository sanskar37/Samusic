import React from "react";
import { Play, Pause, MoreHorizontal } from "lucide-react";
import { Track, formatDuration } from "@/data/mockMusic";
import { usePlayer } from "@/context/PlayerContext";
import { cn } from "@/lib/utils";

interface TrackRowProps {
  track: Track;
  index: number;
  onPlay: () => void;
}

const TrackRow: React.FC<TrackRowProps> = ({ track, index, onPlay }) => {
  const { currentTrack, isPlaying, togglePlay } = usePlayer();
  const isCurrentTrack = currentTrack?.id === track.id;

  const handleClick = () => {
    if (isCurrentTrack) {
      togglePlay();
    } else {
      onPlay();
    }
  };

  return (
    <div
      onClick={handleClick}
      className={cn(
        "track-row cursor-pointer group",
        isCurrentTrack && "playing"
      )}
    >
      {/* Track Number / Play Button */}
      <div className="w-8 flex items-center justify-center">
        {isCurrentTrack && isPlaying ? (
          <div className="flex items-center gap-0.5">
            <span className="w-0.5 h-2 bg-primary rounded-full animate-bounce-subtle" />
            <span className="w-0.5 h-3 bg-primary rounded-full animate-bounce-subtle [animation-delay:150ms]" />
            <span className="w-0.5 h-1.5 bg-primary rounded-full animate-bounce-subtle [animation-delay:300ms]" />
          </div>
        ) : (
          <>
            <span
              className={cn(
                "text-sm group-hover:hidden",
                isCurrentTrack ? "text-primary" : "text-muted-foreground"
              )}
            >
              {index + 1}
            </span>
            <button className="hidden group-hover:block text-foreground">
              {isCurrentTrack && !isPlaying ? (
                <Play className="w-4 h-4" />
              ) : (
                <Play className="w-4 h-4" />
              )}
            </button>
          </>
        )}
      </div>

      {/* Track Info */}
      <div className="flex items-center gap-3 min-w-0">
        <img
          src={track.cover}
          alt={track.title}
          className="w-10 h-10 rounded object-cover hidden md:block"
        />
        <div className="min-w-0">
          <p
            className={cn(
              "text-sm font-medium truncate",
              isCurrentTrack ? "text-primary" : "text-foreground"
            )}
          >
            {track.title}
          </p>
          <p className="text-xs text-muted-foreground truncate md:hidden">
            {track.artist.name}
          </p>
        </div>
      </div>

      {/* Artist (Desktop) */}
      <p className="text-sm text-muted-foreground truncate hidden md:block">
        {track.artist.name}
      </p>

      {/* Duration & Actions */}
      <div className="flex items-center gap-4">
        <button className="p-1 text-muted-foreground hover:text-foreground opacity-0 group-hover:opacity-100 transition-opacity">
          <MoreHorizontal className="w-4 h-4" />
        </button>
        <span className="text-sm text-muted-foreground w-12 text-right">
          {formatDuration(track.duration)}
        </span>
      </div>
    </div>
  );
};

export default TrackRow;
