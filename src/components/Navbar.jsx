
import { Bell, Sun } from 'lucide-react';
import SearchBar from './SearchBar';

function Navbar({ onSearch, loading }) {
  return (
    <header className="w-full flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 mb-6">

      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Dashboard
        </h1>

        <p className="text-sm text-gray-400 mt-1 mb-2">
          Overview of your GitHub activity
        </p>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 flex-wrap w-full lg:w-auto">
        <SearchBar
          onSearch={onSearch}
          loading={loading}
        />

        <button className="p-3 rounded-xl bg-[#111827] border border-white/10 text-gray-400 hover:text-white transition">
          <Sun size={19} />
        </button>

        <button className="p-3 rounded-xl bg-[#111827] border border-white/10 text-gray-400 hover:text-white transition">
          <Bell size={19} />
        </button>
      </div>

    </header>
  );
}

export default Navbar;
