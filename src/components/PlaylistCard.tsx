import React from "react";
import { Link } from "react-router-dom";
import { Play } from "lucide-react";
import { Playlist } from "@/data/mockMusic";
import { usePlayer } from "@/context/PlayerContext";
import { cn } from "@/lib/utils";

interface PlaylistCardProps {
  playlist: Playlist;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const PlaylistCard: React.FC<PlaylistCardProps> = ({
  playlist,
  size = "md",
  className,
}) => {
  const { playPlaylist, currentTrack, isPlaying } = usePlayer();

  const isCurrentPlaylist = currentTrack && playlist.tracks.some(
    (track) => track.id === currentTrack.id
  );

  const handlePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    playPlaylist(playlist.tracks);
  };

  const sizeClasses = {
    sm: "w-36",
    md: "w-44",
    lg: "w-52",
  };

  const imageSizeClasses = {
    sm: "h-36",
    md: "h-44",
    lg: "h-52",
  };

  return (
    <Link
      to={`/playlist/${playlist.id}`}
      className={cn(
        "group block p-3 rounded-xl bg-card/50 hover:bg-card transition-all duration-300",
        "hover:shadow-xl hover:shadow-background/50",
        sizeClasses[size],
        className
      )}
    >
      <div className={cn("relative mb-4", imageSizeClasses[size])}>
        <img
          src={playlist.cover}
          alt={playlist.title}
          className="w-full h-full object-cover rounded-lg shadow-lg"
        />
        <button
          onClick={handlePlay}
          className={cn(
            "absolute bottom-2 right-2 w-12 h-12 rounded-full gradient-primary",
            "flex items-center justify-center text-primary-foreground",
            "shadow-lg glow-sm",
            "transform translate-y-2 opacity-0",
            "group-hover:translate-y-0 group-hover:opacity-100",
            "transition-all duration-300 hover:scale-105",
            isCurrentPlaylist && isPlaying && "opacity-100 translate-y-0"
          )}
        >
          {isCurrentPlaylist && isPlaying ? (
            <div className="flex items-center gap-0.5">
              <span className="w-0.5 h-3 bg-primary-foreground rounded-full animate-bounce-subtle" />
              <span className="w-0.5 h-4 bg-primary-foreground rounded-full animate-bounce-subtle [animation-delay:150ms]" />
              <span className="w-0.5 h-2 bg-primary-foreground rounded-full animate-bounce-subtle [animation-delay:300ms]" />
            </div>
          ) : (
            <Play className="w-5 h-5 ml-0.5" />
          )}
        </button>
      </div>
      <h3 className="font-semibold text-sm truncate mb-1">{playlist.title}</h3>
      <p className="text-xs text-muted-foreground line-clamp-2">
        {playlist.description}
      </p>
    </Link>
  );
};

export default PlaylistCard;
