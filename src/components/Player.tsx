import React, { useEffect, useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  Repeat,
  Shuffle,
  Heart,
  ListMusic,
} from "lucide-react";
import { usePlayer } from "@/context/PlayerContext";
import { formatDuration } from "@/data/mockMusic";
import { cn } from "@/lib/utils";
import { Slider } from "@/components/ui/slider";

const Player: React.FC = () => {
  const {
    currentTrack,
    isPlaying,
    progress,
    volume,
    togglePlay,
    nextTrack,
    previousTrack,
    setProgress,
    setVolume,
    queue,
  } = usePlayer();

  const [localProgress, setLocalProgress] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [prevVolume, setPrevVolume] = useState(75);

  useEffect(() => {
    if (!isPlaying || !currentTrack) return;

    const interval = setInterval(() => {
      setLocalProgress((prev) => {
        if (prev >= 100) {
          nextTrack();
          return 0;
        }
        return prev + 100 / currentTrack.duration;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, currentTrack, nextTrack]);

  useEffect(() => {
    setLocalProgress(progress);
  }, [progress]);

  const handleProgressChange = (value: number[]) => {
    setLocalProgress(value[0]);
    setProgress(value[0]);
  };

  const handleVolumeChange = (value: number[]) => {
    setVolume(value[0]);
    setIsMuted(value[0] === 0);
  };

  const toggleMute = () => {
    if (isMuted) {
      setVolume(prevVolume);
      setIsMuted(false);
    } else {
      setPrevVolume(volume);
      setVolume(0);
      setIsMuted(true);
    }
  };

  const currentQueueIndex = currentTrack
    ? queue.findIndex((t) => t.id === currentTrack.id)
    : -1;

  const currentTime = currentTrack
    ? Math.floor((localProgress / 100) * currentTrack.duration)
    : 0;

  if (!currentTrack) {
    return (
      <div className="h-24 bg-card border-t border-border glass flex items-center justify-center">
        <p className="text-muted-foreground text-sm">Select a track to start playing</p>
      </div>
    );
  }

  return (
    <div className="h-24 bg-card border-t border-border glass px-4 flex items-center gap-4">
      {/* Track Info */}
      <div className="flex items-center gap-4 min-w-0 w-[280px]">
        <img
          src={currentTrack.cover}
          alt={currentTrack.title}
          className="w-14 h-14 rounded-lg object-cover shadow-lg"
        />
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium truncate">{currentTrack.title}</p>
          <p className="text-xs text-muted-foreground truncate">
            {currentTrack.artist.name}
          </p>
        </div>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className={cn(
            "p-2 rounded-full transition-colors shrink-0",
            isLiked
              ? "text-primary"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Heart
            className={cn("w-4 h-4", isLiked && "fill-current")}
          />
        </button>
      </div>

      {/* Player Controls */}
      <div className="flex-1 flex flex-col items-center gap-2 max-w-[600px]">
        <div className="flex items-center gap-4">
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
            <Shuffle className="w-4 h-4" />
          </button>
          <button
            onClick={previousTrack}
            disabled={currentQueueIndex <= 0}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40"
          >
            <SkipBack className="w-5 h-5" />
          </button>
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground shadow-lg glow-sm hover:scale-105 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>
          <button
            onClick={nextTrack}
            disabled={currentQueueIndex >= queue.length - 1}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors disabled:opacity-40"
          >
            <SkipForward className="w-5 h-5" />
          </button>
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
            <Repeat className="w-4 h-4" />
          </button>
        </div>

        <div className="w-full flex items-center gap-3">
          <span className="text-xs text-muted-foreground w-10 text-right">
            {formatDuration(currentTime)}
          </span>
          <Slider
            value={[localProgress]}
            max={100}
            step={0.1}
            onValueChange={handleProgressChange}
            className="flex-1"
          />
          <span className="text-xs text-muted-foreground w-10">
            {formatDuration(currentTrack.duration)}
          </span>
        </div>
      </div>

      {/* Volume & Extra Controls */}
      <div className="flex items-center gap-4 w-[200px] justify-end">
        <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
          <ListMusic className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={toggleMute}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {isMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4" />
            ) : (
              <Volume2 className="w-4 h-4" />
            )}
          </button>
          <Slider
            value={[isMuted ? 0 : volume]}
            max={100}
            step={1}
            onValueChange={handleVolumeChange}
            className="w-24"
          />
        </div>
      </div>
    </div>
  );
};

export default Player;
