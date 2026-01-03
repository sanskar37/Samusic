import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import PlaylistPage from "@/pages/Playlist";
import Search from "@/pages/Search";
import Library from "@/pages/Library";
import NotFound from "@/pages/NotFound";

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/search" element={<Search />} />
      <Route path="/library" element={<Library />} />
      <Route path="/playlist/:id" element={<PlaylistPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
