export interface Artist {
  id: string;
  name: string;
  image: string;
}

export interface Track {
  id: string;
  title: string;
  artist: Artist;
  album: string;
  duration: number;
  cover: string;
}

export interface Playlist {
  id: string;
  title: string;
  description: string;
  cover: string;
  tracks: Track[];
  createdBy: string;
  totalDuration: number;
}

export interface MoodCard {
  id: string;
  title: string;
  gradient: string;
  icon: string;
}

export const artists: Artist[] = [
  { id: "1", name: "Luna Eclipse", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop" },
  { id: "2", name: "Neon Pulse", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop" },
  { id: "3", name: "Crystal Waves", image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&h=200&fit=crop" },
  { id: "4", name: "Midnight Echoes", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop" },
  { id: "5", name: "Solar Drift", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&h=200&fit=crop" },
  { id: "6", name: "Arctic Sound", image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop" },
  { id: "7", name: "Velvet Storm", image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop" },
  { id: "8", name: "Echo Chamber", image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200&h=200&fit=crop" },
];

export const tracks: Track[] = [
  { id: "t1", title: "Midnight Drive", artist: artists[0], album: "Neon Nights", duration: 234, cover: "https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=300&h=300&fit=crop" },
  { id: "t2", title: "Electric Dreams", artist: artists[1], album: "Future State", duration: 198, cover: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&h=300&fit=crop" },
  { id: "t3", title: "Ocean Breeze", artist: artists[2], album: "Coastal Vibes", duration: 267, cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=300&h=300&fit=crop" },
  { id: "t4", title: "Starlight Serenade", artist: artists[3], album: "Celestial", duration: 312, cover: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=300&h=300&fit=crop" },
  { id: "t5", title: "Urban Pulse", artist: artists[4], album: "City Lights", duration: 189, cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=300&h=300&fit=crop" },
  { id: "t6", title: "Frozen Horizon", artist: artists[5], album: "Northern Lights", duration: 276, cover: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=300&h=300&fit=crop" },
  { id: "t7", title: "Velvet Night", artist: artists[6], album: "Shadows", duration: 245, cover: "https://images.unsplash.com/photo-1557682250-33bd709cbe85?w=300&h=300&fit=crop" },
  { id: "t8", title: "Reverb", artist: artists[7], album: "Sound Waves", duration: 223, cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop" },
  { id: "t9", title: "Daybreak", artist: artists[0], album: "Morning Glory", duration: 201, cover: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=300&fit=crop" },
  { id: "t10", title: "Neon Glow", artist: artists[1], album: "Future State", duration: 178, cover: "https://images.unsplash.com/photo-1550684376-efcbd6e3f031?w=300&h=300&fit=crop" },
  { id: "t11", title: "Sunset Boulevard", artist: artists[2], album: "Golden Hour", duration: 289, cover: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=300&h=300&fit=crop" },
  { id: "t12", title: "Moonlit Path", artist: artists[3], album: "Celestial", duration: 256, cover: "https://images.unsplash.com/photo-1532767153582-b1a0e5145009?w=300&h=300&fit=crop" },
  { id: "t13", title: "Rhythm City", artist: artists[4], album: "City Lights", duration: 212, cover: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=300&h=300&fit=crop" },
  { id: "t14", title: "Aurora", artist: artists[5], album: "Northern Lights", duration: 298, cover: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=300&h=300&fit=crop" },
  { id: "t15", title: "Silk & Shadow", artist: artists[6], album: "Shadows", duration: 234, cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=300&h=300&fit=crop" },
  { id: "t16", title: "Bass Drop", artist: artists[7], album: "Sound Waves", duration: 187, cover: "https://images.unsplash.com/photo-1571974599782-87624638275e?w=300&h=300&fit=crop" },
];

export const playlists: Playlist[] = [
  {
    id: "p1",
    title: "Chill Vibes",
    description: "Relaxing beats for your evening wind-down",
    cover: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=400&h=400&fit=crop",
    tracks: [tracks[0], tracks[2], tracks[5], tracks[8], tracks[11]],
    createdBy: "Wavelength",
    totalDuration: 1320,
  },
  {
    id: "p2",
    title: "Electronic Essentials",
    description: "The best electronic tracks for any mood",
    cover: "https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=400&h=400&fit=crop",
    tracks: [tracks[1], tracks[4], tracks[7], tracks[9], tracks[12], tracks[15]],
    createdBy: "Wavelength",
    totalDuration: 1187,
  },
  {
    id: "p3",
    title: "Night Drive",
    description: "Perfect soundtrack for late night cruising",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=400&fit=crop",
    tracks: [tracks[0], tracks[3], tracks[6], tracks[10], tracks[13]],
    createdBy: "Wavelength",
    totalDuration: 1378,
  },
  {
    id: "p4",
    title: "Cosmic Journey",
    description: "Space-inspired ambient soundscapes",
    cover: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=400&h=400&fit=crop",
    tracks: [tracks[3], tracks[5], tracks[11], tracks[13]],
    createdBy: "Wavelength",
    totalDuration: 1142,
  },
  {
    id: "p5",
    title: "Urban Beats",
    description: "City sounds and metropolitan rhythms",
    cover: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=400&fit=crop",
    tracks: [tracks[4], tracks[7], tracks[12], tracks[15]],
    createdBy: "Wavelength",
    totalDuration: 821,
  },
  {
    id: "p6",
    title: "Acoustic Sessions",
    description: "Stripped-down intimate performances",
    cover: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=400&h=400&fit=crop",
    tracks: [tracks[2], tracks[8], tracks[10], tracks[14]],
    createdBy: "Wavelength",
    totalDuration: 1034,
  },
];

export const recentlyPlayed: Track[] = [tracks[0], tracks[3], tracks[7], tracks[1], tracks[5]];

export const moodCards: MoodCard[] = [
  { id: "m1", title: "Focus", gradient: "from-cyan-500 to-blue-600", icon: "brain" },
  { id: "m2", title: "Workout", gradient: "from-orange-500 to-red-600", icon: "dumbbell" },
  { id: "m3", title: "Relax", gradient: "from-emerald-500 to-teal-600", icon: "leaf" },
  { id: "m4", title: "Party", gradient: "from-pink-500 to-purple-600", icon: "party-popper" },
  { id: "m5", title: "Sleep", gradient: "from-indigo-500 to-purple-700", icon: "moon" },
  { id: "m6", title: "Romance", gradient: "from-rose-500 to-pink-600", icon: "heart" },
];

export const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
};

export const formatTotalDuration = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  if (hours > 0) {
    return `${hours} hr ${mins} min`;
  }
  return `${mins} min`;
};
