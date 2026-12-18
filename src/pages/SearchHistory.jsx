import {
  History,
  Search,
  Trash2,
  Code2 ,
} from 'lucide-react';

function SearchHistory({ history, onSearch, onDelete, onClear }) {
  return (
    <div className="space-y-8">

      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Search History
        </h1>

        <p className="text-sm text-gray-400 mt-2">
          Revisit GitHub profiles you have searched before.
        </p>
      </div>

      {/* History Container */}
      <section className="bg-[#12182B] border border-[#252E4A] rounded-md p-6">

        <div className="flex items-center justify-between gap-4 mb-6">

          <div className="flex items-center gap-3">
            <History size={21} className="text-blue-400" />

            <h2 className="text-white font-semibold">
              Recent Searches
            </h2>

            <span className="text-xs text-gray-400 bg-white/5 px-2 py-1 rounded-md">
              {history.length}
            </span>
          </div>

          {history.length > 0 && (
            <button
              onClick={onClear}
              className="text-sm text-red-400 hover:text-red-300 transition"
            >
              Clear All
            </button>
          )}

        </div>

        {history.length > 0 ? (

          <div className="space-y-3">

            {history.map((item) => (
              <div
                key={item.login}
                className="flex items-center justify-between gap-4 p-4 rounded-xl bg-[#0B1020] border border-[#252E4A] hover:border-blue-500/30 transition"
              >

                <div className="flex items-center gap-3 min-w-0">

                  <img
                    src={item.avatar_url}
                    alt={item.login}
                    className="w-11 h-11 rounded-full object-cover"
                  />

                  <div className="min-w-0">
                    <p className="text-white text-sm font-semibold truncate">
                      {item.login}
                    </p>

                    <p className="text-gray-500 text-xs mt-1">
                      {new Date(item.searchedAt).toLocaleString()}
                    </p>
                  </div>

                </div>

                <div className="flex items-center gap-2 shrink-0">

                  <button
                    onClick={() => onSearch(item.login)}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-600/10 text-blue-400 hover:bg-blue-600/20 text-xs font-medium transition"
                  >
                    <Search size={14} />
                    Search Again
                  </button>

                  <button
                    onClick={() => onDelete(item.login)}
                    className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-400/10 transition"
                    aria-label={`Delete ${item.login} from history`}
                  >
                    <Trash2 size={16} />
                  </button>

                </div>

              </div>
            ))}

          </div>

        ) : (

          <div className="text-center py-12">
            <Code2 size={34} className="text-gray-500 mx-auto mb-3" />

            <p className="text-gray-300 font-medium">
              No search history yet
            </p>

            <p className="text-gray-500 text-sm mt-2">
              Your searched GitHub profiles will appear here.
            </p>
          </div>

        )}

      </section>

    </div>
  );
}

export default SearchHistory;
