import React, { useState, useEffect } from "react";
import {
  ChevronRight,
  Brain,
  Dumbbell,
  Leaf,
  PartyPopper,
  Moon,
  Heart,
} from "lucide-react";
import PlaylistCard from "@/components/PlaylistCard";
import { SkeletonCard, SkeletonMoodCard } from "@/components/Skeleton";
import { playlists, recentlyPlayed, moodCards, Track, formatDuration } from "@/data/mockMusic";
import { usePlayer } from "@/context/PlayerContext";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ReactNode> = {
  brain: <Brain className="w-8 h-8" />,
  dumbbell: <Dumbbell className="w-8 h-8" />,
  leaf: <Leaf className="w-8 h-8" />,
  "party-popper": <PartyPopper className="w-8 h-8" />,
  moon: <Moon className="w-8 h-8" />,
  heart: <Heart className="w-8 h-8" />,
};

interface SectionProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Section: React.FC<SectionProps> = ({ title, children, className }) => (
  <section className={cn("mb-10", className)}>
    <div className="flex items-center justify-between mb-5">
      <h2 className="text-xl font-bold">{title}</h2>
      <button className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors">
        See all <ChevronRight className="w-4 h-4" />
      </button>
    </div>
    {children}
  </section>
);

interface RecentTrackCardProps {
  track: Track;
}

const RecentTrackCard: React.FC<RecentTrackCardProps> = ({ track }) => {
  const { playTrack, currentTrack, isPlaying, togglePlay, queue, playPlaylist } = usePlayer();
  const isCurrentTrack = currentTrack?.id === track.id;

  const handleClick = () => {
    if (isCurrentTrack) {
      togglePlay();
    } else {
      playPlaylist(recentlyPlayed, recentlyPlayed.findIndex(t => t.id === track.id));
    }
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "flex items-center gap-3 p-2 pr-4 rounded-md bg-secondary/30 hover:bg-secondary/60 transition-all duration-200 group w-full text-left",
        isCurrentTrack && "bg-secondary/60"
      )}
    >
      <img
        src={track.cover}
        alt={track.title}
        className="w-12 h-12 rounded object-cover"
      />
      <span
        className={cn(
          "font-medium text-sm truncate flex-1",
          isCurrentTrack && "text-primary"
        )}
      >
        {track.title}
      </span>
      {isCurrentTrack && isPlaying && (
        <div className="flex items-center gap-0.5">
          <span className="w-0.5 h-2 bg-primary rounded-full animate-bounce-subtle" />
          <span className="w-0.5 h-3 bg-primary rounded-full animate-bounce-subtle [animation-delay:150ms]" />
          <span className="w-0.5 h-1.5 bg-primary rounded-full animate-bounce-subtle [animation-delay:300ms]" />
        </div>
      )}
    </button>
  );
};

const Home: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <div className="p-6 md:p-8 animate-fade-in">
      {/* Hero Section */}
      <header className="mb-10">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">{getGreeting()}</h1>
        <p className="text-muted-foreground">Discover your next favorite sound</p>
      </header>

      {/* Recently Played Grid */}
      <Section title="Recently Played">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {isLoading
            ? Array(6)
                .fill(0)
                .map((_, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 p-2 rounded-md bg-secondary/30"
                  >
                    <div className="w-12 h-12 rounded bg-muted animate-pulse" />
                    <div className="h-4 w-24 rounded bg-muted animate-pulse" />
                  </div>
                ))
            : recentlyPlayed.map((track) => (
                <RecentTrackCard key={track.id} track={track} />
              ))}
        </div>
      </Section>

      {/* Mood Cards */}
      <Section title="Browse by Mood">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {isLoading
            ? Array(6)
                .fill(0)
                .map((_, i) => <SkeletonMoodCard key={i} />)
            : moodCards.map((mood) => (
                <button
                  key={mood.id}
                  className={cn(
                    "h-32 rounded-2xl bg-gradient-to-br p-5 flex flex-col justify-between text-white",
                    "transition-all duration-300 hover:scale-[1.02] hover:shadow-xl",
                    mood.gradient
                  )}
                >
                  {iconMap[mood.icon]}
                  <span className="font-bold text-lg">{mood.title}</span>
                </button>
              ))}
        </div>
      </Section>

      {/* Featured Playlists */}
      <Section title="Featured Playlists">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
          {isLoading
            ? Array(6)
                .fill(0)
                .map((_, i) => <SkeletonCard key={i} />)
            : playlists.map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
        </div>
      </Section>

      {/* Made for You */}
      <Section title="Made For You">
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide -mx-2 px-2">
          {isLoading
            ? Array(6)
                .fill(0)
                .map((_, i) => <SkeletonCard key={i} />)
            : [...playlists].reverse().map((playlist) => (
                <PlaylistCard key={playlist.id} playlist={playlist} />
              ))}
        </div>
      </Section>
    </div>
  );
};

export default Home;
