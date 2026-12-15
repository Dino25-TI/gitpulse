
import {
  GitBranch,
  Star,
  GitFork,
  Users,
} from 'lucide-react';

function StatsCards({ user, repositories = [] }) {
  const totalStars = repositories.reduce(
    (total, repo) => total + (repo.stargazers_count || 0),
    0
  );

  const totalForks = repositories.reduce(
    (total, repo) => total + (repo.forks_count || 0),
    0
  );

  const stats = [
    {
      title: 'Public Repositories',
      value: user.public_repos,
      description: 'Public repositories on GitHub',
      icon: GitBranch,
      color: 'text-blue-400',
      bg: 'bg-[#1E2640]',
    },
    {
      title: 'Total Stars',
      value: totalStars,
      description: `Across ${repositories.length} loaded repositories`,
      icon: Star,
      color: 'text-purple-400',
      bg: 'bg-[#1E2640]',
    },
    {
      title: 'Total Forks',
      value: totalForks,
      description: `Across ${repositories.length} loaded repositories`,
      icon: GitFork,
      color: 'text-blue-400',
      bg: 'bg-[#1E2640]',
    },
    {
      title: 'Followers',
      value: user.followers,
      description: 'GitHub followers',
      icon: Users,
      color: 'text-purple-400',
      bg: 'bg-[#1E2640]',
    },
  ];

  return (
    <section
      aria-label="Key developer statistics"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch"
    >
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <article
            key={stat.title}
            className="h-full min-w-0 rounded-md border border-[#252E4A] bg-[#12182B] hover:bg-[#161D33] flex flex-col justify-between gap-5 transition-colors duration-200"
            style={{ padding: '20px' }}
          >
            {/* Card Header */}
            <header className="flex items-center justify-between gap-2">
              <h3 className="text-xs font-medium text-[#A8B2D1]">
                {stat.title}
              </h3>

              <span
                className={`inline-flex items-center justify-center w-8 h-8 rounded ${stat.bg} ${stat.color} shrink-0`}
              >
                <Icon size={17} />
              </span>
            </header>

            {/* Card Value */}
            <div className="flex flex-col gap-1">
              <p className="text-3xl sm:text-4xl font-bold tracking-tight tabular-nums text-[#E6E9F8]">
                {Number(stat.value || 0).toLocaleString('en-US')}
              </p>

              <p className="text-xs text-[#7F8BAA] leading-relaxed">
                {stat.description}
              </p>
            </div>
          </article>
        );
      })}
    </section>
  );
}

export default StatsCards;
