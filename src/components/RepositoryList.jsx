import {
  Star,
  GitFork,
  ExternalLink,
  GitBranch,
} from 'lucide-react';

const languageColors = {
  JavaScript: '#F7DF1E',
  TypeScript: '#3178C6',
  Python: '#3776AB',
  PHP: '#777BB4',
  Java: '#ED8B00',
  HTML: '#E34F26',
  CSS: '#563D7C',
  Blade: '#F7523F',
  C: '#555555',
  'C++': '#00599C',
  Go: '#00ADD8',
  Rust: '#DEA584',
};

function getTimeAgo(date) {
  const seconds = Math.floor(
    (Date.now() - new Date(date).getTime()) / 1000
  );

  if (!Number.isFinite(seconds) || seconds < 0) {
    return 'Unknown';
  }

  if (seconds < 60) return 'Just now';

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minutes ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;

  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} days ago`;

  const months = Math.floor(days / 30);
  if (months < 12) return `${months} months ago`;

  return `${Math.floor(months / 12)} years ago`;
}

function RepositoryList({ repositories = [] }) {
  const popularRepositories = [...repositories]
    .sort(
      (a, b) =>
        (b.stargazers_count || 0) -
        (a.stargazers_count || 0)
    )
    .slice(0, 3);

  return (
    <section
      className="h-full min-w-0 rounded-md border border-[#252E4A] bg-[#12182B]"
      style={{ padding: '20px' }}
    >
      {/* Header */}
      <header className="flex items-center justify-between gap-3 mb-6">
        <div>
          <h2 className="text-base font-semibold text-[#E6E9F8]">
            Popular Repositories
          </h2>

          <p className="text-xs text-[#A8B2D1] mt-1">
            Your most starred projects
          </p>
        </div>

        <span className="text-xs text-[#A8B2D1] bg-[#1E2640] px-3 py-1.5 rounded-md shrink-0">
          Top {popularRepositories.length}
        </span>
      </header>

      {/* Repository Cards */}
      {popularRepositories.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

          {popularRepositories.map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${repo.name} repository on GitHub`}
              className="group flex flex-col min-w-0 min-h-[205px] rounded-md border border-[#252E4A] bg-[#0B1020]/60 p-5 hover:bg-[#19223A] hover:border-blue-500/40 transition-all duration-200"
            >

              {/* Repository Name */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <GitBranch
                    size={16}
                    className="text-[#7F8BAA] shrink-0"
                  />

                  <h3 className="text-sm font-semibold text-blue-400 truncate group-hover:text-blue-300">
                    {repo.name}
                  </h3>
                </div>

                <ExternalLink
                  size={15}
                  className="text-[#7F8BAA] shrink-0 group-hover:text-blue-400 transition-colors"
                />
              </div>

              {/* Description */}
              <p className="text-xs text-[#A8B2D1] leading-relaxed mt-4 line-clamp-2 min-h-[36px]">
                {repo.description || 'No description available.'}
              </p>

              {/* Language */}
              <div className="flex items-center gap-2 mt-4">
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{
                    backgroundColor:
                      languageColors[repo.language] || '#64748B',
                  }}
                />

                <span className="text-xs text-[#A8B2D1]">
                  {repo.language || 'Other'}
                </span>
              </div>

              {/* Repository Statistics */}
              <div className="flex items-center gap-4 mt-4 pt-3 border-t border-[#252E4A]">

                <span className="flex items-center gap-1.5 text-xs text-[#A8B2D1]">
                  <Star size={14} />
                  {repo.stargazers_count || 0}
                </span>

                <span className="flex items-center gap-1.5 text-xs text-[#A8B2D1]">
                  <GitFork size={14} />
                  {repo.forks_count || 0}
                </span>

              </div>

              {/* Last Updated */}
              <p className="text-[11px] text-[#7F8BAA] mt-3">
                Updated {getTimeAgo(repo.updated_at)}
              </p>

            </a>
          ))}

        </div>
      ) : (
        <div className="min-h-[180px] flex flex-col items-center justify-center text-center">
          <GitBranch
            size={30}
            className="text-[#7F8BAA] mb-3"
          />

          <p className="text-sm text-[#A8B2D1]">
            No repositories available.
          </p>
        </div>
      )}

    </section>
  );
}

export default RepositoryList;
