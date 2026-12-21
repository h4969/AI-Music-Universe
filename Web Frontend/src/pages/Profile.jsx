
import { useEffect, useState } from "react";
import {
  UserRound, Mail, MapPin, Link as LinkIcon, Camera,
  Music2, CalendarDays, Save, Pencil, ShieldCheck
} from "lucide-react";

const defaultProfile = {
  name: "Siri",
  username: "musiclover",
  email: "",
  location: "",
  website: "",
  bio: "Music is my favourite way to express myself."
};

const Profile = () => {
  const [profile, setProfile] = useState(defaultProfile);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedProfile = localStorage.getItem("amu_profile");
    if (savedProfile) {
      try {
        setProfile({ ...defaultProfile, ...JSON.parse(savedProfile) });
      } catch {
        localStorage.removeItem("amu_profile");
      }
    }
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setProfile((previous) => ({ ...previous, [name]: value }));
  };

  const handleSave = (event) => {
    event.preventDefault();
    localStorage.setItem("amu_profile", JSON.stringify(profile));
    setIsEditing(false);
    setMessage("Profile saved successfully.");
    window.setTimeout(() => setMessage(""), 3000);
  };

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "U";

  return (
    <main className="profile-settings-page">
      <div className="ps-page-heading">
        <div>
          <p className="ps-eyebrow">YOUR ACCOUNT</p>
          <h1>My Profile</h1>
          <p className="ps-subtitle">
            Manage your personal information and public profile.
          </p>
        </div>

        <button
          className="ps-primary-btn"
          onClick={() => {
            setIsEditing((previous) => !previous);
            setMessage("");
          }}
        >
          <Pencil size={17} />
          {isEditing ? "Cancel editing" : "Edit profile"}
        </button>
      </div>

      {message && <div className="ps-success-message">{message}</div>}

      <section className="profile-hero-card">
        <div className="profile-avatar">{initials}</div>
        <div className="profile-hero-info">
          <h2>{profile.name || "Your Name"}</h2>
          <p>@{profile.username || "username"}</p>
          <span className="profile-member-label">
            <ShieldCheck size={15} /> Music Universe Member
          </span>
        </div>
        <div className="profile-hero-icon">
          <Music2 size={34} />
        </div>
      </section>

      <form onSubmit={handleSave} className="ps-card profile-details-card">
        <div className="ps-card-heading">
          <div>
            <h2>Personal information</h2>
            <p>Keep your account details up to date.</p>
          </div>
          <UserRound size={21} />
        </div>

        <div className="profile-form-grid">
          <label className="ps-field">
            <span>Full name</span>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Enter your full name"
              required
            />
          </label>

          <label className="ps-field">
            <span>Username</span>
            <input
              name="username"
              value={profile.username}
              onChange={handleChange}
              disabled={!isEditing}
              placeholder="Choose a username"
            />
          </label>

          <label className="ps-field">
            <span>Email address</span>
            <div className="ps-input-icon">
              <Mail size={17} />
              <input
                type="email"
                name="email"
                value={profile.email}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Enter your email"
              />
            </div>
          </label>

          <label className="ps-field">
            <span>Location</span>
            <div className="ps-input-icon">
              <MapPin size={17} />
              <input
                name="location"
                value={profile.location}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="Your city"
              />
            </div>
          </label>

          <label className="ps-field profile-full-width">
            <span>Website</span>
            <div className="ps-input-icon">
              <LinkIcon size={17} />
              <input
                type="url"
                name="website"
                value={profile.website}
                onChange={handleChange}
                disabled={!isEditing}
                placeholder="https://yourwebsite.com"
              />
            </div>
          </label>

          <label className="ps-field profile-full-width">
            <span>About me</span>
            <textarea
              name="bio"
              value={profile.bio}
              onChange={handleChange}
              disabled={!isEditing}
              rows={4}
              maxLength={250}
              placeholder="Tell us a little about yourself..."
            />
            <small>{profile.bio.length}/250 characters</small>
          </label>
        </div>

        {isEditing && (
          <div className="ps-form-actions">
            <button
              type="button"
              className="ps-secondary-btn"
              onClick={() => {
                const saved = localStorage.getItem("amu_profile");
                setProfile(saved ? { ...defaultProfile, ...JSON.parse(saved) } : defaultProfile);
                setIsEditing(false);
              }}
            >
              Cancel
            </button>
            <button type="submit" className="ps-primary-btn">
              <Save size={17} /> Save changes
            </button>
          </div>
        )}
      </form>

      <section className="ps-card profile-account-card">
        <div className="ps-card-heading">
          <div>
            <h2>Account information</h2>
            <p>Information about your Music Universe account.</p>
          </div>
          <CalendarDays size={21} />
        </div>

        <div className="profile-account-row">
          <span>Account type</span>
          <strong>Standard account</strong>
        </div>
        <div className="profile-account-row">
          <span>Profile visibility</span>
          <strong>Private</strong>
        </div>
      </section>
    </main>
  );
};

export default Profile;
