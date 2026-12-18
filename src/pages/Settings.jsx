import { useState } from 'react';

import {
  Settings as SettingsIcon,
  User,
  LayoutDashboard,
  Database,
  Save,
} from 'lucide-react';

function Settings() {
  const [username, setUsername] = useState(() => {
    return localStorage.getItem('gitpulse-default-username') || '';
  });
  const [saved, setSaved] = useState(false);

  const handleSaveUsername = () => {
  localStorage.setItem(
    'gitpulse-default-username',
    username.trim()
  );

  setSaved(true);
};

  return (
    <div className="mt-8 space-y-8">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-[#E6E9F8]">
          Settings
        </h1>
        <p className="text-sm text-[#A8B2D1] mt-2">
          Manage your GitPulse dashboard preferences.
        </p>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">

        <section className="bg-[#12182B] border border-[#252E4A] rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <User className="text-blue-400" size={20} />
            <h2 className="text-lg font-semibold text-[#E6E9F8]">
              GitHub Profile
            </h2>
          </div>
          <p className="text-sm text-[#A8B2D1]">
  Set your preferred GitHub username for quick access.
</p>

<div className="mt-5 flex flex-col sm:flex-row gap-3">
  <input
    type="text"
    value={username}
    onChange={(e) => setUsername(e.target.value)}
    placeholder="Enter GitHub username"
    className="flex-1 bg-[#0b1020] border border-[#252E4A] rounded-lg px-4 py-3 text-sm text-[#E6E9F8] outline-none focus:border-blue-500"
  />

  <button
    onClick={handleSaveUsername}
    className="flex items-center justify-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors"
  >
    <Save size={16} />
    Save
  </button>
  {saved && (
    <p className="text-sm text-green-400 mt-2">
        ✓ Username successfully saved!
    </p>
)}
</div>
        </section>

        <section className="bg-[#12182B] border border-[#252E4A] rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <LayoutDashboard className="text-blue-400" size={20} />
            <h2 className="text-lg font-semibold text-[#E6E9F8]">
              Dashboard Preferences
            </h2>
          </div>
          <p className="text-sm text-[#A8B2D1]">
            Customize how your dashboard displays information.
          </p>
        </section>

        <section className="bg-[#12182B] border border-[#252E4A] rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Database className="text-blue-400" size={20} />
            <h2 className="text-lg font-semibold text-[#E6E9F8]">
              Data Management
            </h2>
          </div>
          <p className="text-sm text-[#A8B2D1]">
            Manage your locally stored search history.
          </p>
        </section>

      </div>
    </div>
  );
}


export default Settings;
