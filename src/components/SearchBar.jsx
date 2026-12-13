
import { useState } from 'react';
import { Search, LoaderCircle } from 'lucide-react';

function SearchBar({ onSearch, loading }) {
  const [username, setUsername] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedUsername = username.trim();

    if (!trimmedUsername) return;

    onSearch(trimmedUsername);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 bg-[#111827] border border-white/10 rounded-xl p-2 w-full max-w-md"
    >
      <Search size={19} className="text-gray-400 ml-2 shrink-0" />

      <input
        type="text"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Search GitHub username..."
        className="bg-transparent outline-none text-sm text-white placeholder-gray-500 w-full min-w-0"
      />

      <button
        type="submit"
        disabled={loading || !username.trim()}
        className="bg-blue-600 hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-sm font-medium px-4 py-2 rounded-lg transition flex items-center gap-2"
      >
        {loading ? (
          <>
            <LoaderCircle size={16} className="animate-spin" />
            Loading
          </>
        ) : (
          'Search'
        )}
      </button>
    </form>
  );
}

export default SearchBar;
