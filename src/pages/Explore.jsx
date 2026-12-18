
import { useState } from 'react';
import {
  Compass,
  Search,
  Star,
  GitFork,
  ExternalLink,
  LoaderCircle,
} from 'lucide-react';

import { searchRepositories } from '../services/github';

function Explore() {
  const [query, setQuery] = useState('');
  const [repositories, setRepositories] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) return;

    setLoading(true);
    setError('');

    try {
      const results = await searchRepositories(query.trim());
      setRepositories(results);
    } catch (err) {
      setError(
        err.response?.status === 403
          ? 'GitHub API rate limit reached. Try again later.'
          : 'Failed to search repositories. Please try again.'
      );
      setRepositories([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Explore Repositories
        </h1>

        <p className="text-sm text-gray-400 mt-2">
          Discover interesting repositories from the GitHub community.
        </p>
      </div>

      {/* Search Section */}
      <section className="bg-[#12182B] border border-[#252E4A] rounded-md p-6">

        <div className="flex items-center gap-3 mb-5">
          <Compass className="text-blue-400" size={22} />

          <h2 className="text-white font-semibold">
            Discover GitHub Projects
          </h2>
        </div>

        <form onSubmit={handleSearch} className="flex gap-3">
          <div className="flex flex-1 min-w-0 items-center gap-3 bg-[#0B1020] border border-[#252E4A] rounded-xl px-4 py-3">
            <Search size={19} className="text-gray-400 shrink-0" />

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search repositories..."
              className="bg-transparent outline-none text-white text-sm w-full"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="px-5 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-medium transition flex items-center gap-2"
          >
            {loading ? (
              <>
                <LoaderCircle size={16} className="animate-spin" />
                Searching
              </>
            ) : (
              'Search'
            )}
          </button>
        </form>

        <p className="text-gray-500 text-sm mt-4">
          Search repositories by name, topic, or programming language.
        </p>

      </section>

      {/* Error */}
      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}

      {/* Results */}
      <section className="space-y-4">

        <h2 className="text-lg font-semibold text-white">
          Search Results
        </h2>

        {repositories.map((repo) => (
          <article
            key={repo.id}
            className="bg-[#12182B] border border-[#252E4A] rounded-md p-5 hover:border-blue-500/40 transition"
          >
            <div className="flex justify-between gap-4">

              <div className="min-w-0">
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 font-semibold hover:text-blue-300 break-all"
                >
                  {repo.full_name}
                </a>

                <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                  {repo.description || 'No description available.'}
                </p>
              </div>

              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-500 hover:text-white shrink-0"
                aria-label="Open repository"
              >
                <ExternalLink size={18} />
              </a>

            </div>

            <div className="flex flex-wrap items-center gap-5 mt-5 text-xs text-gray-400">

              {repo.language && (
                <span>{repo.language}</span>
              )}

              <span className="flex items-center gap-1">
                <Star size={14} />
                {repo.stargazers_count.toLocaleString()}
              </span>

              <span className="flex items-center gap-1">
                <GitFork size={14} />
                {repo.forks_count.toLocaleString()}
              </span>

            </div>
          </article>
        ))}

        {!loading && !error && repositories.length === 0 && (
          <div className="bg-[#12182B] border border-[#252E4A] rounded-md p-10 text-center">
            <Compass size={32} className="text-gray-500 mx-auto mb-3" />

            <p className="text-gray-300 font-medium">
              No repositories to display
            </p>

            <p className="text-gray-500 text-sm mt-2">
              Search for a topic or technology to discover projects.
            </p>
          </div>
        )}

      </section>

    </div>
  );
}

export default Explore;
