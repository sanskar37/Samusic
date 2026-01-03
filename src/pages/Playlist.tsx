import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { Play, Pause, Clock, Heart, MoreHorizontal, ChevronLeft, Shuffle } from "lucide-react";
import TrackRow from "@/components/TrackRow";
import { SkeletonTrackRow } from "@/components/Skeleton";
import { playlists, formatTotalDuration, Playlist } from "@/data/mockMusic";
import { usePlayer } from "@/context/PlayerContext";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const PlaylistPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [playlist, setPlaylist] = useState<Playlist | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);

  const { playPlaylist, currentTrack, isPlaying, togglePlay, queue } = usePlayer();

  const isCurrentPlaylist =
    currentTrack && playlist?.tracks.some((t) => t.id === currentTrack.id);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      const found = playlists.find((p) => p.id === id);
      setPlaylist(found || null);
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  const handlePlayAll = () => {
    if (!playlist) return;
    if (isCurrentPlaylist && isPlaying) {
      togglePlay();
    } else if (isCurrentPlaylist) {
      togglePlay();
    } else {
      playPlaylist(playlist.tracks);
    }
  };

  const handlePlayTrack = (index: number) => {
    if (!playlist) return;
    playPlaylist(playlist.tracks, index);
  };

  if (isLoading) {
    return (
      <div className="p-6 md:p-8 animate-fade-in">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-8 h-8 rounded bg-muted animate-pulse" />
          <div className="h-4 w-16 rounded bg-muted animate-pulse" />
        </div>
        <div className="flex flex-col md:flex-row gap-8 mb-8">
          <div className="w-56 h-56 rounded-xl bg-muted animate-pulse shrink-0" />
          <div className="flex flex-col justify-end space-y-3">
            <div className="h-3 w-16 rounded bg-muted animate-pulse" />
            <div className="h-10 w-64 rounded bg-muted animate-pulse" />
            <div className="h-4 w-48 rounded bg-muted animate-pulse" />
            <div className="h-3 w-32 rounded bg-muted animate-pulse" />
          </div>
        </div>
        <div className="space-y-2">
          {Array(6)
            .fill(0)
            .map((_, i) => (
              <SkeletonTrackRow key={i} />
            ))}
        </div>
      </div>
    );
  }

  if (!playlist) {
    return (
      <div className="p-6 md:p-8 flex flex-col items-center justify-center min-h-[50vh]">
        <h2 className="text-2xl font-bold mb-2">Playlist not found</h2>
        <p className="text-muted-foreground mb-4">
          The playlist you're looking for doesn't exist.
        </p>
        <Link to="/" className="text-primary hover:underline">
          Go back home
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="relative">
        <div
          className="absolute inset-0 bg-gradient-to-b from-primary/20 to-transparent"
          style={{ height: "400px" }}
        />
        <div className="relative p-6 md:p-8 pb-0">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </Link>

          <div className="flex flex-col md:flex-row gap-8 mb-8">
            <img
              src={playlist.cover}
              alt={playlist.title}
              className="w-56 h-56 rounded-xl object-cover shadow-2xl glow"
            />
            <div className="flex flex-col justify-end">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                Playlist
              </span>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {playlist.title}
              </h1>
              <p className="text-muted-foreground mb-3 max-w-lg">
                {playlist.description}
              </p>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="font-medium text-foreground">
                  {playlist.createdBy}
                </span>
                <span>•</span>
                <span>{playlist.tracks.length} tracks</span>
                <span>•</span>
                <span>{formatTotalDuration(playlist.totalDuration)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="px-6 md:px-8 py-6 flex items-center gap-4">
        <Button
          onClick={handlePlayAll}
          size="lg"
          className="w-14 h-14 rounded-full gradient-primary text-primary-foreground shadow-lg glow-sm hover:scale-105 transition-transform"
        >
          {isCurrentPlaylist && isPlaying ? (
            <Pause className="w-6 h-6" />
          ) : (
            <Play className="w-6 h-6 ml-1" />
          )}
        </Button>
        <button className="p-3 text-muted-foreground hover:text-foreground transition-colors">
          <Shuffle className="w-6 h-6" />
        </button>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className={cn(
            "p-3 transition-colors",
            isLiked ? "text-primary" : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Heart className={cn("w-6 h-6", isLiked && "fill-current")} />
        </button>
        <button className="p-3 text-muted-foreground hover:text-foreground transition-colors">
          <MoreHorizontal className="w-6 h-6" />
        </button>
      </div>

      {/* Track List Header */}
      <div className="px-6 md:px-8">
        <div className="grid grid-cols-[2rem_1fr_auto] md:grid-cols-[2rem_1fr_1fr_auto] gap-4 px-4 py-2 border-b border-border text-xs font-medium text-muted-foreground uppercase tracking-wider">
          <span>#</span>
          <span>Title</span>
          <span className="hidden md:block">Artist</span>
          <div className="flex items-center justify-end">
            <Clock className="w-4 h-4" />
          </div>
        </div>

        {/* Track List */}
        <div className="py-2">
          {playlist.tracks.map((track, index) => (
            <TrackRow
              key={track.id}
              track={track}
              index={index}
              onPlay={() => handlePlayTrack(index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlaylistPage;
