
import { useState } from "react";
import {
  User,
  Bell,
  Palette,
  Info,
  Moon,
  Sun,
  Save,
  CheckCircle2
} from "lucide-react";
import "./parametre.css";

function Parametre() {
  const [profile, setProfile] = useState({
    name: "TaskFlow User",
    email: "user@taskflow.com"
  });

  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem("taskflow-profile", JSON.stringify(profile));
    setSaved(true);
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>Manage your account and application preferences.</p>
        </div>
      </div>

      <div className="settings-layout">
        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon"><User /></div>
            <div>
              <h2>Profile Settings</h2>
              <p>Update your personal information.</p>
            </div>
          </div>

          <div className="settings-form">
            <label htmlFor="profile-name">Full Name</label>
            <input
              id="profile-name"
              name="name"
              value={profile.name}
              onChange={handleProfileChange}
              placeholder="Enter your name"
            />

            <label htmlFor="profile-email">Email Address</label>
            <input
              id="profile-email"
              name="email"
              type="email"
              value={profile.email}
              onChange={handleProfileChange}
              placeholder="Enter your email"
            />

            <button className="settings-save-btn" onClick={handleSave}>
              <Save size={17} />
              Save Changes
            </button>

            {saved && (
              <p className="settings-success">
                <CheckCircle2 size={16} /> Changes saved successfully.
              </p>
            )}
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon"><Palette /></div>
            <div>
              <h2>Appearance</h2>
              <p>Customize your application experience.</p>
            </div>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              {darkMode ? <Moon /> : <Sun />}
              <div>
                <strong>Dark Mode</strong>
                <p>Enable dark appearance.</p>
              </div>
            </div>
            <label className="settings-switch">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
              />
              <span className="settings-slider" />
            </label>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon"><Bell /></div>
            <div>
              <h2>Notifications</h2>
              <p>Manage your notification preferences.</p>
            </div>
          </div>

          <div className="settings-option">
            <div className="settings-option-info">
              <Bell />
              <div>
                <strong>Task Notifications</strong>
                <p>Receive notifications about task updates.</p>
              </div>
            </div>
            <label className="settings-switch">
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
              />
              <span className="settings-slider" />
            </label>
          </div>
        </section>

        <section className="settings-card">
          <div className="settings-card-header">
            <div className="settings-icon"><Info /></div>
            <div>
              <h2>About TaskFlow</h2>
              <p>Application information.</p>
            </div>
          </div>

          <div className="settings-about">
            <div><span>Application</span><strong>TaskFlow</strong></div>
            <div><span>Version</span><strong>1.0.0</strong></div>
            <div><span>Backend</span><strong>Node.js & Express</strong></div>
            <div><span>Database</span><strong>PostgreSQL</strong></div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Parametre;