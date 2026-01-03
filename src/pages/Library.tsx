import React from "react";
import { Link } from "react-router-dom";
import { Plus, Heart, Clock, Grid, List } from "lucide-react";
import PlaylistCard from "@/components/PlaylistCard";
import { playlists, recentlyPlayed, formatDuration } from "@/data/mockMusic";
import { usePlayer } from "@/context/PlayerContext";
import { cn } from "@/lib/utils";

const Library: React.FC = () => {
  const [viewMode, setViewMode] = React.useState<"grid" | "list">("grid");
  const { playPlaylist, currentTrack, isPlaying } = usePlayer();

  return (
    <div className="p-6 md:p-8 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold">Your Library</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode("grid")}
            className={cn(
              "p-2 rounded-lg transition-colors",
              viewMode === "grid"
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Grid className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={cn(
              "p-2 rounded-lg transition-colors",
              viewMode === "list"
                ? "bg-secondary text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Liked Songs Card */}
      <section className="mb-10">
        <div className="gradient-primary rounded-xl p-6 flex items-end gap-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iYSIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVHJhbnNmb3JtPSJyb3RhdGUoNDUpIj48cmVjdCB4PSIwIiB5PSIwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IGZpbGw9InVybCgjYSkiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIi8+PC9zdmc+')] opacity-50" />
          <div className="w-24 h-24 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-2xl relative">
            <Heart className="w-12 h-12 text-white fill-current" />
          </div>
          <div className="relative">
            <h2 className="text-2xl font-bold text-primary-foreground mb-1">Liked Songs</h2>
            <p className="text-primary-foreground/80 text-sm">{recentlyPlayed.length} songs</p>
          </div>
        </div>
      </section>

      {/* Playlists */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Playlists</h2>
          <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors text-sm font-medium">
            <Plus className="w-4 h-4" />
            Create Playlist
          </button>
        </div>

        {viewMode === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {playlists.map((playlist) => (
              <PlaylistCard key={playlist.id} playlist={playlist} size="lg" />
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {playlists.map((playlist) => {
              const isCurrentPlaylist = currentTrack && playlist.tracks.some(t => t.id === currentTrack.id);
              return (
                <Link
                  key={playlist.id}
                  to={`/playlist/${playlist.id}`}
                  className={cn(
                    "flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors group",
                    isCurrentPlaylist && "bg-secondary/30"
                  )}
                >
                  <img
                    src={playlist.cover}
                    alt={playlist.title}
                    className="w-14 h-14 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className={cn(
                      "font-medium truncate",
                      isCurrentPlaylist && "text-primary"
                    )}>
                      {playlist.title}
                    </p>
                    <p className="text-sm text-muted-foreground truncate">
                      Playlist • {playlist.tracks.length} tracks
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{Math.floor(playlist.totalDuration / 60)} min</span>
                  </div>
                  {isCurrentPlaylist && isPlaying && (
                    <div className="flex items-center gap-0.5 mr-2">
                      <span className="w-0.5 h-2 bg-primary rounded-full animate-bounce-subtle" />
                      <span className="w-0.5 h-3 bg-primary rounded-full animate-bounce-subtle [animation-delay:150ms]" />
                      <span className="w-0.5 h-1.5 bg-primary rounded-full animate-bounce-subtle [animation-delay:300ms]" />
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};

export default Library;
