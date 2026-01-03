import React from "react";
import { cn } from "@/lib/utils";

interface SkeletonCardProps {
  className?: string;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ className }) => {
  return (
    <div className={cn("p-3 rounded-xl bg-card/50 w-44", className)}>
      <div className="h-44 rounded-lg bg-muted animate-pulse mb-4" />
      <div className="h-4 w-3/4 rounded bg-muted animate-pulse mb-2" />
      <div className="h-3 w-1/2 rounded bg-muted animate-pulse" />
    </div>
  );
};

export const SkeletonTrackRow: React.FC = () => {
  return (
    <div className="grid grid-cols-[2rem_1fr_1fr_auto] gap-4 items-center px-4 py-3">
      <div className="h-4 w-4 rounded bg-muted animate-pulse" />
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded bg-muted animate-pulse hidden md:block" />
        <div className="space-y-2">
          <div className="h-4 w-32 rounded bg-muted animate-pulse" />
          <div className="h-3 w-20 rounded bg-muted animate-pulse md:hidden" />
        </div>
      </div>
      <div className="h-3 w-24 rounded bg-muted animate-pulse hidden md:block" />
      <div className="h-3 w-10 rounded bg-muted animate-pulse" />
    </div>
  );
};

export const SkeletonMoodCard: React.FC = () => {
  return (
    <div className="h-32 rounded-2xl bg-muted animate-pulse" />
  );
};
