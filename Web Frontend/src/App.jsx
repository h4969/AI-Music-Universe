
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProtectedRoute from "./components/ProtectedRoute";

import Library from "./pages/Library";
import RecentlyPlayed from "./pages/RecentlyPlayed";
import Favorites from "./pages/Favorites";
import Playlists from "./pages/Playlists";
import Explore from "./pages/Explore";
import Recommended from "./pages/Recommended";
import SongDetails from "./pages/SongDetails";
import AILyricsStudio from "./pages/AILyricsStudio";
import MySavedLyrics from "./pages/MySavedLyrics";
import GenerateMusic from "./pages/GenerateMusic";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected application routes */}
        <Route element={<ProtectedRoute />}>
          <Route
            path="/"
            element={
              <MainLayout>
                <Home />
              </MainLayout>
            }
          />

          <Route
            path="/explore"
            element={
              <MainLayout>
                <Explore />
              </MainLayout>
            }
          />

          <Route
            path="/library"
            element={
              <MainLayout>
                <Library />
              </MainLayout>
            }
          />

          <Route
            path="/recently-played"
            element={
              <MainLayout>
                <RecentlyPlayed />
              </MainLayout>
            }
          />

          <Route
            path="/favorites"
            element={
              <MainLayout>
                <Favorites />
              </MainLayout>
            }
          />

          <Route
            path="/playlists"
            element={
              <MainLayout>
                <Playlists />
              </MainLayout>
            }
          />

          <Route
            path="/ai-lyrics"
            element={
              <MainLayout>
                <AILyricsStudio />
              </MainLayout>
            }
          />

          <Route
            path="/my-saved-lyrics"
            element={
              <MainLayout>
                <MySavedLyrics />
              </MainLayout>
            }
          />

          <Route
            path="/generate-music"
            element={
              <MainLayout>
                <GenerateMusic />
              </MainLayout>
            }
          />

          <Route
            path="/recommended"
            element={
              <MainLayout>
                <Recommended />
              </MainLayout>
            }
          />

          <Route
            path="/song/:id"
            element={
              <MainLayout>
                <SongDetails />
              </MainLayout>
            }
          />

          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
