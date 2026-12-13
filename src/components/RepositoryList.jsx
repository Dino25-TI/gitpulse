import {
  Star,
  GitFork,
  ExternalLink,
  GitBranch,
} from 'lucide-react';

const repositories = [
  {
    name: 'awesome-portfolio',
    description: 'A modern developer portfolio built with React and Tailwind CSS.',
    language: 'JavaScript',
    color: '#F7DF1E',
    stars: 428,
    forks: 86,
    updated: '2 days ago',
  },
  {
    name: 'machine-learning-project',
    description: 'Exploring machine learning algorithms and data visualization.',
    language: 'Python',
    color: '#3776AB',
    stars: 356,
    forks: 64,
    updated: '5 days ago',
  },
  {
    name: 'ecommerce-platform',
    description: 'Full-stack e-commerce platform with modern UI and REST API.',
    language: 'PHP',
    color: '#777BB4',
    stars: 289,
    forks: 42,
    updated: '1 week ago',
  },
];

function RepositoryList() {
  return (
    <div className="bg-[#111827] border border-white/10 rounded-2xl p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-white font-semibold text-lg">
            Popular Repositories
          </h2>

          <p className="text-gray-400 text-sm mt-1">
            Your most starred projects
          </p>
        </div>

        <button className="text-blue-400 text-sm hover:text-blue-300 transition">
          View all
        </button>
      </div>

      {/* Repository Items */}
      <div className="space-y-4">
        {repositories.map((repo) => (
          <div
            key={repo.name}
            className="p-4 rounded-xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition"
          >
            <div className="flex items-start justify-between gap-4">

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <GitBranch size={17} className="text-gray-400" />

                  <h3 className="text-blue-400 font-semibold hover:underline cursor-pointer">
                    {repo.name}
                  </h3>
                </div>

                <p className="text-gray-400 text-sm mt-2">
                  {repo.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-4">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: repo.color }}
                    />

                    <span className="text-gray-300 text-xs">
                      {repo.language}
                    </span>
                  </div>

                  <span className="flex items-center gap-1 text-gray-400 text-xs">
                    <Star size={14} />
                    {repo.stars}
                  </span>

                  <span className="flex items-center gap-1 text-gray-400 text-xs">
                    <GitFork size={14} />
                    {repo.forks}
                  </span>

                  <span className="text-gray-500 text-xs">
                    Updated {repo.updated}
                  </span>
                </div>
              </div>

              <ExternalLink
                size={17}
                className="text-gray-500 shrink-0"
              />

            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default RepositoryList;
