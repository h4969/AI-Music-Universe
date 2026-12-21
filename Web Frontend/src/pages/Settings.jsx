
import { useEffect, useState } from "react";
import {
  Settings as SettingsIcon, Bell, Music2, Volume2,
  Shield, Monitor, Save, RotateCcw
} from "lucide-react";

const defaultSettings = {
  emailNotifications: true,
  productUpdates: false,
  playbackAutoplay: true,
  playbackCrossfade: false,
  highQualityAudio: true,
  privateProfile: true,
  saveListeningHistory: true,
  reduceMotion: false
};

const Settings = () => {
  const [settings, setSettings] = useState(defaultSettings);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const savedSettings = localStorage.getItem("amu_settings");
    if (savedSettings) {
      try {
        setSettings({ ...defaultSettings, ...JSON.parse(savedSettings) });
      } catch {
        localStorage.removeItem("amu_settings");
      }
    }
  }, []);

  const updateSetting = (name) => {
    setSettings((previous) => ({
      ...previous,
      [name]: !previous[name]
    }));
    setMessage("");
  };

  const saveSettings = () => {
    localStorage.setItem("amu_settings", JSON.stringify(settings));
    setMessage("Your preferences have been saved.");
    window.setTimeout(() => setMessage(""), 3000);
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    localStorage.setItem("amu_settings", JSON.stringify(defaultSettings));
    setMessage("Settings restored to their defaults.");
    window.setTimeout(() => setMessage(""), 3000);
  };

  const SettingToggle = ({ title, description, name }) => (
    <div className="setting-option">
      <div className="setting-option-text">
        <strong>{title}</strong>
        <p>{description}</p>
      </div>
      <label className="ps-switch">
        <input
          type="checkbox"
          checked={settings[name]}
          onChange={() => updateSetting(name)}
        />
        <span className="ps-switch-slider" />
      </label>
    </div>
  );

  return (
    <main className="profile-settings-page">
      <div className="ps-page-heading">
        <div>
          <p className="ps-eyebrow">PREFERENCES</p>
          <h1>Settings</h1>
          <p className="ps-subtitle">
            Personalize your listening experience.
          </p>
        </div>
        <div className="settings-heading-icon">
          <SettingsIcon size={25} />
        </div>
      </div>

      {message && <div className="ps-success-message">{message}</div>}

      <section className="ps-card settings-section">
        <div className="ps-card-heading">
          <div className="settings-section-title">
            <span className="settings-icon-box"><Bell size={19} /></span>
            <div>
              <h2>Notifications</h2>
              <p>Choose which updates you want to receive.</p>
            </div>
          </div>
        </div>

        <SettingToggle
          title="Email notifications"
          description="Receive important account updates by email."
          name="emailNotifications"
        />
        <SettingToggle
          title="Product updates"
          description="Hear about new features and improvements."
          name="productUpdates"
        />
      </section>

      <section className="ps-card settings-section">
        <div className="ps-card-heading">
          <div className="settings-section-title">
            <span className="settings-icon-box"><Music2 size={19} /></span>
            <div>
              <h2>Playback</h2>
              <p>Customize how your music plays.</p>
            </div>
          </div>
        </div>

        <SettingToggle
          title="Autoplay"
          description="Automatically continue playing suggested songs."
          name="playbackAutoplay"
        />
        <SettingToggle
          title="Crossfade"
          description="Create a smooth transition between songs."
          name="playbackCrossfade"
        />
        <SettingToggle
          title="High-quality audio"
          description="Prefer high-quality audio when available."
          name="highQualityAudio"
        />
      </section>

      <section className="ps-card settings-section">
        <div className="ps-card-heading">
          <div className="settings-section-title">
            <span className="settings-icon-box"><Shield size={19} /></span>
            <div>
              <h2>Privacy</h2>
              <p>Control your profile and listening data preferences.</p>
            </div>
          </div>
        </div>

        <SettingToggle
          title="Private profile"
          description="Keep your profile information private."
          name="privateProfile"
        />
        <SettingToggle
          title="Listening history"
          description="Allow the app to save your listening history."
          name="saveListeningHistory"
        />
      </section>

      <section className="ps-card settings-section">
        <div className="ps-card-heading">
          <div className="settings-section-title">
            <span className="settings-icon-box"><Monitor size={19} /></span>
            <div>
              <h2>Accessibility</h2>
              <p>Adjust the interface to your preferences.</p>
            </div>
          </div>
        </div>

        <SettingToggle
          title="Reduce animations"
          description="Preference for fewer visual animations."
          name="reduceMotion"
        />
        <div className="settings-theme-row">
          <div className="setting-option-text">
            <strong>Application theme</strong>
            <p>Your current AI Music Universe theme.</p>
          </div>
          <span className="settings-theme-label">
            <span /> Dark
          </span>
        </div>
      </section>

      <div className="settings-actions">
        <button className="ps-secondary-btn" onClick={resetSettings}>
          <RotateCcw size={17} /> Restore defaults
        </button>
        <button className="ps-primary-btn" onClick={saveSettings}>
          <Save size={17} /> Save preferences
        </button>
      </div>
    </main>
  );
};

export default Settings;
