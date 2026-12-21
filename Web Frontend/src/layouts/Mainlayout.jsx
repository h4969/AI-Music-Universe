
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import AudioPlayer from "../components/AudioPlayer";

const MainLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className={`app-shell ${isSidebarOpen ? "sidebar-toggled" : ""}`}>
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="main-section">
        <Navbar
          onMenuClick={() => setIsSidebarOpen((prev) => !prev)}
        />

        <main className="page-content">
          {children}
        </main>

        <AudioPlayer />
      </div>
    </div>
  );
};

export default MainLayout;
