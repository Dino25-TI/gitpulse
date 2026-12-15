
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

import { Activity } from 'lucide-react';

function RepositoryOverview({ activities = [] }) {
  // Menghitung jumlah aktivitas untuk setiap repository
  const repositoryCounts = {};

  activities.forEach((event) => {
    const repoName = event.repo?.name;

    if (repoName) {
      repositoryCounts[repoName] =
        (repositoryCounts[repoName] || 0) + 1;
    }
  });

  // Mengurutkan repository berdasarkan jumlah aktivitas
  const chartData = Object.entries(repositoryCounts)
    .map(([name, total]) => ({
      name: name.split('/').pop(),
      total,
    }))
    .sort((a, b) => b.total - a.total)
    .slice(0, 5);

  return (
    <section
        className="h-full min-w-0 rounded-md border border-[#252E4A] flex flex-col"
        style={{ backgroundColor: '#12182B', padding: '20px' }}
    >

      {/* Header */}
      <header className="flex items-start justify-between gap-3 mb-6">
        <div>
          <h2 className="text-base font-semibold text-[#E6E9F8]">
            Repository Activity Overview
          </h2>

          <p className="text-xs text-[#A8B2D1] mt-1">
            Recent events across repositories
          </p>
        </div>

        <span className="w-9 h-9 rounded-md bg-[#1E2640] flex items-center justify-center text-blue-400 shrink-0">
          <Activity size={18} />
        </span>
      </header>

      {/* Chart */}
      {chartData.length > 0 ? (
        <div className="w-full flex-1 min-h-[220px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              margin={{ top: 5, right: 10, left: -20, bottom: 5 }}
            >
              <CartesianGrid
                stroke="#252E4A"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="name"
                tick={{ fill: '#A8B2D1', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                tickMargin={10}
              />

              <YAxis
                allowDecimals={false}
                tick={{ fill: '#7F8BAA', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: '#1E2640',
                  border: '1px solid #252E4A',
                  borderRadius: '6px',
                  color: '#E6E9F8',
                  fontSize: '12px',
                }}
                formatter={(value) => [
                  `${value} events`,
                  'Activity',
                ]}
              />

              <Bar
                dataKey="total"
                fill="#6366F1"
                radius={[5, 5, 0, 0]}
                maxBarSize={42}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="flex-1 min-h-[220px] flex flex-col items-center justify-center text-center">
          <Activity size={30} className="text-[#7F8BAA] mb-3" />

          <p className="text-sm text-[#A8B2D1]">
            No repository activity available.
          </p>
        </div>
      )}

      <p className="text-[11px] text-[#7F8BAA] mt-4">
        Based on the latest {activities.length} public GitHub events.
      </p>
    </section>
  );
}

export default RepositoryOverview;
