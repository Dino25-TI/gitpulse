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

function LanguageChart({ repositories }) {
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
      percentage: total > 0
        ? ((count / total) * 100).toFixed(1)
        : 0,
      color: languageColors[name] || languageColors.Other,
    }))
    .sort((a, b) => b.value - a.value);

  return (
    <div className="bg-[#111827] border border-white/10 rounded-2xl p-6">

      <div className="mb-6">
        <h2 className="text-white font-semibold text-lg">
          Programming Languages
        </h2>

        <p className="text-gray-400 text-sm mt-1">
          Distribution across your repositories
        </p>
      </div>

      {languageData.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-gray-400 text-sm">
          No programming language data available.
        </div>
      ) : (
        <div className="flex flex-col md:flex-row items-center gap-8">

          {/* Pie Chart */}
          <div className="w-full md:w-1/2 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={languageData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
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
                    backgroundColor: '#1f2937',
                    border: '1px solid #374151',
                    borderRadius: '10px',
                    color: '#fff',
                  }}
                  formatter={(value, name) => [
                    `${value} repositories`,
                    name,
                  ]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="w-full md:w-1/2 space-y-4">
            {languageData.map((language) => (
              <div
                key={language.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      backgroundColor: language.color,
                    }}
                  />

                  <span className="text-gray-300 text-sm">
                    {language.name}
                  </span>
                </div>

                <span className="text-white text-sm font-semibold">
                  {language.percentage}%
                </span>
              </div>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}

export default LanguageChart;
