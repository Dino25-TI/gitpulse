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
    <section className="h-full bg-[#111827] border border-white/10 rounded-2xl p-5 lg:p-6">

      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-white font-semibold text-lg">
            Popular Repositories
          </h2>

          <p className="text-gray-400 text-sm mt-1">
            Your most starred projects
          </p>
        </div>

        <button className="text-blue-400 text-sm hover:text-blue-300 transition whitespace-nowrap">
          View all
        </button>
      </div>

      {/* Repository Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

    {repositories.map((repo) => (
        <article
            key={repo.name}
            className="group flex flex-col min-w-0 min-h-[160px] p-4 rounded-xl border border-white/10 bg-[#0b1020]/60 hover:bg-[#172238] hover:border-blue-500/40 transition-all duration-300"
        >

            {/* Repository Information */}
            <div>
              <div className="flex items-start justify-between gap-3">

                <div className="flex items-center gap-2 min-w-0">
                  <GitBranch
                    size={17}
                    className="text-gray-500 shrink-0"
                  />

                  <h3 className="text-blue-400 font-semibold text-sm truncate group-hover:text-blue-300">
                    {repo.name}
                  </h3>
                </div>

                <ExternalLink
                  size={16}
                  className="text-gray-500 shrink-0 group-hover:text-blue-400 transition"
                />

              </div>

            <p className="text-gray-400 text-sm leading-relaxed mt-3 min-h-[48px]">
                {repo.description}
            </p>
            </div>

            {/* Repository Statistics */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mt-4 pt-3 border-t border-white/10">

              <div className="flex items-center gap-2">
                <span
                  className="w-2.5 h-2.5 rounded-full"
                  style={{ backgroundColor: repo.color }}
                />

                <span className="text-gray-300 text-xs">
                  {repo.language}
                </span>
              </div>

              <span className="flex items-center gap-1.5 text-gray-400 text-xs">
                <Star size={14} />
                {repo.stars}
              </span>

              <span className="flex items-center gap-1.5 text-gray-400 text-xs">
                <GitFork size={14} />
                {repo.forks}
              </span>

              <span className="text-gray-500 text-xs w-full">
                Updated {repo.updated}
              </span>

            </div>

          </article>
        ))}

      </div>

    </section>
  );
}

export default RepositoryList;
