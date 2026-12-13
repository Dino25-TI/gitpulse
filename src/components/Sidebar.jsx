import {
  GitBranch,
  LayoutDashboard,
  Compass,
  History,
  Settings,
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
    <aside className="w-60 min-h-screen bg-[#111827] border-r border-white/10 flex flex-col justify-between p-4">

      {/* Brand */}
      <div>
        <div className="flex items-center gap-3 px-1 mb-10">
          <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center">
            <GitBranch size={24} className="text-white" />
          </div>

          <div>
            <h1 className="text-white font-bold text-lg">
              GitPulse
            </h1>
            <p className="text-gray-400 text-xs">
              Your GitHub, Visualized
            </p>
          </div>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.name}
                href="#"
                className={`flex items-center gap-3 px-3 py-3 rounded-lg transition ${
                  item.active
                    ? 'bg-blue-500/15 text-blue-400 border border-blue-500/20'
                    : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span className="text-sm font-medium">
                  {item.name}
                </span>
              </a>
            );
          })}
        </nav>
      </div>

      {/* User Profile */}
      <div className="border-t border-white/10 pt-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold">
            U
          </div>

          <div>
            <p className="text-white text-sm font-medium">
              GitPulse User
            </p>
            <p className="text-gray-500 text-xs">
              Developer
            </p>
          </div>
        </div>
      </div>

    </aside>
  );
}

export default Sidebar;
