
import { useState } from "react";
import { Search, Bell, Menu, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout request failed:", error);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  const handleProfile = () => {
    setShowMenu(false);
    navigate("/profile");
  };

  const username = user?.username || "User";

  return (
    <header className="navbar">
      <button
        className="menu-button"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu size={23} />
      </button>

      <div className="search-box">
        <Search size={19} />
        <input
          type="search"
          placeholder="Search songs, artists, albums..."
          aria-label="Search music"
        />
        <span className="search-shortcut">⌘ K</span>
      </div>

      <div className="navbar-actions">
        <button className="icon-button" aria-label="Notifications">
          <Bell size={20} />
        </button>

        <div className="user-menu-container">
          <button
            className="user-profile-button"
            onClick={() => setShowMenu(!showMenu)}
            aria-expanded={showMenu}
          >
            <div className="user-avatar">
              {username.charAt(0).toUpperCase()}
            </div>
            <span className="navbar-username">{username}</span>
          </button>

                    {showMenu && (
            <div className="user-dropdown">
              <button
                className="logout-button"
                onClick={handleProfile}
              >
                <User size={17} />
                <span>Profile</span>
              </button>

              <button
                className="logout-button"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
