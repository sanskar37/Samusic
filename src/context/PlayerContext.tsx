import React, { createContext, useContext, useState, ReactNode } from "react";
import { Track, tracks } from "@/data/mockMusic";

interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  progress: number;
  volume: number;
  queue: Track[];
}

interface PlayerContextType extends PlayerState {
  playTrack: (track: Track) => void;
  togglePlay: () => void;
  nextTrack: () => void;
  previousTrack: () => void;
  setProgress: (progress: number) => void;
  setVolume: (volume: number) => void;
  addToQueue: (track: Track) => void;
  clearQueue: () => void;
  playPlaylist: (tracks: Track[], startIndex?: number) => void;
}

const PlayerContext = createContext<PlayerContextType | undefined>(undefined);

export const PlayerProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PlayerState>({
    currentTrack: null,
    isPlaying: false,
    progress: 0,
    volume: 75,
    queue: [],
  });

  const playTrack = (track: Track) => {
    setState((prev) => ({
      ...prev,
      currentTrack: track,
      isPlaying: true,
      progress: 0,
    }));
  };

  const togglePlay = () => {
    setState((prev) => ({
      ...prev,
      isPlaying: !prev.isPlaying,
    }));
  };

  const nextTrack = () => {
    if (state.queue.length === 0) return;
    
    const currentIndex = state.queue.findIndex((t) => t.id === state.currentTrack?.id);
    const nextIndex = currentIndex + 1;
    
    if (nextIndex < state.queue.length) {
      setState((prev) => ({
        ...prev,
        currentTrack: prev.queue[nextIndex],
        progress: 0,
        isPlaying: true,
      }));
    }
  };

  const previousTrack = () => {
    if (state.queue.length === 0) return;
    
    const currentIndex = state.queue.findIndex((t) => t.id === state.currentTrack?.id);
    const prevIndex = currentIndex - 1;
    
    if (prevIndex >= 0) {
      setState((prev) => ({
        ...prev,
        currentTrack: prev.queue[prevIndex],
        progress: 0,
        isPlaying: true,
      }));
    }
  };

  const setProgress = (progress: number) => {
    setState((prev) => ({ ...prev, progress }));
  };

  const setVolume = (volume: number) => {
    setState((prev) => ({ ...prev, volume }));
  };

  const addToQueue = (track: Track) => {
    setState((prev) => ({
      ...prev,
      queue: [...prev.queue, track],
    }));
  };

  const clearQueue = () => {
    setState((prev) => ({ ...prev, queue: [] }));
  };

  const playPlaylist = (playlistTracks: Track[], startIndex = 0) => {
    setState((prev) => ({
      ...prev,
      queue: playlistTracks,
      currentTrack: playlistTracks[startIndex] || null,
      isPlaying: true,
      progress: 0,
    }));
  };

  return (
    <PlayerContext.Provider
      value={{
        ...state,
        playTrack,
        togglePlay,
        nextTrack,
        previousTrack,
        setProgress,
        setVolume,
        addToQueue,
        clearQueue,
        playPlaylist,
      }}
    >
      {children}
    </PlayerContext.Provider>
  );
};

export const usePlayer = (): PlayerContextType => {
  const context = useContext(PlayerContext);
  if (!context) {
    throw new Error("usePlayer must be used within a PlayerProvider");
  }
  return context;
};
