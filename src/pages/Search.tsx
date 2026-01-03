import React, { useState, useMemo } from "react";
import { Search as SearchIcon, X, Music, User, ListMusic } from "lucide-react";
import TrackRow from "@/components/TrackRow";
import PlaylistCard from "@/components/PlaylistCard";
import { tracks, playlists, artists, Track } from "@/data/mockMusic";
import { usePlayer } from "@/context/PlayerContext";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";

type FilterType = "all" | "tracks" | "artists" | "playlists";

const Search: React.FC = () => {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterType>("all");
  const { playPlaylist } = usePlayer();

  const filteredResults = useMemo(() => {
    if (!query.trim()) return { tracks: [], artists: [], playlists: [] };

    const lowerQuery = query.toLowerCase();

    const filteredTracks = tracks.filter(
      (t) =>
        t.title.toLowerCase().includes(lowerQuery) ||
        t.artist.name.toLowerCase().includes(lowerQuery) ||
        t.album.toLowerCase().includes(lowerQuery)
    );

    const filteredArtists = artists.filter((a) =>
      a.name.toLowerCase().includes(lowerQuery)
    );

    const filteredPlaylists = playlists.filter(
      (p) =>
        p.title.toLowerCase().includes(lowerQuery) ||
        p.description.toLowerCase().includes(lowerQuery)
    );

    return {
      tracks: filteredTracks,
      artists: filteredArtists,
      playlists: filteredPlaylists,
    };
  }, [query]);

  const handlePlayTrack = (trackIndex: number) => {
    playPlaylist(filteredResults.tracks, trackIndex);
  };

  const totalResults =
    filteredResults.tracks.length +
    filteredResults.artists.length +
    filteredResults.playlists.length;

  const filters: { type: FilterType; label: string; icon: React.ReactNode }[] = [
    { type: "all", label: "All", icon: null },
    { type: "tracks", label: "Tracks", icon: <Music className="w-4 h-4" /> },
    { type: "artists", label: "Artists", icon: <User className="w-4 h-4" /> },
    { type: "playlists", label: "Playlists", icon: <ListMusic className="w-4 h-4" /> },
  ];

  const showTracks = filter === "all" || filter === "tracks";
  const showArtists = filter === "all" || filter === "artists";
  const showPlaylists = filter === "all" || filter === "playlists";

  return (
    <div className="p-6 md:p-8 animate-fade-in">
      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-6">Search</h1>

        {/* Search Input */}
        <div className="relative max-w-xl">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What do you want to listen to?"
            className="pl-12 pr-10 h-12 bg-secondary/50 border-0 text-base focus-visible:ring-primary"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Filters */}
        {query && (
          <div className="flex items-center gap-2 mt-4">
            {filters.map((f) => (
              <button
                key={f.type}
                onClick={() => setFilter(f.type)}
                className={cn(
                  "flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200",
                  filter === f.type
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                )}
              >
                {f.icon}
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Results */}
      {query ? (
        totalResults > 0 ? (
          <div className="space-y-10">
            {/* Tracks */}
            {showTracks && filteredResults.tracks.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4">Tracks</h2>
                <div className="space-y-1">
                  {filteredResults.tracks.slice(0, 10).map((track, index) => (
                    <TrackRow
                      key={track.id}
                      track={track}
                      index={index}
                      onPlay={() => handlePlayTrack(index)}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Artists */}
            {showArtists && filteredResults.artists.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4">Artists</h2>
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                  {filteredResults.artists.map((artist) => (
                    <button
                      key={artist.id}
                      className="flex flex-col items-center gap-3 p-4 rounded-xl hover:bg-card transition-colors shrink-0"
                    >
                      <img
                        src={artist.image}
                        alt={artist.name}
                        className="w-32 h-32 rounded-full object-cover shadow-lg"
                      />
                      <span className="font-medium text-sm">{artist.name}</span>
                      <span className="text-xs text-muted-foreground">Artist</span>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Playlists */}
            {showPlaylists && filteredResults.playlists.length > 0 && (
              <section>
                <h2 className="text-xl font-bold mb-4">Playlists</h2>
                <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
                  {filteredResults.playlists.map((playlist) => (
                    <PlaylistCard key={playlist.id} playlist={playlist} />
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <SearchIcon className="w-16 h-16 text-muted-foreground/50 mb-4" />
            <h2 className="text-xl font-bold mb-2">No results found</h2>
            <p className="text-muted-foreground text-center max-w-md">
              We couldn't find anything matching "{query}". Try different keywords
              or check your spelling.
            </p>
          </div>
        )
      ) : (
        <div className="space-y-10">
          {/* Browse Categories */}
          <section>
            <h2 className="text-xl font-bold mb-4">Browse All</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {[
                { name: "Electronic", color: "from-cyan-500 to-teal-600" },
                { name: "Pop", color: "from-pink-500 to-rose-600" },
                { name: "Hip Hop", color: "from-orange-500 to-amber-600" },
                { name: "Rock", color: "from-red-500 to-rose-700" },
                { name: "Jazz", color: "from-indigo-500 to-purple-600" },
                { name: "Classical", color: "from-emerald-500 to-green-700" },
                { name: "Ambient", color: "from-blue-500 to-cyan-600" },
                { name: "R&B", color: "from-violet-500 to-purple-700" },
              ].map((genre) => (
                <button
                  key={genre.name}
                  className={cn(
                    "h-28 rounded-xl bg-gradient-to-br p-5 text-left text-white font-bold text-lg",
                    "transition-all duration-300 hover:scale-[1.02] hover:shadow-xl",
                    genre.color
                  )}
                >
                  {genre.name}
                </button>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};

export default Search;
