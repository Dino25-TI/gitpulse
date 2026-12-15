
import {
  GitCommit,
  GitPullRequest,
  GitBranch,
  Star,
  Clock,
  GitFork,
  CircleDot,
  Activity,
} from 'lucide-react';

function getActivityInfo(event) {
  const payload = event.payload || {};

  switch (event.type) {
    case 'PushEvent':
      return {
        icon: GitCommit,
        color: 'text-green-400',
        bg: 'bg-green-500/10',
        title: `Pushed ${payload.size || payload.commits?.length || 0} commits`,
        description:
          payload.commits?.[0]?.message || 'Pushed commits to a repository.',
      };

    case 'PullRequestEvent':
      return {
        icon: GitPullRequest,
        color: 'text-purple-400',
        bg: 'bg-purple-500/10',
        title: `${payload.action || 'Updated'} a pull request`,
        description: payload.pull_request?.title || 'Pull request activity.',
      };

    case 'CreateEvent':
      return {
        icon: GitBranch,
        color: 'text-blue-400',
        bg: 'bg-blue-500/10',
        title: `Created ${payload.ref_type || 'repository'}`,
        description: payload.ref
          ? `Created ${payload.ref_type}: ${payload.ref}`
          : 'Created a new repository.',
      };

    case 'WatchEvent':
      return {
        icon: Star,
        color: 'text-yellow-400',
        bg: 'bg-yellow-500/10',
        title: 'Starred a repository',
        description: 'Added a star to this repository.',
      };

    case 'ForkEvent':
      return {
        icon: GitFork,
        color: 'text-cyan-400',
        bg: 'bg-cyan-500/10',
        title: 'Forked a repository',
        description: 'Created a fork of this repository.',
      };

    case 'IssuesEvent':
      return {
        icon: CircleDot,
        color: 'text-orange-400',
        bg: 'bg-orange-500/10',
        title: `${payload.action || 'Updated'} an issue`,
        description: payload.issue?.title || 'Issue activity.',
      };

    default:
      return {
        icon: Activity,
        color: 'text-gray-400',
        bg: 'bg-gray-500/10',
        title: event.type?.replace('Event', '') || 'GitHub Activity',
        description: 'Activity recorded on GitHub.',
      };
  }
}

function getTimeAgo(date) {
  const seconds = Math.floor(
    (Date.now() - new Date(date).getTime()) / 1000
  );

  if (!Number.isFinite(seconds) || seconds < 0) return 'Unknown';
  if (seconds < 60) return 'Just now';

  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes} minutes ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hours ago`;

  const days = Math.floor(hours / 24);
  return `${days} days ago`;
}

function ActivityFeed({ activities = [] }) {
  return (
    <section
      className="h-full min-w-0 rounded-md border border-[#252E4A] bg-[#12182B]"
      style={{ padding: '20px' }}
    >

      {/* Header */}
      <header className="flex items-center justify-between gap-3 mb-7">
        <div>
          <h2 className="text-base font-semibold text-[#E6E9F8]">
            Recent Activity
          </h2>

          <p className="text-xs text-[#A8B2D1] mt-1">
            Your latest GitHub activities
          </p>
        </div>

        <span className="text-xs text-[#A8B2D1] bg-[#1E2640] px-3 py-1.5 rounded-md shrink-0">
          {activities.length} Events
        </span>
      </header>

      {/* Timeline */}
      {activities.length > 0 ? (
        <div className="relative">

          <div className="absolute left-[17px] top-5 bottom-5 w-px bg-[#252E4A]" />

          <div className="space-y-7">
            {activities.map((event) => {
              const activity = getActivityInfo(event);
              const Icon = activity.icon;
              const repoName = event.repo?.name;

              return (
                <article
                  key={event.id}
                  className="relative flex gap-4 min-w-0"
                >

                  {/* Icon */}
                  <div className={`relative z-10 w-9 h-9 rounded-md ${activity.bg} border border-[#252E4A] flex items-center justify-center shrink-0`}>
                    <Icon size={17} className={activity.color} />
                  </div>

                  {/* Information */}
                  <div className="flex-1 min-w-0 pb-1">

                    <h3 className="text-sm font-semibold text-[#E6E9F8] leading-relaxed">
                      {activity.title}
                    </h3>

                    {repoName && (
                      <a
                        href={`https://github.com/${repoName}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-xs text-blue-400 mt-1 hover:text-blue-300 hover:underline break-all"
                      >
                        {repoName}
                      </a>
                    )}

                    <p className="text-xs text-[#A8B2D1] leading-relaxed mt-2 break-words line-clamp-2">
                      {activity.description}
                    </p>

                    <div className="flex items-center gap-1.5 mt-3 text-[#7F8BAA]">
                      <Clock size={12} />

                      <span className="text-[11px]">
                        {getTimeAgo(event.created_at)}
                      </span>
                    </div>

                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="min-h-[180px] flex flex-col items-center justify-center text-center">
          <Activity size={30} className="text-[#7F8BAA] mb-3" />

          <p className="text-sm text-[#A8B2D1]">
            No public activities available.
          </p>

          <p className="text-xs text-[#7F8BAA] mt-2">
            Try another GitHub username.
          </p>
        </div>
      )}

    </section>
  );
}

export default ActivityFeed;