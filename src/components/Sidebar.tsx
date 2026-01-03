import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Search,
  Library,
  Music2,
  ChevronLeft,
  ChevronRight,
  Plus,
  ListMusic,
} from "lucide-react";
import { playlists } from "@/data/mockMusic";
import { cn } from "@/lib/utils";

interface NavItemProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  isCollapsed: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, label, isCollapsed }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={cn(
        "flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 group",
        isActive
          ? "bg-secondary text-primary"
          : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
      )}
    >
      <span className="shrink-0">{icon}</span>
      {!isCollapsed && (
        <span className="font-medium truncate">{label}</span>
      )}
    </Link>
  );
};

const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "h-full bg-sidebar flex flex-col border-r border-sidebar-border transition-all duration-300 shrink-0",
        isCollapsed ? "w-[72px]" : "w-[280px]"
      )}
    >
      {/* Logo */}
      <div className="p-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0">
            <Music2 className="w-5 h-5 text-primary-foreground" />
          </div>
          {!isCollapsed && (
            <span className="text-xl font-bold gradient-text">Samusic</span>
          )}
        </Link>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="p-2 rounded-lg hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="px-3 py-2 space-y-1">
        <NavItem
          to="/"
          icon={<Home className="w-5 h-5" />}
          label="Home"
          isCollapsed={isCollapsed}
        />
        <NavItem
          to="/search"
          icon={<Search className="w-5 h-5" />}
          label="Search"
          isCollapsed={isCollapsed}
        />
        <NavItem
          to="/library"
          icon={<Library className="w-5 h-5" />}
          label="Library"
          isCollapsed={isCollapsed}
        />
      </nav>

      {/* Divider */}
      <div className="mx-4 my-4 border-t border-sidebar-border" />

      {/* Playlists Section */}
      <div className="flex-1 overflow-hidden flex flex-col px-3">
        {!isCollapsed && (
          <div className="flex items-center justify-between px-3 mb-3">
            <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
              Playlists
            </span>
            <button className="p-1.5 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground">
              <Plus className="w-4 h-4" />
            </button>
          </div>
        )}
        <div className="flex-1 overflow-y-auto scrollbar-hide space-y-1">
          {playlists.map((playlist) => (
            <Link
              key={playlist.id}
              to={`/playlist/${playlist.id}`}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200",
                "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              {isCollapsed ? (
                <ListMusic className="w-5 h-5 shrink-0" />
              ) : (
                <>
                  <img
                    src={playlist.cover}
                    alt={playlist.title}
                    className="w-10 h-10 rounded-md object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{playlist.title}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {playlist.tracks.length} tracks
                    </p>
                  </div>
                </>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-sidebar-border">
          <p className="text-xs text-muted-foreground text-center">
            Samusic © 2024
          </p>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
