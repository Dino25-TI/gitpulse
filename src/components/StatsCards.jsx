import {
  GitBranch,
  Star,
  GitFork,
  Users,
} from 'lucide-react';

function StatsCards({ user, repositories }) {
  const totalStars = repositories.reduce(
    (total, repo) => total + repo.stargazers_count,
    0
  );

  const totalForks = repositories.reduce(
    (total, repo) => total + repo.forks_count,
    0
  );

  const stats = [
    {
      title: 'Public Repositories',
      value: user.public_repos,
      icon: GitBranch,
      bg: 'bg-blue-500/10',
      text: 'text-blue-400',
    },
    {
      title: 'Total Stars',
      value: totalStars,
      icon: Star,
      bg: 'bg-yellow-500/10',
      text: 'text-yellow-400',
    },
    {
      title: 'Total Forks',
      value: totalForks,
      icon: GitFork,
      bg: 'bg-purple-500/10',
      text: 'text-purple-400',
    },
    {
      title: 'Followers',
      value: user.followers,
      icon: Users,
      bg: 'bg-green-500/10',
      text: 'text-green-400',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
      {stats.map((stat) => {
        const Icon = stat.icon;

        return (
          <div
            key={stat.title}
            className="bg-[#111827] border border-white/10 rounded-2xl p-5 hover:border-white/20 transition"
          >
            <div className="flex items-center justify-between">
              <p className="text-gray-400 text-sm">
                {stat.title}
              </p>

              <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center`}>
                <Icon size={20} className={stat.text} />
              </div>
            </div>

            <h2 className="text-3xl font-bold text-white mt-5">
              {stat.value.toLocaleString('en-US')}
            </h2>
          </div>
        );
      })}
    </div>
  );
}

export default StatsCards;
