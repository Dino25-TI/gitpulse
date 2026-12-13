import {
  GitCommit,
  GitPullRequest,
  GitBranch,
  Star,
  Clock,
} from 'lucide-react';

const activities = [
  {
    icon: GitCommit,
    color: 'text-green-400',
    bg: 'bg-green-500/10',
    title: 'Pushed 3 commits',
    repo: 'awesome-portfolio',
    time: '2 hours ago',
    description: 'Updated homepage and improved responsive layout.',
  },
  {
    icon: GitPullRequest,
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    title: 'Opened a pull request',
    repo: 'machine-learning-project',
    time: '5 hours ago',
    description: 'Added a new data preprocessing feature.',
  },
  {
    icon: GitBranch,
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    title: 'Created a new branch',
    repo: 'ecommerce-platform',
    time: '1 day ago',
    description: 'Created feature/payment-integration.',
  },
  {
    icon: Star,
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    title: 'Starred a repository',
    repo: 'react-dashboard-ui',
    time: '2 days ago',
    description: 'Added a repository to your starred projects.',
  },
];

function ActivityFeed() {
  return (
    <section className="h-full bg-[#111827] border border-white/10 rounded-2xl p-5 lg:p-6">

      {/* Header */}
      <div className="flex items-center justify-between mb-7">
        <div>
          <h2 className="text-white font-semibold text-lg">
            Recent Activity
          </h2>

          <p className="text-gray-400 text-sm mt-1">
            Your latest GitHub activities
          </p>
        </div>

        <span className="text-xs text-gray-400 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full">
          4 Events
        </span>
      </div>

      {/* Activity Timeline */}
      <div className="relative">

        {/* Timeline Line */}
        <div className="absolute left-5 top-5 bottom-5 w-px bg-white/10" />

        <div className="space-y-6">
          {activities.map((activity, index) => {
            const Icon = activity.icon;

            return (
              <div
                key={index}
                className="relative flex gap-4 group"
              >

                {/* Activity Icon */}
                <div className={`relative z-10 w-10 h-10 rounded-xl ${activity.bg} border border-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200`}>
                  <Icon size={18} className={activity.color} />
                </div>

                {/* Activity Information */}
                <div className="flex-1 min-w-0 pb-1">

                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h3 className="text-white text-sm font-semibold">
                      {activity.title}
                    </h3>
                  </div>

                  <p className="text-blue-400 text-sm mt-1 break-words">
                    {activity.repo}
                  </p>

                  <p className="text-gray-400 text-xs leading-relaxed mt-2">
                    {activity.description}
                  </p>

                  <div className="flex items-center gap-1.5 mt-3 text-gray-500">
                    <Clock size={12} />

                    <span className="text-xs">
                      {activity.time}
                    </span>
                  </div>

                </div>

              </div>
            );
          })}
        </div>
      </div>

    </section>
  );
}

export default ActivityFeed;
