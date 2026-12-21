
import { NavLink } from "react-router-dom";
import {
  Home,
  Compass,
  Library,
  Heart,
  ListMusic,
  Sparkles,
  Music2,
  UserRound,
  Settings,
  X,
  FileMusic,
} from "lucide-react";

const navigation = [
  { label: "Home", path: "/", icon: Home },
  { label: "Explore", path: "/explore", icon: Compass },
  { label: "Recommended", path: "/recommended", icon: Sparkles },
  { label: "My Library", path: "/library", icon: Library },
  { label: "Favourites", path: "/favorites", icon: Heart },
  { label: "Playlists", path: "/playlists", icon: ListMusic },
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && (
        <button
          className="sidebar-overlay"
          onClick={onClose}
          aria-label="Close navigation"
        />
      )}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        {/* Brand */}
        <div className="brand">
          <div className="brand-icon">
            <Music2 size={23} />
          </div>

          <span>
            AI Music <strong>Universe</strong>
          </span>

          <button
            className="mobile-close"
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        {/* Discover */}
        <div className="sidebar-group">
          <p className="sidebar-heading">DISCOVER</p>

          {navigation.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              onClick={onClose}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? "active" : ""}`
              }
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </div>

        {/* Create with AI */}
        <div className="sidebar-group">
          <p className="sidebar-heading">CREATE WITH AI</p>

          <NavLink
            to="/ai-lyrics"
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <Sparkles size={19} />
            <span>AI Lyrics Studio</span>
          </NavLink>

          <NavLink
            to="/my-saved-lyrics"
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <FileMusic size={19} />
            <span>My Saved Lyrics</span>
          </NavLink>

          <NavLink
            to="/generate-music"
            onClick={onClose}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? "active" : ""}`
            }
          >
            <Music2 size={19} />
            <span>Generate Music</span>
          </NavLink>
        </div>

        {/* Bottom navigation */}
        <div className="sidebar-bottom">
          <NavLink
            to="/profile"
            className="sidebar-link"
            onClick={onClose}
          >
            <UserRound size={19} />
            <span>Profile</span>
          </NavLink>

          <NavLink
            to="/settings"
            className="sidebar-link"
            onClick={onClose}
          >
            <Settings size={19} />
            <span>Settings</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
