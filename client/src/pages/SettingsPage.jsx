import { Link } from 'react-router-dom';
import UnavailableNotice from '../components/UnavailableNotice.jsx';

function ProfileSection() {
  return (
    <section className="settings-card" aria-labelledby="profile-title">
      <div className="settings-card-heading">
        <span className="profile-placeholder" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5Z" />
          </svg>
        </span>
        <div>
          <p className="settings-eyebrow">PERSONAL INFORMATION</p>
          <h2 id="profile-title">Profile</h2>
        </div>
      </div>
      <UnavailableNotice title="Profile service unavailable">
        Profile details cannot be loaded or saved yet. The backend does not
        provide an authenticated current-user profile API, so no user
        information is displayed and no changes can be submitted.
      </UnavailableNotice>
    </section>
  );
}

function AccountSection() {
  return (
    <section className="settings-card" aria-labelledby="account-title">
      <div className="settings-card-heading">
        <span className="account-icon" aria-hidden="true">◎</span>
        <div>
          <p className="settings-eyebrow">ACCESS &amp; PREFERENCES</p>
          <h2 id="account-title">Account settings</h2>
        </div>
      </div>
      <UnavailableNotice title="Account information unavailable">
        Account status cannot be retrieved for the current user yet. Password
        changes, account deactivation, and deletion are not offered because no
        supporting account APIs are available.
      </UnavailableNotice>
    </section>
  );
}

export default function SettingsPage() {
  return (
    <main className="settings-shell">
      <nav className="settings-nav" aria-label="Main navigation">
        <Link className="brand" to="/">◈ DevFlow</Link>
        <Link className="settings-nav-link" to="/">Back to home</Link>
      </nav>

      <header className="settings-heading">
        <p className="settings-eyebrow">YOUR WORKSPACE</p>
        <h1>Profile &amp; account settings</h1>
        <p>
          Profile and account tools will be available here when the supporting
          services are ready.
        </p>
      </header>

      <div className="settings-grid">
        <ProfileSection />
        <AccountSection />
      </div>

      <p className="settings-footnote">
        This page does not make profile or account API requests. It will not
        store or submit information until the backend contracts are available.
      </p>
    </main>
  );
}
