
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const languageColors = {
  JavaScript: '#F7DF1E',
  Python: '#3776AB',
  PHP: '#777BB4',
  TypeScript: '#3178C6',
  Java: '#ED8B00',
  HTML: '#E34F26',
  CSS: '#1572B6',
  Go: '#00ADD8',
  Rust: '#DEA584',
  Ruby: '#CC342D',
  Other: '#64748b',
};

function LanguageChart({ repositories = [] }) {
  const languageCounts = {};

  repositories.forEach((repo) => {
    if (repo.language) {
      languageCounts[repo.language] =
        (languageCounts[repo.language] || 0) + 1;
    }
  });

  const total = Object.values(languageCounts).reduce(
    (sum, count) => sum + count,
    0
  );

  const languageData = Object.entries(languageCounts)
    .map(([name, count]) => ({
      name,
      value: count,
      percentage: ((count / total) * 100).toFixed(1),
      color: languageColors[name] || languageColors.Other,
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <section
      className="h-full min-w-0 rounded-md border border-[#252E4A] bg-[#12182B] flex flex-col gap-6"
      style={{ padding: '20px' }}
    >
      {/* Header */}
      <header className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-[#E6E9F8]">
            Programming Languages
          </h2>

          <p className="text-xs text-[#A8B2D1] mt-1">
            Share across {repositories.length} public repositories
          </p>
        </div>

        <span className="px-2.5 py-1 rounded-full bg-[#1E2640] text-xs text-[#A8B2D1] shrink-0">
          {languageData.length} languages
        </span>
      </header>

      {/* Chart and Legend */}
      {languageData.length > 0 ? (
        <div className="flex flex-col sm:flex-row items-center gap-7">

          {/* Donut Chart */}
          <div className="w-44 h-44 shrink-0 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={languageData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={51}
                  outerRadius={68}
                  paddingAngle={3}
                  stroke="none"
                >
                  {languageData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={entry.color}
                    />
                  ))}
                </Pie>

                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1E2640',
                    border: '1px solid #252E4A',
                    borderRadius: '6px',
                    color: '#E6E9F8',
                    fontSize: '12px',
                  }}
                  formatter={(value, name) => [
                    `${value} repositories`,
                    name,
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>

            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-2xl font-bold text-[#E6E9F8]">
                {total}
              </span>
              <span className="text-xs text-[#A8B2D1]">
                Repos
              </span>
            </div>
          </div>

          {/* Legend */}
          <div className="w-full min-w-0 flex-1 space-y-3">
            {languageData.map((language) => (
              <div
                key={language.name}
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-sm shrink-0"
                    style={{
                      backgroundColor: language.color,
                    }}
                  />

                  <span className="text-xs text-[#A8B2D1] truncate">
                    {language.name}
                  </span>
                </div>

                <span className="text-xs font-semibold tabular-nums text-[#E6E9F8]">
                  {language.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex-1 min-h-[176px] flex items-center justify-center text-center">
          <p className="text-sm text-[#7F8BAA]">
            No programming language data available.
          </p>
        </div>
      )}
    </section>
  );
}

export default LanguageChart;
