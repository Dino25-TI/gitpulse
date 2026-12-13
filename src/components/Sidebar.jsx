import {
  GitBranch,
  LayoutDashboard,
  Compass,
  History,
  Settings,
  ChevronRight,
} from 'lucide-react';

const menuItems = [
  {
    name: 'Dashboard',
    icon: LayoutDashboard,
    active: true,
  },
  {
    name: 'Explore',
    icon: Compass,
    active: false,
  },
  {
    name: 'Search History',
    icon: History,
    active: false,
  },
  {
    name: 'Settings',
    icon: Settings,
    active: false,
  },
];

function Sidebar() {
  return (
    <aside className="w-60 min-h-screen shrink-0 bg-[#111827] border-r border-white/10 flex flex-col justify-between p-5">

      <div>

        {/* Brand */}
        <div className="flex items-center gap-3 px-1 mb-12">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <GitBranch size={24} className="text-white" />
          </div>

          <div>
            <h1 className="text-white font-bold text-xl tracking-tight">
              GitPulse
            </h1>
            <p className="text-gray-500 text-[11px] mt-0.5">
              Your GitHub, Visualized
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="mb-4 px-3">
          <p className="text-gray-500 text-[10px] font-semibold uppercase tracking-[0.15em]">
            Workspace
          </p>
        </div>

        <nav className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.name}
                href="#"
                className={`relative flex items-center justify-between gap-3 px-3 py-3 rounded-xl transition-all duration-200 ${
                  item.active
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                    : 'text-gray-400 border border-transparent hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={19} />

                  <span className="text-sm font-medium">
                    {item.name}
                  </span>
                </div>

                {item.active && (
                  <ChevronRight size={15} className="text-blue-400" />
                )}
              </a>
            );
          })}
        </nav>

      </div>

      {/* User Profile */}
      <div className="border-t border-white/10 pt-5">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/5 hover:bg-white/[0.06] transition">

          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/30 to-blue-500/20 border border-white/10 flex items-center justify-center text-purple-300 font-bold">
            U
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-white text-sm font-semibold truncate">
              GitPulse User
            </p>

            <p className="text-gray-500 text-xs mt-0.5">
              Developer
            </p>
          </div>

          <Settings size={16} className="text-gray-500" />

        </div>

        <p className="text-gray-600 text-[10px] text-center mt-4">
          GitPulse Dashboard v1.0
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
