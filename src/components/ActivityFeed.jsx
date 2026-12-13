
import {
  GitCommit,
  GitPullRequest,
  GitBranch,
  Star,
  MessageCircle,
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
    <div className="bg-[#111827] border border-white/10 rounded-2xl p-6">

      {/* Header */}
      <div className="mb-6">
        <h2 className="text-white font-semibold text-lg">
          Recent Activity
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          Your latest GitHub activities
        </p>
      </div>

      {/* Activity List */}
      <div className="space-y-6">
        {activities.map((activity, index) => {
          const Icon = activity.icon;

          return (
            <div key={index} className="flex gap-4">

              <div className={`w-10 h-10 rounded-xl ${activity.bg} flex items-center justify-center shrink-0`}>
                <Icon size={19} className={activity.color} />
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="text-white text-sm font-medium">
                    {activity.title}
                  </p>

                  <span className="text-blue-400 text-sm">
                    {activity.repo}
                  </span>
                </div>

                <p className="text-gray-400 text-sm mt-1">
                  {activity.description}
                </p>

                <div className="flex items-center gap-1 mt-2 text-gray-500">
                  <Clock size={13} />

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
  );
}

export default ActivityFeed;
