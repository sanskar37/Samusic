# Wavelength

A modern, production-ready music streaming interface built with React, TypeScript, and Tailwind CSS.

![Wavelength Preview](https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&h=600&fit=crop)

## Overview

Wavelength is a premium music streaming UI that demonstrates modern frontend development practices. Built as a showcase of React fundamentals, state management, and polished UX design—the kind of interface a real startup could ship.

This project focuses on **UI quality over functionality**. There's no actual audio streaming; instead, it's a beautifully crafted frontend that simulates a complete music listening experience.

## Features

### Core Experience
- 🎵 **Home Feed** — Featured playlists, recently played, mood-based browsing
- 🔍 **Smart Search** — Real-time filtering across tracks, artists, and playlists
- 📚 **Library** — Personal collection with grid/list view toggle
- 🎧 **Playlist Pages** — Full track listings with playback controls

### Player Interface
- Persistent bottom player bar across all routes
- Play/pause, skip, shuffle, repeat controls
- Animated progress bar with seek functionality
- Volume control with mute toggle
- Track info with like/save actions

### UI/UX Polish
- Dark-mode first design with teal accent
- Smooth hover states and micro-interactions
- Skeleton loading states for all sections
- Responsive layout (desktop → mobile)
- Custom scrollbars and glassmorphism effects

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 18 |
| Language | TypeScript |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Routing | React Router v6 |
| State | React Context API |
| Components | Radix UI + shadcn/ui |
| Icons | Lucide React |

## Project Structure

```
src/
├── components/
│   ├── Player.tsx          # Sticky bottom player
│   ├── Sidebar.tsx         # Collapsible navigation
│   ├── PlaylistCard.tsx    # Reusable playlist cards
│   ├── TrackRow.tsx        # Track list items
│   ├── Skeleton.tsx        # Loading states
│   └── ui/                 # shadcn components
├── pages/
│   ├── Home.tsx            # Main feed
│   ├── Search.tsx          # Search + browse
│   ├── Library.tsx         # User collection
│   ├── Playlist.tsx        # Playlist detail
│   └── NotFound.tsx        # 404 page
├── context/
│   └── PlayerContext.tsx   # Global player state
├── data/
│   └── mockMusic.ts        # Static music data
├── routes/
│   └── AppRoutes.tsx       # Route definitions
└── index.css               # Design system tokens
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/wavelength.git
cd wavelength

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## Design Philosophy

Wavelength follows a **dark-mode first** aesthetic with careful attention to:

- **Typography**: DM Sans for clean, modern readability
- **Color**: Deep charcoal backgrounds with teal/cyan accents
- **Motion**: Subtle transitions and bounce animations for playful feedback
- **Spacing**: Generous padding with clear visual hierarchy
- **Glass Effects**: Backdrop blur for depth and layering

The goal was to create something that feels **premium and polished**—not a Spotify clone, but an original take on music streaming UI.

## What This Demonstrates

- Strong React + TypeScript fundamentals
- Component composition and reusability
- Global state management with Context API
- Route-based navigation with React Router
- Responsive design with Tailwind CSS
- Attention to UX details (loading states, hover effects, accessibility)
- Clean code organization and naming conventions

## Future Improvements

- [ ] Audio playback with Web Audio API
- [ ] Keyboard shortcuts for player controls
- [ ] Playlist creation and management
- [ ] Search history and suggestions
- [ ] Dark/light theme toggle
- [ ] Mobile-optimized player view

---

Built with attention to craft by a frontend engineer who cares about the details.
