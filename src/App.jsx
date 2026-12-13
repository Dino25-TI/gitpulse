
import { useState } from 'react';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import StatsCards from './components/StatsCards';
import LanguageChart from './components/LanguageChart';
import RepositoryList from './components/RepositoryList';
import ActivityFeed from './components/ActivityFeed';

import { getUser, getRepositories,} from './services/github';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [repositories, setRepositories] = useState([]);

  const handleSearch = async (username) => {
    setLoading(true);
    setError('');
    setUser(null);

    try {
      const userData = await getUser(username);
      const repoData = await getRepositories(username);

      setUser(userData);
      setRepositories(repoData);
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

  return (
    <div className="min-h-screen bg-[#0b1020] flex overflow-x-hidden">

      <Sidebar />

      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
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

        {/* GitHub Profile */}
        {user && (
          <div className="bg-[#111827] border border-white/10 rounded-2xl p-6 mb-6 flex flex-wrap items-center gap-5">

            <img
              src={user.avatar_url}
              alt={user.login}
              className="w-20 h-20 rounded-full border-2 border-blue-500"
            />

            <div className="flex-1 min-w-0">
              <h2 className="text-xl font-bold text-white">
                {user.name || user.login}
              </h2>

              <p className="text-blue-400 text-sm mt-1">
                @{user.login}
              </p>

              <p className="text-gray-400 text-sm mt-2">
                {user.bio || 'No bio available.'}
              </p>

              <div className="flex flex-wrap gap-5 mt-4 text-sm text-gray-300">
                <span>
                  <strong className="text-white">
                    {user.public_repos}
                  </strong> Repositories
                </span>

                <span>
                  <strong className="text-white">
                    {user.followers}
                  </strong> Followers
                </span>

                <span>
                  <strong className="text-white">
                    {user.following}
                  </strong> Following
                </span>
              </div>
            </div>

            <a
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
              className="text-blue-400 text-sm hover:underline"
            >
              View GitHub Profile ↗
            </a>

          </div>
        )}

        
        
        {/* Dashboard Content */}
      <div className="space-y-6">

        {/* Statistics */}
        {user && (
          <StatsCards
            user={user}
            repositories={repositories}
          />
        )}

        {/* Dashboard Layout */}
        {user ? (
          <>
          {/* Analytics and Activity */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
              <LanguageChart repositories={repositories} />
              <ActivityFeed />
            </div>

          {/* Popular Repositories */}
            <RepositoryList />
              </>
          ) : (
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">

      {/* Recent Activity */}
      <section className="xl:col-span-4 min-w-0">
        <ActivityFeed />
      </section>

      {/* Popular Repositories */}
      <section className="xl:col-span-8 min-w-0">
        <RepositoryList />
      </section>

    </div>
  )}

</div>



      </main>

    </div>
  );
}

export default App;
