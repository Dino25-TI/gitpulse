import { useState } from 'react';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import StatsCards from './components/StatsCards';
import LanguageChart from './components/LanguageChart';
import RepositoryList from './components/RepositoryList';
import ActivityFeed from './components/ActivityFeed';
import RepositoryOverview from './components/RepositoryOverview';
import Explore from './pages/Explore';
import SearchHistory from './pages/SearchHistory';
import Settings from './pages/Settings';

import {
  getUser,
  getRepositories,
  getActivities,
} from './services/github';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [repositories, setRepositories] = useState([]);
  const [activities, setActivities] = useState([]);
  const [activePage, setActivePage] = useState('Dashboard');
  const [searchHistory, setSearchHistory] = useState(() => {
  const savedHistory = localStorage.getItem('gitpulse-history');

  return savedHistory ? JSON.parse(savedHistory) : [];
});
  const saveSearchHistory = (newHistory) => {
  setSearchHistory(newHistory);

  localStorage.setItem(
    'gitpulse-history',
    JSON.stringify(newHistory)
  );
};

  const handleSearch = async (username) => {
    setLoading(true);
    setError('');
    setUser(null);

    try {
      const userData = await getUser(username);
      const repoData = await getRepositories(username);
      const activityData = await getActivities(username);

      setUser(userData);
      setRepositories(repoData);
      setActivities(activityData);
      const newEntry = {
        login: userData.login,
        avatar_url: userData.avatar_url,
        searchedAt: new Date().toISOString(),
      };

      const updatedHistory = [
        newEntry,
        ...searchHistory.filter(
          (item) => item.login.toLowerCase() !== userData.login.toLowerCase()
        ),
      ].slice(0, 20);

      saveSearchHistory(updatedHistory);
    } catch (err) {
      if (err.response?.status === 404) {
        setError('GitHub username tidak ditemukan.');
      } else if (err.response?.status === 403) {
        setError('Batas permintaan GitHub API tercapai. Coba lagi nanti.');
      } else {
        setError('Gagal mengambil data. Periksa koneksi internetmu.');
      }
    } finally {
      setLoading(false);
    }
  };
  const handleDeleteHistory = (login) => {
    const updatedHistory = searchHistory.filter(
      (item) => item.login.toLowerCase() !== login.toLowerCase()
    );

    saveSearchHistory(updatedHistory);
  };

  const handleClearHistory = () => {
    saveSearchHistory([]);
  };

  return (
    <div className="min-h-screen bg-[#0b1020] flex overflow-x-hidden">

      <Sidebar 
        activePage={activePage}
        onNavigate={setActivePage}      
      />

      <main className="flex-1 min-w-0 px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <Navbar
          onSearch={handleSearch}
          loading={loading}
        />

        {/* Error Message */}
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
            {error}
          </div>
        )}
{activePage === 'Explore' ? (
  <Explore />
) : activePage === 'Search History' ? (
  <SearchHistory
    history={searchHistory}
    onSearch={handleSearch}
    onDelete={handleDeleteHistory}
    onClear={handleClearHistory}
  />
) : activePage === 'Settings' ? (
  <Settings />
) : (
  <>
        
{/* GitHub Profile */}
{user && (
  <section className="bg-[#12182B] border border-[#252E4A] rounded-md px-6 py-7 sm:px-8 sm:py-8 mb-0 flex flex-col sm:flex-row items-center sm:items-center gap-5 sm:gap-7">

    {/* Avatar */}
    <img
      src={user.avatar_url}
      alt={user.login}
      className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-blue-500/70 object-cover shrink-0"
    />

    {/* Profile Information */}
    <div className="flex-1 min-w-0 text-center sm:text-left">

      <h2 className="text-xl sm:text-2xl font-bold text-[#E6E9F8]">
        {user.name || user.login}
      </h2>

      <p className="text-blue-400 text-sm mt-1">
        @{user.login}
      </p>

      <p className="text-[#A8B2D1] text-sm mt-3 leading-relaxed">
        {user.bio || 'No bio available.'}
      </p>

      {/* Profile Statistics */}
      <div className="flex flex-wrap justify-center sm:justify-start gap-x-6 gap-y-3 mt-5">

        <span className="text-sm text-[#A8B2D1]">
          <strong className="text-[#E6E9F8] mr-1">
            {user.public_repos}
          </strong>
          Repositories
        </span>

        <span className="text-sm text-[#A8B2D1]">
          <strong className="text-[#E6E9F8] mr-1">
            {user.followers}
          </strong>
          Followers
        </span>

        <span className="text-sm text-[#A8B2D1]">
          <strong className="text-[#E6E9F8] mr-1">
            {user.following}
          </strong>
          Following
        </span>

      </div>
    </div>

    {/* GitHub Profile Link */}
    <a
      href={user.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="shrink-0 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
    >
      View GitHub Profile ↗
    </a>

  </section>
)}

        
{/* Dashboard Content */}
<div className="flex flex-col gap-8">

  {/* Statistics */}
{user && (
  <div style={{ marginTop: '30px' }}>
    <StatsCards
      user={user}
      repositories={repositories}
    />
  </div>
)}

  {user ? (
  <div className="flex flex-col gap-8">

    {/* Analytics Section */}
    <div
      className="grid grid-cols-1 xl:grid-cols-12 items-stretch"
      style={{
        columnGap: '32px',
        rowGap: '24px',
      }}
    >

      <div className="xl:col-span-5 min-w-0">
        <LanguageChart repositories={repositories} />
      </div>

      <div className="xl:col-span-7 min-w-0">
        <RepositoryOverview activities={activities} />
      </div>

    </div>

    {/* Repository and Activity Section */}
    <div
      className="grid grid-cols-1 xl:grid-cols-12 items-stretch"
      style={{
        columnGap: '32px',
        rowGap: '24px',
      }}
    >

      <section className="xl:col-span-7 min-w-0">
        <RepositoryList repositories={repositories} />
      </section>

      <section className="xl:col-span-5 min-w-0">
        <ActivityFeed activities={activities} />
      </section>

    </div>

    </div>
) : (
  <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
    <section className="xl:col-span-7 min-w-0">
      <ActivityFeed activities={activities} />
    </section>

    <section className="xl:col-span-5 min-w-0">
      <RepositoryList repositories={repositories} />
    </section>
  </div>
)}

</div>
  </>
)}
      </main>

    </div>
  );
}

export default App;
